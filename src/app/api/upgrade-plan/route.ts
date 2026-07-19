import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {

    try {

        await connectDB();

        const { email, plan } = await req.json();

        const user = await User.findOne({ email });

        if (!user) {

            return NextResponse.json({

                success: false,
                message: "User not found"

            });

        }

        user.plan = plan;

        await user.save();

        return NextResponse.json({

            success: true,
            message: `🎉 Congratulations! You are now a ${plan} member.`

        });

    }

    catch (err) {

        console.log(err);

        return NextResponse.json({

            success: false,
            message: "Something went wrong."

        });

    }

}