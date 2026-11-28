import { type ActionFunctionArgs } from "react-router";
import { uploadToR2 } from "~/services/r2.server";
import { canAccessAdmin, getSessionUser } from "~/services/auth.server";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * API Endpoint for handling authenticated image uploads to Cloudflare R2.
 */
export async function action({ request, context }: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  // Enforce Admin / Operator authentication
  const user = await getSessionUser(request);
  if (!user || !canAccessAdmin(user.role)) {
    return Response.json(
      { error: "Unauthorized: Admin or Operator session required." },
      { status: 401 }
    );
  }

  const cloudflareEnv = (context as any).cloudflare?.env;
  const bucket = cloudflareEnv?.R2_BUCKET || cloudflareEnv?.MEDIA_BUCKET;

  if (!bucket) {
    return Response.json(
      { error: "R2 bucket binding is not configured in Cloudflare environment context." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file || !(file instanceof File)) {
      return Response.json({ error: "No valid file provided." }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return Response.json(
        { error: "Unsupported file type. Only JPEG, PNG, WebP, and GIF images are allowed." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return Response.json(
        { error: "File exceeds maximum allowed size of 10 MB." },
        { status: 413 }
      );
    }

    const uniqueId = crypto.randomUUID();
    const extension =
      file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
        ? "webp"
        : file.type === "image/gif"
        ? "gif"
        : "jpg";
    const key = `media/${uniqueId}.${extension}`;

    const arrayBuffer = await file.arrayBuffer();

    const uploadResult = await uploadToR2(bucket, key, arrayBuffer, {
      contentType: file.type,
    });

    return Response.json({
      success: true,
      url: uploadResult.url,
      key: uploadResult.key,
    });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
