// Web Worker for accurate background timer using Date.now()
let tickInterval = null;

self.onmessage = function (e) {
  switch (e.data.type) {
    case 'START':
      clearInterval(tickInterval);
      tickInterval = setInterval(() => {
        self.postMessage({ type: 'TICK', timestamp: Date.now() });
      }, 100);
      break;
    case 'STOP':
      clearInterval(tickInterval);
      tickInterval = null;
      break;
  }
};
