// src\modules\meta\meta.route.ts


import type { FastifyInstance } from "fastify";
import { sendMetaLead } from "./meta.controller.js";

export async function metaRoutes(app: FastifyInstance) {
  app.post(
    "/meta/lead",
    sendMetaLead,
  );
}