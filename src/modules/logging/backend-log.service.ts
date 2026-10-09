// src\modules\logging\backend-log.service.ts
//this file pass the logs to the n8n workflow via webhook
type BackendLogType = "info" | "warning" | "error" | "success" | "debug";

type BackendLogPayload = {
  executionId?: string;
  workflow?: string;
  phase?: string;
  stage?: string;
  node?: string;
  logType: BackendLogType;
  message: string;
  reason?: string;
  environment?: string;
  source?: "backend";
  requestId?: string;
  url?: string;
  method?: string;
  statusCode?: number;
  stack?: string;
  rawJson?: Record<string, unknown>;
  createdAt?: string;
};

export async function sendBackendLogToN8n(payload: BackendLogPayload) {
  const webhookUrl = process.env.N8N_BACKEND_LOG_WEBHOOK_URL;
  const secret = process.env.N8N_BACKEND_LOG_SECRET;

  if (!webhookUrl) {
    console.error("N8N_BACKEND_LOG_WEBHOOK_URL is missing");
    return;
  }

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-one4cus-log-secret": secret || "",
      },
      body: JSON.stringify({
        workflow: "one4cus-backend",
        source: "backend",
        environment: process.env.NODE_ENV || "development",
        createdAt: new Date().toISOString(),
        ...payload,
      }),
    });
  } catch (error) {
    console.error("Failed to send backend log to n8n:", error);
  }
}