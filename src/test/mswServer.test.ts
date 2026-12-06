// src/test/mswServer.test.ts
import { describe, expect, test } from "vitest";
import { http, HttpResponse } from "msw";
import { uploadImage } from "../services/upload.service";
import { server } from "./mswServer";

describe("uploadImage con MSW", () => {
  test("solicita presigned URL y sube la imagen devolviendo publicUrl", async () => {
    const file = new File(["contenido"], "coca.png", { type: "image/png" });
    const publicUrl = await uploadImage(file);

    expect(publicUrl).toBe("https://cdn.fake/producto.png");
  });

  test("lanza error cuando el formato no está permitido", async () => {
    const gifFile = new File(["gif"], "animado.gif", { type: "image/gif" });

    await expect(uploadImage(gifFile)).rejects.toThrow(
      /Formato no permitido/i,
    );
  });

  test("lanza error cuando falla el PUT hacia S3", async () => {
    server.use(
      http.put("https://s3.fake/presigned-url", () => {
        return new HttpResponse("Forbidden", { status: 403 });
      }),
    );

    const file = new File(["contenido"], "coca.webp", { type: "image/webp" });
    await expect(uploadImage(file)).rejects.toThrow(
      /No se pudo subir la imagen a S3/i,
    );
  });
});