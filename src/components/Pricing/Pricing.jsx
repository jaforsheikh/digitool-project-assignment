import React from "react";
import { IoCheckmark } from "react-icons/io5";

const Pricing = () => {
  const starterFeatures = [
    "Access to 10 free tools",
    "Basic templates",
    "Community support",
    "1 project per month",
  ];

  const proFeatures = [
    "Access to all premium tools",
    "Unlimited templates",
    "Priority support",
    "Unlimited projects",
    "Cloud sync",
    "Advanced analytics",
  ];

  const enterpriseFeatures = [
    "Everything in Pro",
    "Team collaboration",
    "Custom integrations",
    "Dedicated support",
    "SLA guarantee",
    "Custom branding",
  ];

  return (
    <section className="bg-[#f8f8f8] py-20 md:py-28">
      <div className="max-w-300 mx-auto px-4">
        <div className="text-center">
          <div className="mx-auto h-3px w-10 rounded-full bg-[#3b82f6]"></div>
          <h2 className="mt-10 text-4xl md:text-6xl font-extrabold text-[#111827]">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-5 text-lg text-[#6b7280]">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>
        <div className="mt-16 flex flex-col gap-8 lg:flex-row lg:items-stretch">
          <div className="flex-1 rounded-3xl border border-[#e5e7eb] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#8b5cf6]">
            <h3 className="text-2xl font-bold text-[#111827]">Starter</h3>
            <p className="mt-2 text-lg text-[#6b7280]">
              Perfect for getting started
            </p>
            <div className="mt-8 flex items-end">
              <span className="text-6xl font-extrabold text-[#111827]">
                $0
              </span>
              <span className="ml-2 mb-2 text-2xl text-[#6b7280]">
                /Month
              </span>
            </div>
            <ul className="mt-10 space-y-4">
              {starterFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-lg text-[#6b7280]"
                >
                  <IoCheckmark className="text-2xl text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="btn mt-14 w-full rounded-full border-none bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white shadow-none transition-all duration-300 hover:scale-105 hover:from-[#4f39f6] hover:to-[#9514fa]">
              Get Started Free
            </button>
          </div>
          <div className="relative flex-1 rounded-3xl bg-linear-to-r from-[#4f39f6] to-[#9514fa] p-8 text-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#f4d27c] px-5 py-2 text-sm font-medium text-[#9a5b00]">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold">Pro</h3>
            <p className="mt-2 text-lg text-white/80">Best for professionals</p>
            <div className="mt-8 flex items-end">
              <span className="text-6xl font-extrabold">$29</span>
              <span className="ml-2 mb-2 text-2xl text-white/80">/Month</span>
            </div>
            <ul className="mt-10 space-y-4">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-lg">
                  <IoCheckmark className="text-2xl text-white" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="btn mt-14 w-full rounded-full border-none bg-white text-[#6d28d9] shadow-none transition-all duration-300 hover:scale-105 hover:bg-white">
              Start Pro Trial
            </button>
          </div>
          <div className="flex-1 rounded-3xl border border-[#e5e7eb] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#8b5cf6]">
            <h3 className="text-2xl font-bold text-[#111827]">Enterprise</h3>
            <p className="mt-2 text-lg text-[#6b7280]">
              For teams and businesses
            </p>
            <div className="mt-8 flex items-end">
              <span className="text-6xl font-extrabold text-[#111827]">
                $99
              </span>
              <span className="ml-2 mb-2 text-2xl text-[#6b7280]">
                /Month
              </span>
            </div>
            <ul className="mt-10 space-y-4">
              {enterpriseFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-lg text-[#6b7280]"
                >
                  <IoCheckmark className="text-2xl text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className="btn mt-14 w-full rounded-full border-none bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white shadow-none transition-all duration-300 hover:scale-105 hover:from-[#4f39f6] hover:to-[#9514fa]">
              Contact Sales
            </button>
          </div>
        </div>
        <div className="mx-auto mt-16 h-3px w-10 rounded-full bg-[#3b82f6]"></div>
      </div>
    </section>
  );
};
export default Pricing;