import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {

    try {

        await connectDB();

        const body = await req.json();

        const { email, theme } = body;

        await User.findOneAndUpdate(

            { email },

            {
                theme,
            }

        );

        return NextResponse.json({

            success: true,

            message: "Theme updated successfully."

        });

    } catch (error) {

        console.log(error);

        return NextResponse.json({

            success: false,

            message: "Server Error"

        });

    }

}