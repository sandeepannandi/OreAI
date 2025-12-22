import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
    try {
        // Get the access token from the request body
        const body = await request.json();
        const { accessToken } = body;

        if (!accessToken) {
            return NextResponse.json(
                { error: "No access token provided" },
                { status: 400 }
            );
        }

        // Create a Supabase client with the user's access token
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                global: {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                },
            }
        );

        // Get the user from the access token
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            return NextResponse.json(
                { error: "Invalid access token" },
                { status: 401 }
            );
        }

        const email = user.email;

        if (!email) {
            return NextResponse.json(
                { error: "No email found in user profile" },
                { status: 400 }
            );
        }

        // Insert user email into the users table
        const { data, error } = await supabase
            .from("users")
            .upsert(
                {
                    id: user.id,
                    email: email
                },
                {
                    onConflict: "id",
                    ignoreDuplicates: false
                }
            )
            .select();

        if (error) {
            console.error("Error inserting user into database:", error);
            return NextResponse.json(
                { error: "Failed to insert user into database", details: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { success: true, message: "User email inserted successfully", data },
            { status: 200 }
        );
    } catch (error) {
        console.error("Unexpected error in insert-user route:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
