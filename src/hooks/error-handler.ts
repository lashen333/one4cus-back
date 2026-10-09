// src/hooks/error-handler.ts
import {
  FastifyError,
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
} from "fastify";
import { AppError } from "../common/errors/app-error.js";
import { errorResponse } from "../common/utils/response.js";
import { sendBackendLogToN8n } from "../modules/logging/backend-log.service.js";

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler(
    async (
      error: FastifyError | AppError,
      request: FastifyRequest,
      reply: FastifyReply
    ) => {
      if (error instanceof AppError) {
        await sendBackendLogToN8n({
          logType: error.statusCode >= 500 ? "error" : "warning",
          phase: "backend_api",
          stage: "app_error_handler",
          node: `${request.method} ${request.url}`,
          message: error.message,
          reason: error.code,
          requestId: request.id,
          url: request.url,
          method: request.method,
          statusCode: error.statusCode,
          rawJson: {
            details: error.details,
            params: request.params,
            query: request.query,
          },
        });

        return reply
          .status(error.statusCode)
          .send(errorResponse(error.message, error.code, error.details));
      }

      app.log.error(error);

      await sendBackendLogToN8n({
        logType: "error",
        phase: "backend_api",
        stage: "global_error_handler",
        node: `${request.method} ${request.url}`,
        message: error.message || "Unknown backend error",
        reason: error.code || "INTERNAL_SERVER_ERROR",
        requestId: request.id,
        url: request.url,
        method: request.method,
        statusCode: error.statusCode || 500,
        stack: error.stack,
        rawJson: {
          params: request.params,
          query: request.query,
          validation: error.validation,
        },
      });

      return reply
        .status(500)
        .send(errorResponse("Internal server error", "INTERNAL_SERVER_ERROR"));
    }
  );
}