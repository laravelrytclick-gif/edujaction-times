import { NextResponse } from "next/server";
import { getNavigationData } from "@/lib/navigation/navigation.service";

export async function GET() {
  const data = await getNavigationData();
  return NextResponse.json({ success: true, data });
}
