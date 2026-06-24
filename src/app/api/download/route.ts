import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request){

try{

await connectDB();

const body=await req.json();

const {email}=body;

const user=await User.findOne({
email
});

if(!user){

return NextResponse.json(
{
message:"User not found"
},
{
status:404
}
)

}

const limits:any={

Free:1,
Bronze:3,
Silver:10,
Gold:999

};

const today=new Date();

const lastDate=user.lastDownloadDate
?new Date(user.lastDownloadDate)
:null;

const sameDay=
lastDate &&
today.toDateString()===
lastDate.toDateString();

if(!sameDay){

user.downloadCount=0;

}

if(
user.downloadCount>=
limits[user.plan]
){

return NextResponse.json(
{
success:false,
message:"Daily limit reached"
}
)

}

user.downloadCount+=1;

user.lastDownloadDate=today;

await user.save();

return NextResponse.json({

success:true,
remaining:
limits[user.plan]-
user.downloadCount

})

}catch(error){

console.log(error);

return NextResponse.json(
{
success:false
},
{
status:500
}
)

}

}