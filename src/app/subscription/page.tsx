"use client";

import { useSession } from "next-auth/react";

const plans = [

{
name:"Free",
price:"₹0",
downloads:"1/day"
},

{
name:"Bronze",
price:"₹99",
downloads:"3/day"
},

{
name:"Silver",
price:"₹199",
downloads:"10/day"
},

{
name:"Gold",
price:"₹499",
downloads:"Unlimited"
}

];

export default function SubscriptionPage(){

const {data:session}=useSession();

const upgradePlan=async(plan:string)=>{

const res=await fetch(
"/api/upgrade",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email:session?.user?.email,
plan

})

}
);

const data=await res.json();

if(data.success){

alert(
`Plan upgraded to ${plan}`
);

}

}

return(

<div className="
min-h-screen
bg-black
text-white
p-8
">

<h1 className="
text-4xl
font-bold
text-center
mb-10
">
Upgrade Plan
</h1>

<div className="
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-4
gap-6
">

{plans.map((plan)=>(

<div
key={plan.name}
className="
bg-gray-900
p-6
rounded-2xl
"
>

<h2 className="
text-2xl
font-bold
mb-3
">
{plan.name}
</h2>

<p className="
text-cyan-400
text-3xl
font-bold
mb-4
">
{plan.price}
</p>

<p className="mb-6">

Downloads:
{plan.downloads}

</p>

<button
onClick={()=>
upgradePlan(plan.name)
}
className="
w-full
bg-cyan-500
py-2
rounded-lg
"
>

Upgrade

</button>

</div>

))}

</div>

</div>

)

}