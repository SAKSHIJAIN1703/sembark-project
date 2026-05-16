import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <div className="navbar flex justify-between items-center px-3 py-2 bg-[#000]">
      <Link to="/">
        <h2 className="text-white text-lg font-semibold">Sembark Store</h2>
      </Link>

      <Link to="/cart" className="text-white text-sm font-medium">
        Cart ({totalItems})
      </Link>
    </div>
  );
};

export default Navbar;