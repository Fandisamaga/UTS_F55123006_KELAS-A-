const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDef = protoLoader.loadSync('geometry.proto', {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const grpcObject = grpc.loadPackageDefinition(packageDef);
const geometryPackage = grpcObject.geometry;

function calculateArea(call, callback) {
  const { shape, dimensions } = call.request;
  let area = 0;

  switch (shape.toLowerCase()) {
    case 'circle':
      area = Math.PI * Math.pow(dimensions.radius || 0, 2);
      break;
    case 'rectangle':
      area = (dimensions.length || 0) * (dimensions.width || 0);
      break;
    case 'triangle':
      area = 0.5 * (dimensions.base || 0) * (dimensions.height || 0);
      break;
    default:
      return callback(new Error('Unknown shape'));
  }

  callback(null, { area });
}

const server = new grpc.Server();
server.addService(geometryPackage.GeometryService.service, {
  CalculateArea: calculateArea
});

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
  console.log('gRPC server running at http://0.0.0.0:50051');
  server.start();
});