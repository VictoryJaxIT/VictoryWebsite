/**
 * @edit-guide
 * Shrinks photos in the browser before upload so they load quickly on the site and stay under
 * the upload limit. Large photos are resized to 2400px on the longest side.
 */
const MAX_EDGE = 2400;
const MAX_BYTES = 4_000_000;
const KEEP_AS_IS_BYTES = 1_200_000;

export interface PreparedImage {
  file: File;
  width: number;
  height: number;
}

async function decode(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.decoding = "async";
    image.src = url;
    await image.decode();
    return image;
  } catch {
    throw new Error(
      `“${file.name}” couldn’t be opened. Please save it as a JPEG or PNG and try again.`,
    );
  } finally {
    // Revoked after drawing below; keep the URL alive until then.
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}

function encode(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, quality),
  );
}

function rename(name: string, type: string) {
  const ext =
    type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  return name.replace(/\.[^.]+$/, "") + "." + ext;
}

export async function prepareImage(file: File): Promise<PreparedImage> {
  const image = await decode(file);
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
  const webReady = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/avif",
  ].includes(file.type);

  // GIFs may be animated, and small web-ready photos are already fine.
  if (
    webReady &&
    (file.type === "image/gif" ||
      (scale === 1 && file.size <= KEEP_AS_IS_BYTES))
  ) {
    if (file.size > MAX_BYTES)
      throw new Error(
        `“${file.name}” is too large. Please use a photo under 4 MB.`,
      );
    return { file, width, height };
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Your browser couldn’t resize this photo.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  // Keep transparency for PNG artwork; everything else becomes a JPEG.
  const keepsAlpha = file.type === "image/png" || file.type === "image/webp";
  let blob: Blob | null = null;
  for (const quality of [0.86, 0.75, 0.6]) {
    blob = await encode(
      canvas,
      keepsAlpha ? "image/webp" : "image/jpeg",
      quality,
    );
    if (blob && blob.size <= MAX_BYTES) break;
  }
  if (!blob || blob.size > MAX_BYTES)
    throw new Error(`“${file.name}” is too large even after resizing.`);
  return {
    file: new File([blob], rename(file.name, blob.type), { type: blob.type }),
    width: canvas.width,
    height: canvas.height,
  };
}
