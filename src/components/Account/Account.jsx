import React from "react";
import { LuUserRound, LuPackage, LuRocket } from "react-icons/lu";

const Account = () => {
    const steps = [
        {
            id: "01",
            title: "Create Account",
            description:
                "Sign up for free in seconds. No credit card required to get started.",
            icon: <LuUserRound className="text-5xl text-[#7c3aed]" />,
        },
        {
            id: "02",
            title: "Choose Products",
            description:
                "Browse our catalog and select the tools that fit your needs.",
            icon: <LuPackage className="text-5xl text-[#7c3aed]" />,
        },
        {
            id: "03",
            title: "Start Creating",
            description:
                "Download and start using your premium tools immediately.",
            icon: <LuRocket className="text-5xl text-[#7c3aed]" />,
        },
    ];
    return (
        <section className="bg-[#f8f8f8] py-20 md:py-28">
            <div className="max-w-300 mx-auto px-4">
                <div className="text-center">
                    <div className="mx-auto h-3px w-10 rounded-full bg-[#3b82f6]"></div>
                    <h2 className="mt-10 text-4xl md:text-6xl font-extrabold text-[#111827]">
                        Get Started In 3 Steps
                    </h2>
                    <p className="mt-5 text-lg text-[#6b7280]">
                        Start using premium digital tools in minutes, not hours.
                    </p>
                    <div className="mx-auto mt-5 h-3px w-6 rounded-full bg-[#ec4899]"></div>
                </div>
                <div className="mt-16 flex flex-col gap-8 lg:flex-row">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="relative flex-1 rounded-3xl border border-[#e5e7eb] bg-white px-8 py-12 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#8b5cf6]"
                        >
                            <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-sm font-semibold text-white">
                                {step.id}
                            </div>
                            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f1e8ff]">
                                {step.icon}
                            </div>
                            <h3 className="mt-8 text-2xl font-bold text-[#111827]">
                                {step.title}
                            </h3>
                            <p className="mx-auto mt-5 max-w-72 text-lg leading-8 text-[#6b7280]">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="mx-auto mt-16 h-3px w-10 rounded-full bg-[#3b82f6]"></div>
            </div>
        </section>
    );
};

export default Account;