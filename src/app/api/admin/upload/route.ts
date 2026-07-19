import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import Video from "@/models/Video";

export async function POST(req: NextRequest) {

    try {

        await connectDB();

        const body = await req.json();

        const {
            title,
            description,
            thumbnail,
            videoUrl,
            category,
            premium,
        } = body;

        const video = await Video.create({

            title,
            description,
            thumbnail,
            videoUrl,
            category,
            premium,

        });

        return NextResponse.json({

            success: true,
            message: "🎉 Video uploaded successfully!",
            video,

        });

    } catch (error) {

        console.log(error);

        return NextResponse.json({

            success: false,
            message: "Something went wrong.",

        });

    }

}