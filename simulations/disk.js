// Part 4: FCFS and SSTF disk scheduling
const START = 53;
const requests = [98, 183, 37, 122, 14, 124, 65, 67];

function movement(name, order) {
  let head = START;
  let total = 0;
  const steps = order.map((track) => {
    const distance = Math.abs(track - head);
    total += distance;
    const step = `${head} -> ${track} (${distance})`;
    head = track;
    return step;
  });
  console.log(`\n${name}\n  ${steps.join("\n  ")}\n  total head movement: ${total}`);
}

function sstfOrder() {
  const left = [...requests];
  const order = [];
  let head = START;
  while (left.length) {
    const closest = left.reduce((a, b) => (Math.abs(a - head) <= Math.abs(b - head) ? a : b));
    order.push(closest);
    left.splice(left.indexOf(closest), 1);
    head = closest;
  }
  return order;
}

movement("FCFS", requests);
movement("SSTF", sstfOrder());
