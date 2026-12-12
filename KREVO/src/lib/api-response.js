// ==========================================
// KREVO - Consistent API JSON Responses
// ==========================================

import { NextResponse } from "next/server";

export function ok(data = null, message = "Success", status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function fail(message = "Something went wrong", status = 400) {
  return NextResponse.json(
    {
      success: false,
      message,
      data: null,
    },
    { status }
  );
}
