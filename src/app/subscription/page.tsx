"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "₹0",
    color: "border-gray-500",
    button: "Current Plan",
    features: [
      "1 Download / Day",
      "Watch Videos",
      "Watch Party",
      "Real-time Chat"
    ]
  },
  {
    name: "Bronze",
    price: "₹99 / month",
    color: "border-amber-500",
    button: "Upgrade",
    features: [
      "5 Downloads / Day",
      "Priority Download",
      "Watch Party",
      "Real-time Chat"
    ]
  },
  {
    name: "Silver",
    price: "₹199 / month",
    color: "border-slate-300",
    button: "Upgrade",
    features: [
      "15 Downloads / Day",
      "Priority Download",
      "Premium Badge",
      "Early Features"
    ]
  },
  {
    name: "Gold",
    price: "₹399 / month",
    color: "border-yellow-400",
    button: "Upgrade",
    features: [
      "Unlimited Downloads",
      "Premium Badge",
      "Early Access",
      "Best Streaming Experience"
    ]
  }
];

export default function SubscriptionPage() {
  const { data: session } = useSession();
  const upgradePlan = async (plan: string) => {

    const res = await fetch("/api/upgrade", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify({
            email: session?.user?.email,
            plan,
        }),
    });

    const data = await res.json();

    alert(data.message);

};
  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-3">
        VibeStream Premium
      </h1>

      <p className="text-center text-gray-400 mb-12">
        Choose the plan that fits you best.
      </p>

      <div className="grid md:grid-cols-4 gap-8">

        {plans.map((plan) => (

          <div
            key={plan.name}
            className={`bg-zinc-900 rounded-3xl p-8 border-2 ${plan.color} hover:scale-105 transition duration-300 shadow-xl`}
          >

            <h2 className="text-3xl font-bold mb-3">
              {plan.name}
            </h2>

            <p className="text-2xl text-cyan-400 mb-6">
              {plan.price}
            </p>

            <ul className="space-y-3 mb-8">

              {plan.features.map((feature) => (

                <li key={feature}>
                  ✅ {feature}
                </li>

              ))}

            </ul>

            <button
    onClick={() => upgradePlan(plan.name)}
    className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-semibold transition"
>
    {plan.button}
</button>

          </div>

        ))}

      </div>

      <div className="text-center mt-12">

        <Link
          href="/dashboard"
          className="text-cyan-400 hover:underline"
        >
          ← Back to Dashboard
        </Link>

      </div>

    </div>
  );
}