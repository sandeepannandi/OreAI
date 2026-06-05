import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "lofi";
  const per_page = searchParams.get("per_page") || "20";
  const filter = searchParams.get("filter") || "";

  const API_KEY = process.env.FREESOUND_API_KEY;

  if (!API_KEY) {
    return NextResponse.json({ error: "Freesound API key not configured" }, { status: 500 });
  }

  try {
    // Freesound.org API v2 - Text Search
    // Docs: https://freesound.org/docs/api/resources_apiv2.html#text-search
    let url = `https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(query)}&token=${API_KEY}&page_size=${per_page}&fields=id,name,previews,username,tags,duration&sort=score`;

    if (filter) {
      url += `&filter=${encodeURIComponent(filter)}`;
    }

    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Freesound API error (${response.status}):`, errorText);
      return NextResponse.json({ error: "Freesound API error", details: errorText }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Freesound fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch from Freesound" }, { status: 500 });
  }
}
