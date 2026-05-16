import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    totalItems,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100 py-4 px-2">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="sm:mb-4 mb-2 bg-white sm:px-4 sm:py-2 py-1 px-2 rounded-[4px] sm:text-sm text-[12px] shadow hover:bg-gray-50 transition"
        >
          ← Back
        </button>

        <h2 className="text-lg font-bold sm:mb-4 mb-2">Shopping Cart</h2>

        {cart?.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart?.map((item) => (
                <div
                  key={item?.id}
                  className="bg-white rounded-[4px] shadow-md sm:p-4 p-2 flex flex-row sm:gap-4 gap-2 items-center"
                >
                  <img
                    src={item?.image}
                    alt={item?.title}
                    className="w-28 h-28 object-cover rounded-[4px]"
                  />

                  <div className="flex-1 w-full">
                    <h3 className="sm:text-lg text-sm font-semibold line-clamp-2">
                      {item?.title}
                    </h3>

                    <p className="text-gray-500 mt-2 sm:text-base text-[12px]">
                      Quantity: {item?.quantity}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                        className="w-8 h-8 border rounded flex items-center justify-center text-lg"
                      >
                        -
                      </button>

                      <p className="text-gray-700 font-medium">
                        {item.quantity}
                      </p>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                        className="w-8 h-8 border rounded flex items-center justify-center text-lg"
                      >
                        +
                      </button>
                    </div>

                    <p className="sm:text-xl text-[12px] font-bold mt-2 text-black">
                      ${item?.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item?.id)}
                    className="bg-red-500 hover:bg-red-600 text-white sm:px-3 sm:py-2 px-2 py-1 rounded-[4px] transition text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-[4px] shadow-md sm:p-6 p-2 h-fit sticky sm:top-5 top-2">
              <h3 className="md:text-2xl sm:text-xl text-lg font-semibold sm:mb-4 mb-2">
                Order Summary
              </h3>

              <div className="flex justify-between sm:text-base text-sm sm:mb-4 mb-2 text-gray-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between sm:mb-4 mb-2 text-lg font-bold">
                <span>Total Price</span>
                <span>${totalPrice}</span>
              </div>

              <button className="w-full bg-black hover:bg-gray-800 text-white sm:py-3 py-2 rounded-[4px] transition font-medium">
                Proceed to Checkout
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[4px] shadow-md p-10 text-center">
            <h3 className="text-2xl font-semibold mb-3">
              Your cart is empty
            </h3>

            <p className="text-gray-500 mb-6">
              Looks like you haven’t added anything yet.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-black text-white px-3 py-2 rounded-[4px] hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;