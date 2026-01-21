import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Country from "@/models/Country";

// CREATE COUNTRY
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    

    const body = await req.json();
    const { name, category } = body;

    if (!name || !category) {
      return NextResponse.json(
        { success: false, message: "Name and category are required" },
        { status: 400 }
      );
    }

    const country = await Country.create({ name, category });

    return NextResponse.json(
      { success: true, data: country },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// GET ALL COUNTRIES
export async function GET() {
  try {
    await dbConnect();

    const countries = await Country.find().sort({ name: 1 });

    return NextResponse.json({
      success: true,
      count: countries.length,
      data: countries,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
