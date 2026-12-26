# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
npm install
node event-demo.js
```

## Result
The program successfully emits custom `"greet"` and `"exit"` events, simulates DOM-like `"click"` event listeners, and demonstrates the Node.js event loop execution order: synchronous code runs first, followed by `process.nextTick()`, and then `setTimeout(0)` / `setImmediate()`.
