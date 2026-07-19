import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";

export default async function Downloads(){

await connectDB();

const session=await getServerSession();

const user=await User.findOne({

email:session?.user?.email

}).lean();

return(

<div
className="
min-h-screen
bg-black
text-white
p-8
"
>

<h1
className="
text-4xl
font-bold
mb-8
"
>

My Downloads

</h1>

<div className="space-y-4">

{!user?.downloads?.length ?(

<p>No downloaded videos</p>

):(

user.downloads.map(
(download:any,index:number)=>(

<div
key={index}
className="
bg-gray-900
p-4
rounded-xl
"
>

<h2 className="font-bold">

{download.title}

</h2>

<p className="text-gray-400">

{new Date(
download.downloadDate
).toLocaleDateString()}

</p>

</div>

)

)

)}

</div>

</div>

)

}