import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import WatchParty from "@/models/WatchParty";

export async function POST(
    req: NextRequest
) {

    await connectDB();

    const body =
        await req.json();

    const {

        roomCode,
        host,
        participant,
        playing,
        currentTime

    } = body;

    let room =
        await WatchParty.findOne({

            roomCode

        });

    if (!room) {

        room =
            await WatchParty.create({

                roomCode,

                host,

                participants: [
                    participant
                ],

                playing: false,
                currentTime: 0

            });

    } else {

        if (

            participant &&
            !room.participants.includes(
                participant
            )

        ) {

            room.participants.push(
                participant
            );

        }

        if (
            playing !== undefined
        ) {

            room.playing =
                playing;

        }

        if (
            currentTime !== undefined
        ) {

            room.currentTime =
                currentTime;

        }

        await room.save();

    }

    return NextResponse.json({

        success: true,
        room

    });

}

export async function GET(
    req: NextRequest
) {

    await connectDB();

    const roomCode =
        req.nextUrl.searchParams.get(
            "roomCode"
        );

    const room =
        await WatchParty.findOne({

            roomCode

        });

    return NextResponse.json({

        success: true,
        room

    });

}