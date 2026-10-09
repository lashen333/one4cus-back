// src\lib\meta\conversions-api.ts
type MetaCapiEvent = {
  eventName: string;
  eventId: string;
  eventSourceUrl: string;

  userData?: {
    clientIpAddress?: string;
    clientUserAgent?: string;
    emailHash?: string;
    phoneHash?: string;
    fbp?: string;
    fbc?: string;
  };

  customData?: Record<string, unknown>;
};

export async function sendMetaCapiEvent({
  eventName,
  eventId,
  eventSourceUrl,
  userData,
  customData,
}: MetaCapiEvent) {
  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
  const apiVersion = process.env.META_GRAPH_API_VERSION;
  const testEventCode = process.env.META_TEST_EVENT_CODE;

  console.log("Meta environment check:", {
    pixelId,
    hasAccessToken: Boolean(accessToken),
    apiVersion,
  });

  if (!pixelId) {
    throw new Error("META_PIXEL_ID is missing.");
  }

  if (!accessToken) {
    throw new Error("META_CAPI_ACCESS_TOKEN is missing.");
  }

  if (!apiVersion) {
    throw new Error("META_GRAPH_API_VERSION is missing.");
  }

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        event_source_url: eventSourceUrl,

        user_data: {
          client_ip_address: userData?.clientIpAddress,
          client_user_agent: userData?.clientUserAgent,

          em: userData?.emailHash
            ? [userData.emailHash]
            : undefined,

          ph: userData?.phoneHash
            ? [userData.phoneHash]
            : undefined,

          fbp: userData?.fbp,
          fbc: userData?.fbc,
        },

        custom_data: customData,
      },
    ],
    ...(testEventCode
    ? { test_event_code: testEventCode }
    : {}),
  };

  const url =
    `https://graph.facebook.com/${apiVersion}/${pixelId}/events` +
    `?access_token=${encodeURIComponent(accessToken)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = (await response.json()) as {
    error?: {
      message?: string;
    };
    [key: string]: unknown;
  };

  console.log("Meta CAPI status:", response.status);
  console.log(
    "Meta CAPI response:",
    JSON.stringify(result, null, 2),
  );

  if (!response.ok) {
    throw new Error(
      result?.error?.message ??
        `Meta CAPI request failed with status ${response.status}`,
    );
  }

  return result;
}