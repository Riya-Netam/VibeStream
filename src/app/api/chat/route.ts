import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import Message from "@/models/Message";

export async function POST(
req:NextRequest
){

await connectDB();

const body=
await req.json();

const {
roomCode,
username,
message
}=body;

const newMessage=
await Message.create({

roomCode,
username,
message

});

return NextResponse.json({

success:true,
message:newMessage

});

}

export async function GET(
req:NextRequest
){

await connectDB();

const roomCode=
req.nextUrl.searchParams.get(
"roomCode"
);

const messages=
await Message.find({

roomCode

})
.sort({
createdAt:1
});

return NextResponse.json({

success:true,
messages

});

}