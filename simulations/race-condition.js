// Part 2: what can go wrong without synchronization
// counter++ is in fact 3 steps: read, add 1, write.
// We simulate 2 processes doing them 100 times each, with a random switch between steps.

function run(useMutex) {
  let counter = 0;
  let locked = false;
  const makeProcess = () => ({ step: 0, register: 0, done: 0, hasLock: false });
  const procs = [makeProcess(), makeProcess()];

  while (procs.some((p) => p.done < 100)) {
    const p = procs[Math.floor(Math.random() * 2)];
    if (p.done === 100) continue;

    if (useMutex && !p.hasLock) {
      if (locked) continue; // wait(mutex): blocked
      locked = true;
      p.hasLock = true;
    }
    if (p.step === 0) { p.register = counter; p.step = 1; }      // read
    else if (p.step === 1) { p.register += 1; p.step = 2; }      // add
    else {
      counter = p.register; p.step = 0; p.done += 1;             // write
      if (useMutex) { locked = false; p.hasLock = false; }       // signal(mutex)
    }
  }
  return counter;
}

const without = Array.from({ length: 10 }, () => run(false));
const withMutex = Array.from({ length: 10 }, () => run(true));
console.log("without synchronization (10 runs):", without.join(", "));
console.log("with a mutex (10 runs):          ", withMutex.join(", "));
