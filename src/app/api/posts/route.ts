import { NextRequest, NextResponse } from "next/server";
import { createPost, listPosts } from "@/lib/store";

// GET /api/posts — list saved posts, most recent first
export async function GET() {
  const posts = await listPosts();
  return NextResponse.json({ posts });
}

// POST /api/posts — save a newly generated post
export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { property, location, price, highlights, image } =
    (body ?? {}) as Record<string, unknown>;

  if (
    typeof property !== "string" ||
    typeof location !== "string" ||
    typeof price !== "string" ||
    typeof image !== "string"
  ) {
    return NextResponse.json(
      { error: "property, location, price and image (string) are required." },
      { status: 400 }
    );
  }

  if (!image.startsWith("data:image/")) {
    return NextResponse.json(
      { error: "image must be a base64 image data URL." },
      { status: 400 }
    );
  }

  const post = await createPost({
    property,
    location,
    price,
    highlights: Array.isArray(highlights)
      ? highlights.filter((item): item is string => typeof item === "string")
      : [],
    image,
  });

  return NextResponse.json({ post }, { status: 201 });
}
