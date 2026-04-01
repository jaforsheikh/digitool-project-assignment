import React from "react";

const Cart = ({ cart, removeFromCart, clearCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <section className="bg-[#f8f8f8] py-16">
      <div className="max-w-225 mx-auto px-4">
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#111827] mb-6">Your Cart</h2>
          {cart.length === 0 ? (
            <p className="text-[#6b7280] text-lg">Your cart is empty.</p>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl bg-[#f9fafb] p-4"
                  >
                    <div>
                      <h3 className="font-semibold text-[#111827]">
                        {item.name}
                      </h3>
                      <p className="text-[#6b7280]">${item.price}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-t pt-4">
                <h3 className="text-lg font-semibold text-[#111827]">Total</h3>
                <p className="text-lg font-bold text-[#111827]">${total}</p>
              </div>
              <button
                onClick={clearCart}
                className="btn mt-6 w-full rounded-full border-none bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white shadow-none hover:from-[#4f39f6] hover:to-[#9514fa]"
              >
                Proceed To Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;