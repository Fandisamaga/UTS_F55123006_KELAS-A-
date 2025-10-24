const express = require('express');
const { Worker } = require('worker_threads');
const app = express();
app.use(express.json());

const MAX_WORKERS = 4;
let workers = [];

function createWorker() {
  return new Promise((resolve) => {
    const worker = new Worker('./worker.js');
    resolve(worker);
  });
}

async function initWorkers() {
  for (let i = 0; i < MAX_WORKERS; i++) {
    const worker = await createWorker();
    workers.push(worker);
  }
}

app.post('/geometry', async (req, res) => {
  const { shape, dimensions } = req.body;

  if (!shape || !dimensions) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const worker = workers.shift();
  if (!worker) {
    return res.status(503).json({ error: 'All workers are busy' });
  }

  worker.once('message', (message) => {
    workers.push(worker); // return worker to pool
    if (message.error) {
      res.status(500).json({ error: message.error });
    } else {
      res.json({ area: message.result });
    }
  });

  worker.postMessage({ shape, dimensions });
});

initWorkers().then(() => {
  app.listen(3000, () => {
    console.log('Geometry API running on port 3000');
  });
});