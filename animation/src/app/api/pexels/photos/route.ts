import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "nature";
  const per_page = searchParams.get("per_page") || "20";

  const API_KEY = process.env.PEXELS_API_KEY;

  if (!API_KEY) {
    return NextResponse.json({ error: "Pexels API key not configured" }, { status: 500 });
  }

  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${query}&per_page=${per_page}`,
      {
        headers: {
          Authorization: API_KEY,
        },
      }
    );

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch photos from Pexels" }, { status: 500 });
  }
}
