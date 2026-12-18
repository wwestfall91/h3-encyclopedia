import { Zip, ZipPassThrough } from "fflate";

export type ZipProgress = { done: number; total: number };

const CONCURRENCY = 6;

async function fetchSound(name: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(`../../../soundbites/${encodeURIComponent(name)}`);
    const type = response.headers.get("content-type") ?? "";
    // Missing files can fall back to index.html with a 200 status
    if (!response.ok || type.includes("text/html")) return null;
    return new Uint8Array(await response.arrayBuffer());
  } catch {
    return null;
  }
}

export async function downloadSoundbitesZip(
  sounds: string[],
  onProgress: (progress: ZipProgress) => void
): Promise<{ added: number; skipped: string[] }> {
  const names = Array.from(new Set(sounds.filter((s) => s.trim() !== "")));
  const parts: Uint8Array[] = [];
  const skipped: string[] = [];
  let added = 0;
  let done = 0;
  let next = 0;

  let finish!: () => void;
  let fail!: (e: Error) => void;
  const finished = new Promise<void>((resolve, reject) => {
    finish = resolve;
    fail = reject;
  });

  // MP3s are already compressed, so entries are stored without deflating
  const zip = new Zip((err, chunk, final) => {
    if (err) return fail(err);
    parts.push(chunk);
    if (final) finish();
  });

  // Zip entries must be written one at a time; downloads run in parallel ahead of it
  const downloads = new Map<number, Promise<Uint8Array | null>>();
  const startDownload = (i: number) => {
    if (i < names.length && !downloads.has(i)) downloads.set(i, fetchSound(names[i]));
  };

  for (let i = 0; i < Math.min(CONCURRENCY, names.length); i++) startDownload(i);

  while (next < names.length) {
    const i = next++;
    const data = await downloads.get(i)!;
    downloads.delete(i);
    startDownload(i + CONCURRENCY);

    if (data) {
      const entry = new ZipPassThrough(names[i]);
      zip.add(entry);
      entry.push(data, true);
      added++;
    } else {
      skipped.push(names[i]);
    }
    onProgress({ done: ++done, total: names.length });
  }

  zip.end();
  await finished;

  const url = URL.createObjectURL(new Blob(parts as BlobPart[], { type: "application/zip" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "H3Lore-Soundbites.zip";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);

  return { added, skipped };
}
