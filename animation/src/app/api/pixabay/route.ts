import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "lofi";
  const type = searchParams.get("type") || "music";
  const per_page = searchParams.get("per_page") || "20";

  const API_KEY = process.env.PIXABAY_API_KEY;
  if (!API_KEY) {
    return NextResponse.json({ error: "Pixabay API key not configured" }, { status: 500 });
  }

  try {
    // CRITICAL FIX: Make sure the trailing slashes are present after 'music/' and 'sound-effects/'
    // Without the trailing slash, Pixabay redirects to the main image database.
    const endpoint = type === "music" ? "music/" : "sound-effects/";
    
    // Construct the URL ensuring it hits the specialized audio sub-paths
    const url = `https://pixabay.com/api/${endpoint}?key=${API_KEY}&q=${encodeURIComponent(query)}&per_page=${per_page}`;

    console.log("Fetching from target URL:", url); 

    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Pixabay API error (${response.status}):`, errorText);
      return NextResponse.json({ error: "Pixabay API responded with an error" }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch from Pixabay" }, { status: 500 });
  }
}
