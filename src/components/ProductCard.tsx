import { Link } from "react-router-dom";
import { Product } from "../types/product";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="card text-sm rounded-[10px] p-[15px] border border-[#ddd] flex flex-col justify-between">
      <img
      className="min-w-[220px] min-h-[220px] object-cover "
        src={product.images?.[0]}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <Link className="text-white w-fit py-1 px-2 text-[12px] rounded-[4px] bg-[#000]" to={`/product/${product.id}`}>
        View Details
         </Link>
    </div>
  );
};

export default ProductCard; 