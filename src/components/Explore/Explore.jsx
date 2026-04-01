import React from "react";

const Explore = () => {
  return (
    <section className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white">
      <div className="max-w-300 mx-auto px-4 py-20 md:py-28 text-center">

        <h2 className="text-3xl md:text-5xl font-extrabold">
          Ready To Transform Your Workflow?
        </h2>
        <p className="mt-6 text-lg md:text-xl text-white/80 max-w-175 mx-auto leading-8">
          Join thousands of professionals who are already using Digitools to
          work smarter. Start your free trial today.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button className="btn rounded-full px-8 bg-white text-[#4f39f6] border-none hover:bg-white">
            Explore Products
          </button>
          <button className="btn btn-outline rounded-full px-8 border-white text-white hover:bg-white hover:text-[#4f39f6]">
            View Pricing
          </button>
        </div>
        <p className="mt-8 text-white/70 text-sm md:text-base">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
};

export default Explore;