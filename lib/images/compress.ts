const SKIP_TYPES = new Set(["image/svg+xml", "image/gif"]);

export type CompressImageOptions = {
  /** Sisi terpanjang maksimum dalam piksel. Default 1920. */
  maxDimension?: number;
  /** Kualitas WebP 0–1. Default 0.85. */
  quality?: number;
};

type DecodedImage = {
  width: number;
  height: number;
  draw: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
  ) => void;
  release: () => void;
};

async function decode(file: File): Promise<DecodedImage> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });
      return {
        width: bitmap.width,
        height: bitmap.height,
        draw: (context, width, height) =>
          context.drawImage(bitmap, 0, 0, width, height),
        release: () => bitmap.close(),
      };
    } catch {
      // Sebagian browser lama tidak mendukung opsi imageOrientation.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Gagal membaca gambar."));
      element.src = url;
    });

    return {
      width: image.naturalWidth,
      height: image.naturalHeight,
      draw: (context, width, height) =>
        context.drawImage(image, 0, 0, width, height),
      release: () => URL.revokeObjectURL(url),
    };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

/**
 * Mengecilkan gambar di browser sebelum dikirim ke Server Action supaya
 * tidak melewati batas body request (1 MB secara default, 4 MB di app ini).
 * GIF dan SVG dibiarkan apa adanya agar animasi/vektornya tidak rusak.
 */
export async function compressImageFile(
  file: File,
  options: CompressImageOptions = {},
): Promise<File> {
  if (!file.type.startsWith("image/") || SKIP_TYPES.has(file.type)) return file;
  if (typeof document === "undefined") return file;

  const maxDimension = options.maxDimension ?? 1920;
  const quality = options.quality ?? 0.85;

  const image = await decode(file);

  try {
    const scale = Math.min(
      1,
      maxDimension / Math.max(image.width, image.height),
    );
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) return file;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    image.draw(context, width, height);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/webp", quality);
    });

    if (!blob) return file;

    const type = blob.type || "image/webp";
    const extension =
      type === "image/png" ? "png" : type === "image/jpeg" ? "jpg" : "webp";
    const baseName = file.name.replace(/\.[^.]+$/, "") || "gambar";
    const compressed = new File([blob], `${baseName}.${extension}`, {
      type,
      lastModified: Date.now(),
    });

    return compressed.size < file.size ? compressed : file;
  } finally {
    image.release();
  }
}
