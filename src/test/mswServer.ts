// src/test/mswServer.ts
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const handlers = [
  http.post("/api/presign", async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as {
      contentType?: string;
    };
    const contentType = String(body.contentType ?? "").toLowerCase();

    if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) {
      return HttpResponse.json(
        { error: "Formato no permitido. Solo se aceptan JPEG, PNG o WEBP." },
        { status: 400 },
      );
    }

    return HttpResponse.json({
      url: "https://s3.fake/presigned-url",
      key: "products/fake-id.png",
      publicUrl: "https://cdn.fake/producto.png",
    });
  }),

  http.put("https://s3.fake/presigned-url", () => {
    return new HttpResponse(null, { status: 200 });
  }),
];

export const server = setupServer(...handlers);