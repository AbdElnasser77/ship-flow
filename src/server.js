const app = require("./app");
const http = require("node:http");
const env = require("./common/configs/env.config.js");

const server = http.createServer(app);

server.listen(env.PORT, () => {
  console.log(`server is running on port: ${env.PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`The Port ${env.PORT} is already in use`);
  } else {
    console.error("Server failed to run:", error);
  }
  process.exit(1);
});
