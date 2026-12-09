// Part 1: FCFS and Round Robin (quantum = 2)
const processes = [
  { id: "P1", arrival: 0, burst: 5 },
  { id: "P2", arrival: 1, burst: 3 },
  { id: "P3", arrival: 2, burst: 1 },
];

function fcfs(list) {
  const gantt = [];
  let time = 0;
  [...list].sort((a, b) => a.arrival - b.arrival).forEach((p) => {
    time = Math.max(time, p.arrival);
    gantt.push({ id: p.id, start: time, end: time + p.burst });
    time += p.burst;
  });
  return gantt;
}

// A process that arrives during a time slice joins the queue before the process
// that was just preempted (the usual convention).
function roundRobin(list, quantum) {
  const pending = [...list].sort((a, b) => a.arrival - b.arrival);
  const remaining = Object.fromEntries(list.map((p) => [p.id, p.burst]));
  const queue = [];
  const gantt = [];
  let time = 0;

  const admitArrivals = () => {
    while (pending.length && pending[0].arrival <= time) queue.push(pending.shift());
  };

  admitArrivals();
  while (queue.length || pending.length) {
    if (!queue.length) {
      time = pending[0].arrival;
      admitArrivals();
    }
    const p = queue.shift();
    const run = Math.min(quantum, remaining[p.id]);
    gantt.push({ id: p.id, start: time, end: time + run });
    time += run;
    remaining[p.id] -= run;
    admitArrivals();
    if (remaining[p.id] > 0) queue.push(p);
  }
  return gantt;
}

function stats(list, gantt) {
  return list.map((p) => {
    const slices = gantt.filter((g) => g.id === p.id);
    const completion = slices[slices.length - 1].end;
    const turnaround = completion - p.arrival;
    return {
      id: p.id,
      completion,
      turnaround,
      waiting: turnaround - p.burst,
      response: slices[0].start - p.arrival,
    };
  });
}

function report(name, gantt) {
  const rows = stats(processes, gantt);
  const avg = (key) => (rows.reduce((s, r) => s + r[key], 0) / rows.length).toFixed(2);
  console.log(`\n${name}`);
  console.log("Gantt: " + gantt.map((g) => `| ${g.id} (${g.start}-${g.end}) `).join("") + "|");
  console.table(rows);
  console.log(`average waiting ${avg("waiting")}, turnaround ${avg("turnaround")}, response ${avg("response")}`);
}

report("FCFS", fcfs(processes));
report("Round Robin (q = 2)", roundRobin(processes, 2));
