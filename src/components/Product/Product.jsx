import React, { useEffect, useState } from "react";
import { IoCheckmark } from "react-icons/io5";
const tagStyles = {
  "best-seller": "bg-[#f7e7b5] text-[#c47a00]",
  popular: "bg-[#e9e4ff] text-[#6d28d9]",
  new: "bg-[#dff7e8] text-[#16a34a]",
  trending: "bg-[#ffe4e6] text-[#e11d48]",
  productive: "bg-[#e0f2fe] text-[#0369a1]",
  research: "bg-[#ede9fe] text-[#5b21b6]",
  creative: "bg-[#fae8ff] text-[#a21caf]",
};
const iconMap = {
  chatgpt: "🤖",
  gemini: "✨",
  grok: "⚡",
  leonardo: "🎨",
  midjourney: "🖼️",
  claude: "🧠",
  notion: "📝",
  perplexity: "🔎",
  canva: "📷",
};
const Product = ({ addToCart, activeTab, setActiveTab, cart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/cart.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Failed to load products:", error));
  }, []);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
  };
  const isAdded = (id) => {
    return cart.some((item) => item.id === id);
  };
  return (
    <section className="bg-[#f8f8f8] py-20 md:py-28">
      <div className="max-w-300 mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#111827]">
            Premium Digital Tools
          </h2>
          <p className="mt-4 max-w-155 mx-auto text-[#6b7280] text-lg leading-8">
            Choose from our curated collection of premium digital products
            designed to boost your productivity and creativity.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              onClick={() => setActiveTab("products")}
              className={`btn rounded-full px-6 ${
                activeTab === "products"
                  ? "bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white border-none"
                  : "btn-outline"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab("cart")}
              className={`btn rounded-full px-6 ${
                activeTab === "cart"
                  ? "bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white border-none"
                  : "btn-outline"
              }`}
            >
              Cart
            </button>
          </div>
        </div>
        {activeTab === "products" && (
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="rounded-3xl border border-[#e5e7eb] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#ececec] bg-[#fafafa] text-2xl">
                    {iconMap[product.icon] || "🛠️"}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      tagStyles[product.tagType] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {product.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-3xl font-bold text-[#111827]">
                  {product.name}
                </h3>
                <p className="mt-4 min-h-20 text-lg leading-7 text-[#6b7280]">
                  {product.description}
                </p>
                <div className="mt-6 flex items-end">
                  <span className="text-4xl font-extrabold text-[#111827]">
                    ${product.price}
                  </span>
                  <span className="ml-1 mb-1 text-xl text-[#6b7280]">
                    /{product.period}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-lg text-[#6b7280]"
                    >
                      <IoCheckmark className="text-2xl text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={(e) => handleAddToCart(e, product)}
                  disabled={isAdded(product.id)}
                  className={`btn mt-8 w-full rounded-full border-none shadow-none ${
                    isAdded(product.id)
                      ? "bg-green-500 text-white hover:bg-green-500"
                      : "bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white hover:from-[#4f39f6] hover:to-[#9514fa]"
                  }`}
                >
                  {isAdded(product.id) ? "Added to Cart" : "Buy Now"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Product;