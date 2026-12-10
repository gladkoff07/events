import fastify from "fastify"
import fastifyJwt from "@fastify/jwt"
import { DotenvConfigOptions } from "dotenv"
import "reflect-metadata"

const app = fastify({ logger: true })

const start = async () => {
  try {
    await app.listen({ port: 3000, host: "0.0.0.0" })
    app.log.info("Server running")
  } catch (error) {
    app.log.error(error)
    process.exit(1)
  }
}
start()
