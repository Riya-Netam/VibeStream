import { connectDB } from "@/lib/db";
import Comment from "@/models/Comment";
import { NextResponse } from "next/server";

const badWords = [
    "idiot",
    "stupid",
    "hate",
    "fuck",
    "shit",
    "bitch",
    "asshole",
    "bastard",
    "damn"
];

// GET COMMENTS
export async function GET(req: Request) {

    await connectDB();

    const { searchParams } = new URL(req.url);

    const videoId = searchParams.get("videoId");

    const comments = await Comment.find({
        videoId,
    }).sort({
        createdAt: -1,
    });

    return NextResponse.json(comments);

}

// POST COMMENT
export async function POST(req: Request) {

    await connectDB();

    const body = await req.json();

    const text = body.comment.toLowerCase();

    // Bad words
    const containsBadWord = badWords.some(word =>
        text.includes(word)
    );

    if (containsBadWord) {

        return NextResponse.json({
            success: false,
            message: "Your comment contains inappropriate language."
        });

    }

    // Repeated special characters
    if (/([!@#$%^&*])\1{4,}/.test(text)) {

        return NextResponse.json({
            success: false,
            message: "Spam comment detected."
        });

    }

    // Very long repeated character
    if (/(.)\1{7,}/.test(text)) {

        return NextResponse.json({
            success: false,
            message: "Spam comment detected."
        });

    }

    const comment = await Comment.create(body);

    return NextResponse.json({
        success: true,
        comment,
    });

}

export async function DELETE(req: Request) {

    try {

        await connectDB();

        const body = await req.json();

        const { id, email } = body;

        const comment = await Comment.findById(id);

        if (!comment) {

            return NextResponse.json({

                success: false,
                message: "Comment not found"

            });

        }

        if (comment.email !== email) {

            return NextResponse.json({

                success: false,
                message: "Not authorized"

            });

        }

        await Comment.findByIdAndDelete(id);

        return NextResponse.json({

            success: true

        });

    } catch (error) {

        console.log(error);

        return NextResponse.json({

            success: false,
            message: "Server Error"

        });

    }

}

// LIKE / DISLIKE / REPORT
export async function PATCH(req: Request) {

    await connectDB();

    const body = await req.json();

    const { id, action } = body;

    const comment = await Comment.findById(id);

    if (!comment) {

        return NextResponse.json({
            success: false,
        });

    }

    if (action === "like") {

        comment.likes++;

    }

    if (action === "dislike") {

        comment.dislikes++;

    }

    if (action === "report") {

        comment.reports++;

    }

    await comment.save();

    return NextResponse.json({
        success: true,
    });

}