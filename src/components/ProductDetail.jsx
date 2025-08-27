import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === parseInt(id))
  );
  const dispatch = useDispatch();

  if (!product) return <p className="text-gray-600">Product not found</p>;

  return (
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 py-10 px-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-80 h-80 object-contain rounded-lg border bg-white p-4 shadow-md"
      />
      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">{product.title}</h2>
        <p className="text-2xl font-semibold text-green-600 mb-3">
          ${product.price}
        </p>
        <p className="text-gray-700 mb-6">{product.description}</p>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-fit"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
