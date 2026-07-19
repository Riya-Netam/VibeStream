import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req:Request){

try{

await connectDB();

const body=await req.json();

const {
username,
email,
password
}=body;

const existingUser=
await User.findOne({email});

if(existingUser){

return NextResponse.json({

success:false,
message:"User already exists"

});

}

const hashedPassword=
await bcrypt.hash(
password,
10
);

await User.create({

username,
email,
password:hashedPassword,
plan:"Free",
theme:"dark",
downloads:[],
downloadCount:0

});

return NextResponse.json({

success:true

});

}catch(error){

console.log(error);

return NextResponse.json({

success:false

});

}

}