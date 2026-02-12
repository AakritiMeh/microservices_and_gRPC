const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

// Load Blog proto
const blogDef = protoLoader.loadSync("proto/blog.proto");
const blogProto = grpc.loadPackageDefinition(blogDef).blog;

// Load Auth proto
const authDef = protoLoader.loadSync("proto/auth.proto");
const authProto = grpc.loadPackageDefinition(authDef).auth;

const authClient = new authProto.AuthService(
  "localhost:50051",
  grpc.credentials.createInsecure(),
);

function createPost(call, callback) {
  console.log("Blog Service: Received request to create post");

  authClient.ValidateToken({ token: call.request.token }, (err, response) => {
    if (!response.isValid) {
      console.log("Blog Service: Invalid token");
      return callback(null, { message: "Unauthorized" });
    }

    console.log("Blog Service: Creating post...");
    console.log("Title:", call.request.title);

    callback(null, { message: "Post Created Successfully" });
  });
}

const server = new grpc.Server();
server.addService(blogProto.BlogService.service, {
  CreatePost: createPost,
});

server.bindAsync(
  "0.0.0.0:50052",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("Blog Service running on port 50052");
  },
);
