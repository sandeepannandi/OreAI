import { NextResponse } from "next/server";
import { z } from "zod";

export function handleZodError(error: unknown) {
  if (error instanceof z.ZodError) {
    return NextResponse.json({
      error: "Validation failed",
      details: error.issues.map((e: z.ZodIssue) => ({
        path: e.path.join('.'),
        message: e.message
      }))
    }, { status: 400 });
  }
  
  return NextResponse.json({ 
    error: "An unexpected error occurred during validation" 
  }, { status: 500 });
}
