// src\modules\meta\meta.controller.ts


import type { FastifyReply, FastifyRequest } from "fastify";

import { sendMetaCapiEvent } from "../../lib/meta/conversions-api.js";
import { sha256 } from "../../lib/meta/hash.js";

type MetaLeadBody = {
  eventId: string;

  entityType?: "service" | "deal" | "provider";
  entitySlug?: string;
  sourceTitle?: string;

  email?: string;
  phone?: string;

  eventSourceUrl?: string;
};

export async function sendMetaLead(
  request: FastifyRequest<{ Body: MetaLeadBody }>,
  reply: FastifyReply,
) {
  try {
    const {
      eventId,
      entityType,
      entitySlug,
      sourceTitle,
      email,
      phone,
      eventSourceUrl,
    } = request.body;

    if (!eventId) {
      return reply.status(400).send({
        success: false,
        message: "eventId is required.",
      });
    }

    /*
     * Hash personal information ONLY when it exists.
     */

    const emailHash = email
      ? sha256(email)
      : undefined;

    const normalizedPhone = phone
      ? phone.replace(/\D/g, "")
      : undefined;

    const phoneHash = normalizedPhone
      ? sha256(normalizedPhone)
      : undefined;

    /*
     * Fastify already gives us the request IP.
     */
    const clientIpAddress = request.ip;

    const clientUserAgent =
      request.headers["user-agent"];

    await sendMetaCapiEvent({
      eventName: "Lead",

      eventId,

      eventSourceUrl:
        eventSourceUrl ??
        request.headers.referer ??
        "",

      userData: {
        clientIpAddress,
        clientUserAgent,
        emailHash,
        phoneHash,
      },

      customData: {
        entity_type: entityType,
        entity_slug: entitySlug,
        source_title: sourceTitle,
      },
    });

    return reply.send({
      success: true,
      message: "Meta Lead event sent successfully.",
    });
  } catch (error) {
    request.log.error(
      {
        err: error,
      },
      "Meta CAPI Lead failed",
    );

    return reply.status(500).send({
      success: false,
      message: "Failed to send Meta CAPI Lead event.",
    });
  }
}