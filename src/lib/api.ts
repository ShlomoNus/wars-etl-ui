const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:5000";

export type RecordType =
  | "files"
  | "pictures"
  | "papers"
  | "maps"
  | "movies"
  | "tapes";

export const RECORD_TYPES: RecordType[] = [
  "files",
  "pictures",
  "papers",
  "maps",
  "movies",
  "tapes",
];

async function request(path: string, options?: RequestInit) {
  const url = `${API_BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res;
}

export async function loadJsons(type: RecordType): Promise<void> {
  await request("load-jsons", {
    method: "POST",
    body: JSON.stringify({ type }),
  });
}

export async function loadPapers(): Promise<void> {
  await request("load-papers", {
    method: "POST",
  });
}
