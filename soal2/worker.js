const { parentPort } = require('worker_threads');
const grpcClient = require('./grpc_client');

parentPort.on('message', (data) => {
  grpcClient.CalculateArea(data, (err, response) => {
    if (err) {
      parentPort.postMessage({ error: err.message });
    } else {
      parentPort.postMessage({ result: response.area });
    }
  });
});