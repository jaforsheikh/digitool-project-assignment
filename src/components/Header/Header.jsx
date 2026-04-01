import React from "react";
import { IoPlayOutline } from "react-icons/io5";
import banner from "../../assets/banner.png";

const Header = () => {
  return (
    <section className="bg-[#f8f8f8]">
      <div className="max-w-300 mx-auto px-4 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-140">
            <h1 className="text-5xl font-bold">
              Supercharge Your Digital Workflow
            </h1>
            <p className="mt-4 text-gray-500">
              Access premium AI tools and productivity software.
            </p>
            <div className="mt-6 flex gap-4">
              <button className="btn bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white rounded-full">
                Explore Products
              </button>
              <button className="btn btn-outline rounded-full">
                <IoPlayOutline />
                Watch Demo
              </button>
            </div>
          </div>
          <div className="w-full max-w-130">
            <img
              src={banner}
              alt=""
              className="w-full h-160 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};


export default Header;
