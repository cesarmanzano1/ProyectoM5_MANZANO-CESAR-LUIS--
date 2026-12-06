// api/presign.ts
import { randomUUID } from "node:crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// Credenciales de AWS y Bucket (conecta con AWS):
const s3 = new S3Client({
  region: process.env.AWS_REGION!,
  requestChecksumCalculation: "WHEN_REQUIRED",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.S3_BUCKET!;

// Formatos permitidos:
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Solo permitimos POST:
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body =
      typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body ?? {};
    const contentType = String(body.contentType ?? "").toLowerCase();
    const folder =
      typeof body.folder === "string" && body.folder.trim()
        ? body.folder.trim().replace(/^\/+|\/+$/g, "")
        : "products";

    if (!ALLOWED_TYPES.includes(contentType)) {
      return res.status(400).json({
        error: "Formato no permitido. Solo se aceptan JPEG, PNG o WEBP.",
      });
    }

    const extension = EXTENSION_BY_TYPE[contentType] ?? "bin";
    const key = `${folder}/${randomUUID()}.${extension}`;

    const command = new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
      ChecksumAlgorithm: undefined,
    });

    // Valor en segundos (600 seg = 10 minutos):
    const url = await getSignedUrl(s3, command, { expiresIn: 600 });

    const publicUrl = `https://${BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    return res.status(200).json({
      url,
      key,
      publicUrl,
    });
  } catch (error) {
    console.error("[presign] failed", error);

    return res.status(500).json({
      error: "No se pudo generar la URL firmada",
    });
  }
}