const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDefinition = protoLoader.loadSync("proto/auth.proto");
const authProto = grpc.loadPackageDefinition(packageDefinition).auth;

function validateToken(call, callback) {
  console.log("Auth Service: Validating token:", call.request.token);

  const isValid = call.request.token === "valid-token";

  callback(null, { isValid });
}

const server = new grpc.Server();
server.addService(authProto.AuthService.service, {
  ValidateToken: validateToken,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("Auth Service running on port 50051");
  },
);
