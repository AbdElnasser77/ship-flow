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

// 1.take the req,
// 2. extract its body.
// 3. hash the password and save it
// 4. in login compare it.
// 5. if yes create the access token and refresh token and then send them both

// in endpoints
// token = req.headers['authorization']?.split('')[1]; ?

// try & catch and verify the jwt is correct.
// jwt.verify(token,access_secret);

// jwt.sign(payload, secret , expiry)
