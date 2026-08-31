/**
 * Storage layer for saved posts.
 *
 * Current implementation: one JSON file per post on local disk. This is
 * fine for local development and for any deployment target with a
 * persistent, writable filesystem (a VM, a container, etc).
 *
 * IMPORTANT: this will NOT work once deployed to Vercel (or any other
 * serverless host) because serverless functions run on an ephemeral,
 * read-only filesystem — writes here either fail or silently disappear
 * between requests. Before going live with this feature, swap this file
 * for a real database client (Vercel Postgres, Neon, Supabase, Turso,
 * etc). Every other file in the app only imports from here, so that's
 * the only file that needs to change.
 */

import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export interface SavedPost {
  id: string;
  property: string;
  location: string;
  price: string;
  highlights: string[];
  image: string; // base64 PNG data URL
  createdAt: string;
}

export type NewPost = Omit<SavedPost, "id" | "createdAt">;

const DATA_DIR = path.join(process.cwd(), "data", "posts");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function postPath(id: string) {
  // id comes from randomUUID() when we create posts, but guard against
  // path traversal in case a caller ever passes an arbitrary id in.
  const safeId = id.replace(/[^a-zA-Z0-9-]/g, "");
  return path.join(DATA_DIR, `${safeId}.json`);
}

export async function listPosts(): Promise<SavedPost[]> {
  await ensureDataDir();
  const files = await fs.readdir(DATA_DIR);

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".json"))
      .map(async (file) => {
        const content = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
        return JSON.parse(content) as SavedPost;
      })
  );

  return posts.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getPost(id: string): Promise<SavedPost | null> {
  await ensureDataDir();

  try {
    const content = await fs.readFile(postPath(id), "utf-8");
    return JSON.parse(content) as SavedPost;
  } catch {
    return null;
  }
}

export async function createPost(data: NewPost): Promise<SavedPost> {
  await ensureDataDir();

  const post: SavedPost = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...data,
  };

  await fs.writeFile(postPath(post.id), JSON.stringify(post, null, 2), "utf-8");

  return post;
}

export async function deletePost(id: string): Promise<boolean> {
  await ensureDataDir();

  try {
    await fs.unlink(postPath(id));
    return true;
  } catch {
    return false;
  }
}
