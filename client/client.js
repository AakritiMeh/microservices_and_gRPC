const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const blogDef = protoLoader.loadSync("proto/blog.proto");
const blogProto = grpc.loadPackageDefinition(blogDef).blog;

const client = new blogProto.BlogService(
  "localhost:50053",
  grpc.credentials.createInsecure(),
);

client.CreatePost(
  {
    title: "Hello gRPC",
    content: "Learning microservices",
    token: "valid-token",
  },
  (err, response) => {
    console.log("Client received:", response.message);
  },
);
