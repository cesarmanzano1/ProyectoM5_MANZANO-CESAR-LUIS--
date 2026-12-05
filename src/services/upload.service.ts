// src/services/upload.service.ts
export interface PresignResponse {
  url: string;
  key: string;
  publicUrl: string;
}

export const uploadImage = async (file: File): Promise<string> => {
  // 1. Pedimos URL firmada:
  const presignResponse = await fetch("/api/presign", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      filename: file.name,
      contentType: file.type,
    }),
  });

  if (!presignResponse.ok) {
    const errData = await presignResponse.json().catch(() => null);
    throw new Error(errData?.error ?? "No se pudo obtener la URL firmada");
  }

  const { url, publicUrl }: PresignResponse = await presignResponse.json();

  // 2. Upload directo a S3:
  const uploadResponse = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

if (!uploadResponse.ok) {
  const s3ErrorText = await uploadResponse.text().catch(() => "");
  console.error("[S3 PUT error]", uploadResponse.status, s3ErrorText);
  throw new Error("No se pudo subir la imagen a S3");
}
  // 3. Retornamos URL pública:
  return publicUrl;
};