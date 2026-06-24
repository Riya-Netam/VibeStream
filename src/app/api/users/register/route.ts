import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {

    try {

        await connectDB();

        const body = await req.json();

        const {
            username,
            email,
            password
        } = body;

        const existingUser =
            await User.findOne({ email });

        if (existingUser) {

            return NextResponse.json(
                {
                    message: "User already exists"
                },
                { status: 400 }
            )

        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        const user =
            await User.create({

                username,
                email,
                password: hashedPassword

            });

        return NextResponse.json({

            message: "User created successfully"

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