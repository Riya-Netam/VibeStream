import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req:Request){

try{

await connectDB();

const body=await req.json();

const {
email,
plan
}=body;

const user=await User.findOne({

email

});

if(!user){

return NextResponse.json({

success:false,
message:"User not found"

});

}

user.plan=plan;

await user.save();

return NextResponse.json({

success:true,
message:"Plan updated"

});

}catch(error){

console.log(error);

return NextResponse.json({

success:false,
message:"Server error"

});

}

}