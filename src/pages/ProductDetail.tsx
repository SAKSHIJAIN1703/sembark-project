import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { Product } from "../types/product";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] =
        useState<Product | null>(null);

    const {cart, addToCart } = useCart();

    useEffect(() => {
        fetchProduct();
    }, []);

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            setProduct(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!product) {
        return <h2>Loading...</h2>;
    }

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images?.[0],
            quantity: 1,
        });
        navigate("/cart")
    };
    


const isProductInCart = cart.some(
  (item) => item?.id === product?.id
);
    return (
    //    <div className=" bg-gray-100 py-2 px-4">
  <div className=" mx-auto bg-white rounded-[6px]   grid sm:grid-cols-2 md:gap-10 gap-6 sm:p-6 p-4 md:p-10">
    
     <button
        onClick={() => navigate(-1)}
        className="w-fit sm:hidden block  border border-gray-300 px-3 py-1 rounded-[4px] hover:bg-gray-100 transition"
      >
        ← Back
      </button>
    <div className="bg-gray-100 rounded-[6px] flex items-center justify-center p-3">
      <img
        className="w-full max-w-[400px] h-[400px] object-cover"
        src={product.images?.[0]}
        alt={product.title}
      />
    </div>

    {/* Right Side Content */}
    <div className="flex flex-col justify-center">
      
      <button
        onClick={() => navigate(-1)}
        className="w-fit sm:block hidden md:mb-4 mb-2 border border-gray-300 px-3 py-1 rounded-[4px] hover:bg-gray-100 transition"
      >
        ← Back
      </button>

      <h2 className="text-lg font-bold text-gray-800 md:mb-4 mb-2">
        {product?.title}
      </h2>

      <p className="text-gray-600 leading-7 md:mb-4 mb-2 text-sm">
        {product?.description}
      </p>

      <div className="md:mb-4 mb-2">
        <span className="text-base font-bold text-black">
         Price : ${product?.price}
        </span>
      
      </div>

      <button
  onClick={() =>
    isProductInCart ? navigate("/cart") : handleAddToCart()
  }
  className={`${isProductInCart?" text-black":"bg-black  text-white"} border border-[#000] w-fit py-2 px-4 rounded-[4px] text-sm font-semibold hover:bg-gray-800 transition`}
>
  {isProductInCart ? "Go To Cart" : "Add To Cart"}
</button>
    </div>
  </div>
// </div>
    );
};

export default ProductDetail;