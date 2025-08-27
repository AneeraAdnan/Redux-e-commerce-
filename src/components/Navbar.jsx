// import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   const cart = useSelector((state) => state.cart);

//   return (
//     <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white shadow-md">
//       <Link to="/" className="text-2xl font-bold tracking-wide hover:text-blue-400 transition">
//         My Store
//       </Link>
//       <Link to="/cart" className="relative text-2xl hover:text-yellow-400 transition">
//         🛒
//         {cart.length > 0 && (
//           <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
//             {cart.length}
//           </span>
//         )}
//       </Link>
//     </nav>
//   );
// }
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Navbar() {
  const cart = useSelector((state) => state.cart);

  // Calculate total items in cart (sum of quantities)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white shadow-md">
      <Link to="/" className="text-2xl font-bold tracking-wide hover:text-blue-400 transition">
        My Store
      </Link>
      <Link to="/cart" className="relative text-2xl hover:text-yellow-400 transition">
        🛒
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {totalItems}
          </span>
        )}
      </Link>
    </nav>
  );
}
