import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

  try {

    await connectDB();

    const body = await req.json();

    const { email, plan } = body;

    await User.findOneAndUpdate(
      { email },
      { plan }
    );

    return NextResponse.json({
      success: true
    });

  } catch(error){

    console.log(error);

    return NextResponse.json(
      {
        success:false
      },
      {
        status:500
      }
    );

  }

}