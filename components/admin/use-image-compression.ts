"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { compressImageFile } from "@/lib/images/compress";

/**
 * Mengompres gambar langsung di browser saat dipilih, lalu mengganti isi
 * input file dengan versi yang sudah diperkecil. Form sebaiknya menonaktifkan
 * tombol simpan selama `busy` agar berkas asli tidak ikut terkirim.
 */
export function useImageCompression(maxDimension = 1920) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.currentTarget;
      const files = Array.from(input.files ?? []);
      if (files.length === 0) return;

      setBusy(true);
      setError(null);

      try {
        const processed: File[] = [];
        for (const file of files) {
          processed.push(
            file.type.startsWith("image/")
              ? await compressImageFile(file, { maxDimension })
              : file,
          );
        }

        const transfer = new DataTransfer();
        for (const file of processed) transfer.items.add(file);
        input.files = transfer.files;
      } catch {
        setError("Gagal memproses gambar. Coba pilih berkas lain.");
        input.value = "";
      } finally {
        setBusy(false);
      }
    },
    [maxDimension],
  );

  return { busy, error, onChange };
}
