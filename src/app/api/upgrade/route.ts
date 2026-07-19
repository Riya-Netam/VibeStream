import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {

        await connectDB();

        const { email, plan } = await req.json();

        const validPlans = ["Free", "Bronze", "Silver", "Gold"];

        if (!validPlans.includes(plan)) {
            return NextResponse.json({
                success: false,
                message: "Invalid plan"
            });
        }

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
            message: `${plan} Plan Activated`
        });

    } catch (err) {

        console.log(err);

        return NextResponse.json({
            success: false,
            message: "Server Error"
        });

    }
}