// Part 3: FIFO and LRU page replacement with 3 frames
const references = [1, 2, 3, 2, 4, 1, 5];
const FRAMES = 3;

function simulate(name, chooseVictim) {
  const frames = [];
  const loadedAt = {};
  const lastUsed = {};
  let faults = 0;
  console.log(`\n${name}`);
  references.forEach((page, time) => {
    let result = "hit";
    if (!frames.includes(page)) {
      faults++;
      if (frames.length < FRAMES) {
        frames.push(page);
        result = "fault";
      } else {
        const victim = chooseVictim(frames, loadedAt, lastUsed);
        frames[frames.indexOf(victim)] = page;
        result = `fault, replaces ${victim}`;
      }
      loadedAt[page] = time;
    }
    lastUsed[page] = time;
    console.log(`ref ${page}: [${frames.join(", ")}] ${result}`);
  });
  console.log(`page faults: ${faults}, hits: ${references.length - faults}`);
}

const oldest = (key) => (frames, loadedAt, lastUsed) => {
  const table = key === "loaded" ? loadedAt : lastUsed;
  return frames.reduce((a, b) => (table[a] <= table[b] ? a : b));
};

simulate("FIFO", oldest("loaded"));
simulate("LRU", oldest("used"));

// Optimal (for comparison): replace the page used the latest in the future
(function optimal() {
  const frames = [];
  let faults = 0;
  references.forEach((page, time) => {
    if (frames.includes(page)) return;
    faults++;
    if (frames.length < FRAMES) return frames.push(page);
    const nextUse = (p) => {
      const i = references.indexOf(p, time + 1);
      return i === -1 ? Infinity : i;
    };
    const victim = frames.reduce((a, b) => (nextUse(a) >= nextUse(b) ? a : b));
    frames[frames.indexOf(victim)] = page;
  });
  console.log(`\nOptimal (reference): ${faults} page faults`);
})();
