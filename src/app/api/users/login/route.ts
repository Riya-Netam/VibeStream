import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {

    try {

        await connectDB();

        const body = await req.json();

        const {
            email,
            password
        } = body;

        const user = await User.findOne({
            email
        });

        if (!user) {

            return NextResponse.json(
                {
                    message: "User not found"
                },
                { status: 404 }
            )

        }

        const passwordMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!passwordMatch) {

            return NextResponse.json(
                {
                    message: "Invalid password"
                },
                { status: 401 }
            )

        }

        return NextResponse.json({

            message: "Login successful",

            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                plan: user.plan
            }

        });

    }
    catch (error) {

        console.log(error);

        return NextResponse.json(
            {
                message: "Something went wrong"
            },
            { status: 500 }
        )

    }

}