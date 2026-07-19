import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {

        await connectDB();

        const body = await req.json();

        const {
            email,
            title,
            videoUrl
        } = body;

        const user = await User.findOne({
            email
        });

        if (!user) {
            return NextResponse.json({
                success: false,
                message: "User not found"
            });
        }

        // Download limits
        const limits: Record<string, number> = {
            Free: 1,
            Bronze: 5,
            Silver: 15,
            Gold: Number.MAX_SAFE_INTEGER
        };

        const today = new Date();

        const lastDate = user.lastDownloadDate
            ? new Date(user.lastDownloadDate)
            : null;

        const sameDay =
            lastDate &&
            today.toDateString() === lastDate.toDateString();

        // Reset counter on a new day
        if (!sameDay) {
            user.downloadCount = 0;
        }

        const limit = limits[user.plan] ?? 1;

        if (user.downloadCount >= limit) {

            return NextResponse.json({
                success: false,
                message: `Daily download limit reached for ${user.plan} plan. Upgrade your plan to continue.`
            });

        }

        // Increase download count
        user.downloadCount += 1;
        user.lastDownloadDate = today;

        // Save download history
        user.downloads.push({
            title,
            videoUrl,
            downloadDate: today
        });

        await user.save();

        return NextResponse.json({
            success: true,
            message: `Download successful (${user.downloadCount}/${limit === Number.MAX_SAFE_INTEGER ? "∞" : limit} today)`
        });

    } catch (error) {

        console.log(error);

        return NextResponse.json({
            success: false,
            message: "Server error"
        });

    }
}