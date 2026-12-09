# Designing a Simple OS Task Manager

Checkpoint about operating systems: how an OS schedules the processes, shares a resource safely, manages the memory and orders the disk requests.

**The report is here: [os-task-manager-report.pdf](os-task-manager-report.pdf)** (answers, calculations, Gantt charts and explanations).

## What's in the report

- **Part 1, process scheduling**: FCFS and Round Robin (quantum 2) with Gantt charts, waiting, turnaround and response times
- **Part 2, synchronization**: the race condition on the shared counter, the mutex, and the pseudocode
- **Part 3, memory management**: FIFO and LRU page replacement with 3 frames, step by step
- **Part 4, disk scheduling**: FCFS and SSTF from track 53, with the head movement

## Results

- Scheduling: average waiting time 3.33 for both, but the average response time is 1.00 with Round Robin against 3.33 with FCFS, so Round Robin is more responsive
- Synchronization: without a lock the counter ends lower than 200 (lost updates), with a mutex it's always 200
- Memory: 6 page faults with FIFO and 6 with LRU on this reference string (the optimal algorithm would give 5). LRU is better in general because of the locality of reference
- Disk: 640 tracks with FCFS, 236 with SSTF, so SSTF is more efficient (but it can cause starvation)

## Simulations

I did everything by hand first, then I wrote small JavaScript simulations to check my numbers:

```bash
node simulations/scheduling.js       # FCFS and Round Robin
node simulations/race-condition.js   # shared counter with and without a mutex
node simulations/paging.js           # FIFO, LRU (and optimal)
node simulations/disk.js             # FCFS and SSTF
```

The race condition simulation is random (the switch between the 2 processes is random), so the numbers without a mutex change at each run.

## Files

- `os-task-manager-report.pdf`: the report to read
- `report/report.html`: the source of the report (exported to PDF with Chrome)
- `simulations/`: the scripts used to check the calculations
