import sharp from "sharp";

export const compressImage = async (imageBuffer) => {
  const compressedBuffer = await sharp(imageBuffer)
    .resize({
      width: 800,
      withoutEnlargement: true,
    })
    .jpeg({ quality: 80 })
    .toBuffer();

  return compressedBuffer;
};
