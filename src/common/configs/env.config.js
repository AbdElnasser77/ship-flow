const dotenv = require("dotenv");
const { z } = require("zod");
dotenv.config();

const env = z.object({
  PORT: z.coerce.number().int().positive().max(65535),
  NODE_ENV: z.enum(["development", "production", "test"]),
});

const result = env.safeParse(process.env);

if (!result.success) {
  console.error(z.prettifyError(result.error));
  process.exit(1);
}

module.exports = result.data;
