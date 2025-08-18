import Fastify from "fastify";
import { clickhouse } from "./db/clickhouse";

const server = Fastify({ logger: false });

server.get("/health", async () => {
  return { status: "ok" };
});

const start = async () => {
  try {
    await server.listen({ port: 4000, host: "0.0.0.0" });
    console.log("🚀 API running on http://localhost:4000");
    const result = clickhouse.insert("", {});
    console.log(result);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
