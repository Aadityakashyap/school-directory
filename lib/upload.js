import { promises as fs } from "fs";
import path from "path";

export const saveLocalImage = async (buffer, filename) => {
  const imagesDir = path.join(process.cwd(), "public", "schoolImages");
  await fs.mkdir(imagesDir, { recursive: true });
  const safeName = `${Date.now()}-${filename.replace(/\s+/g, "-")}`;
  const filePath = path.join(imagesDir, safeName);
  await fs.writeFile(filePath, buffer);
  return `/schoolImages/${safeName}`;
};
