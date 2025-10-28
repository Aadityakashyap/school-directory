import { uploadToCloudinary } from "@/lib/cloudinary";
import { saveLocalImage } from "@/lib/upload";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        { error: "Invalid content type" },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Image file is required" },
        { status: 400 }
      );
    }

    const filename = file.name || "upload.jpg";
    const mimetype = file.type || "image/jpeg";
    const buffer = Buffer.from(await file.arrayBuffer());

    let imageUrl;
    const mode = process.env.IMAGE_STORAGE_MODE || "local";

    if (mode === "cloudinary") {
      imageUrl = await uploadToCloudinary(buffer, filename, mimetype);
    } else {
      imageUrl = await saveLocalImage(buffer, filename);
    }

    return NextResponse.json({ url: imageUrl }, { status: 200 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
};
