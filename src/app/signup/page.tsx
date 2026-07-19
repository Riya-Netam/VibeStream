"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup(){

const router=useRouter();

const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSignup=async()=>{

const response=await fetch(
"/api/signup",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username,
email,
password
})
}
);

const data=await response.json();

if(data.success){

alert("Signup successful");

router.push("/login");

}else{

alert(
data.message ||
"Signup failed"
);

}

}; // ← function ends here

return(

<div className="min-h-screen bg-black text-white flex justify-center items-center">

<div className="bg-gray-900 p-8 rounded-xl w-[400px]">

<h1 className="text-3xl mb-6">

Signup

</h1>

<input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
className="w-full p-3 mb-4 bg-black rounded"
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-3 mb-4 bg-black rounded"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full p-3 mb-4 bg-black rounded"
/>

<button
onClick={handleSignup}
className="w-full bg-cyan-500 p-3 rounded"
>

Signup

</button>

</div>

</div>

);

}