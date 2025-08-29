import React, { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { Link } from "react-router-dom"; 

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;


  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);


  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return items.slice(start, start + itemsPerPage);
  }, [items, currentPage]);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Failed to load products</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Products</h2>

      <div className="grid grid-cols-3 gap-4">
        {paginatedItems.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="border p-2 rounded shadow hover:shadow-lg transition block"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-32 h-32 object-contain mx-auto"
              loading="lazy"
            />
            <h3 className="text-sm font-semibold mt-2 text-center">
              {product.title}
            </h3>
            <p className="text-gray-600 text-center">${product.price}</p>
          </Link>
        ))}
      </div>

  
      {items.length > 0 && (
        <div className="flex justify-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}