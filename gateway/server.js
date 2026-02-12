const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const blogDef = protoLoader.loadSync("proto/blog.proto");
const blogProto = grpc.loadPackageDefinition(blogDef).blog;

const blogClient = new blogProto.BlogService(
  "localhost:50052",
  grpc.credentials.createInsecure(),
);

const server = new grpc.Server();

function createPost(call, callback) {
  console.log("Gateway: Forwarding request to Blog Service");

  blogClient.CreatePost(call.request, callback);
}

server.addService(blogProto.BlogService.service, {
  CreatePost: createPost,
});

server.bindAsync(
  "0.0.0.0:50053",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("Gateway running on port 50053");
  },
);
