"use client";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (plan: string) => void;
}

const plans = [
  {
    name: "Bronze",
    price: "₹99/month",
    color: "bg-amber-700",
    features: ["3 Downloads/day", "Watch Party"]
  },
  {
    name: "Silver",
    price: "₹199/month",
    color: "bg-gray-500",
    features: ["10 Downloads/day", "Priority Streaming"]
  },
  {
    name: "Gold",
    price: "₹399/month",
    color: "bg-yellow-500",
    features: ["Unlimited Downloads", "All Premium Features"]
  }
];

export default function SubscriptionModal({
  open,
  onClose,
  onSelect
}: Props) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

      <div className="bg-gray-900 p-8 rounded-xl w-[900px] max-w-[95%]">

        <h1 className="text-3xl font-bold text-center mb-8">
          Upgrade to Premium
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {plans.map(plan => (

            <div
              key={plan.name}
              className="bg-black rounded-xl p-6 border border-gray-700"
            >

              <div className={`${plan.color} rounded-lg p-2 text-center font-bold`}>
                {plan.name}
              </div>

              <h2 className="text-2xl font-bold mt-4">
                {plan.price}
              </h2>

              <ul className="mt-4 space-y-2">

                {plan.features.map(feature => (

                  <li key={feature}>
                    ✅ {feature}
                  </li>

                ))}

              </ul>

              <button
                onClick={() => onSelect(plan.name)}
                className="w-full mt-6 bg-cyan-500 py-2 rounded-lg hover:bg-cyan-600"
              >
                Buy Now
              </button>

            </div>

          ))}

        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full bg-red-600 py-3 rounded-lg"
        >
          Close
        </button>

      </div>

    </div>
  );
}