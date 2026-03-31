import React from "react";

const Counter = () => {
  return (
    <section className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] py-12">
      <div className="max-w-300 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between text-center text-white">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold">50K+</h2>
            <p className="mt-2 text-lg text-white/80">Active Users</p>
          </div>
          <div className="hidden md:block w-1px h-16 bg-white/30"></div>
          <div className="flex-1 mt-6 md:mt-0">
            <h2 className="text-4xl md:text-5xl font-bold">200+</h2>
            <p className="mt-2 text-lg text-white/80">Premium Tools</p>
          </div>
          <div className="hidden md:block w-1px h-16 bg-white/30"></div>
          <div className="flex-1 mt-6 md:mt-0">
            <h2 className="text-4xl md:text-5xl font-bold">4.9</h2>
            <p className="mt-2 text-lg text-white/80">Rating</p>
          </div>

        </div>
      </div>
    </section>
  );
};
export default Counter;