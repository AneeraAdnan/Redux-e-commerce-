import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { Link } from "react-router-dom";

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") return <p className="text-blue-500">Loading...</p>;
  if (status === "failed") return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-10 px-4">
      {items.map((product) => (
        <Link
          to={`/products/${product.id}`}
          key={product.id}
          className="bg-white border rounded-xl shadow hover:shadow-lg p-5 flex flex-col items-center transition"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-32 h-32 object-contain mb-4"
          />
          <h4 className="font-semibold text-lg text-gray-800 text-center mb-2">
            {product.title}
          </h4>
          <p className="text-gray-600 font-medium">${product.price}</p>
        </Link>
      ))}
    </div>
  );
}
