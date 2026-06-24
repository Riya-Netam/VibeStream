import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Video from "@/models/Video";

export async function GET() {

    try {

        await connectDB();

        const videos = await Video.find();

        return NextResponse.json(videos);

    }
    catch (error) {

        console.log(error);

        return NextResponse.json(
            {
                message: "Error fetching videos"
            },
            { status: 500 }
        )

    }

}