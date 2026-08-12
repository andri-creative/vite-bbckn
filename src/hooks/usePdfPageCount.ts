import { useState, useEffect } from "react";

/**
 * Custom Hook untuk menghitung jumlah halaman PDF secara otomatis dari URL
 * Tanpa perlu input manual 'pages' dari admin / backend.
 */
export function usePdfPageCount(pdfUrl: string): number {
  const [numPages, setNumPages] = useState<number>(1);

  useEffect(() => {
    if (!pdfUrl) return;

    let isMounted = true;
    fetch(pdfUrl)
      .then((res) => res.arrayBuffer())
      .then((buffer) => {
        const text = new TextDecoder("latin1").decode(new Uint8Array(buffer));
        // Mencari objek PDF Catalog '/Count N' yang mencatat total halaman
        const matches = [...text.matchAll(/\/Count\s+(\d+)/g)];
        if (matches.length > 0) {
          const counts = matches.map((m) => parseInt(m[1], 10));
          const maxCount = Math.max(...counts);
          if (isMounted && maxCount > 0) {
            setNumPages(maxCount);
          }
        }
      })
      .catch(() => {
        if (isMounted) setNumPages(1);
      });

    return () => {
      isMounted = false;
    };
  }, [pdfUrl]);

  return numPages;
}
