"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

export default function WatchParty(){

const {data:session}=useSession();

const [roomCode,setRoomCode]=useState("");
const [joinCode,setJoinCode]=useState("");
const [joinedRoom,setJoinedRoom]=useState("");
const [members,setMembers]=useState<string[]>([]);

const createRoom=()=>{

const code=Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

setRoomCode(code);

setJoinCode(code);

};

const joinRoom=async()=>{

if(!joinCode){

alert("Enter room code");

return;

}

const response=await fetch(
"/api/watchparty",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

roomCode:joinCode.toUpperCase(),
email:session?.user?.email

})

}

);

const data=await response.json();

if(data.success){

setJoinedRoom(
joinCode.toUpperCase()
);

setMembers(
data.members
);

}

};

return(

<div className="min-h-screen bg-black text-white p-10">

<h1 className="text-4xl font-bold mb-8 text-center">

Watch Party

</h1>

<div
className="
bg-gray-900
max-w-md
mx-auto
p-8
rounded-2xl
space-y-6
"
>

<div className="text-center">

<button
onClick={createRoom}
className="
bg-cyan-500
px-6
py-3
rounded-lg
mb-4
"
>

Create Room

</button>

{roomCode &&(

<div>

<p>Created Room:</p>

<h2
className="
text-3xl
font-bold
text-cyan-400
"
>

{roomCode}

</h2>

</div>

)}

</div>

<hr className="border-gray-700"/>

<input
type="text"
placeholder="Enter Room Code"
value={joinCode}
onChange={(e)=>
setJoinCode(
e.target.value
)
}
className="
w-full
p-3
rounded-lg
bg-black
border
border-gray-700
"
/>

<button
onClick={joinRoom}
className="
w-full
bg-green-600
py-3
rounded-lg
"
>

Join Room

</button>

{joinedRoom &&(

<div>

<h2 className="text-xl font-bold">

Room:

<span className="text-cyan-400 ml-2">

{joinedRoom}

</span>

</h2>

<h3 className="mt-4 mb-2">

Members:

</h3>

{members.map((member,index)=>(

<div
key={index}
className="
bg-gray-800
rounded-lg
p-2
mb-2
"
>

{member}

</div>

))}

</div>

)}

</div>

</div>

);

}