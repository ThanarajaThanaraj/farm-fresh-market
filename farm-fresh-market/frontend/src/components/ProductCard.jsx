import { Link } from "react-router-dom";
import { ShoppingCart, PackageX } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const {
    id,
    product_name,
    description,
    product_image,
    price,
    unit,
    stock,
  } = product;

  const outOfStock = stock <= 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-organic bg-white shadow-card transition hover:shadow-card-hover">
      <Link to={`/product/${id}`} className="block aspect-square w-full overflow-hidden bg-forest-50">
        <img
          src={product_image}
          alt={product_name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Link to={`/product/${id}`}>
          <h3 className="font-display text-base font-semibold text-forest-900 line-clamp-2">
            {product_name}
          </h3>
        </Link>
        {description && (
          <p className="text-xs text-bark/60 line-clamp-2">{description}</p>
        )}

        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-display text-lg font-semibold text-forest-800">
            ₹{Number(price).toFixed(2)}
          </span>
          <span className="text-xs text-bark/50">/ {unit}</span>
        </div>

        <p
          className={`text-xs font-medium ${
            outOfStock ? "text-red-600" : "text-forest-600/80"
          }`}
        >
          {outOfStock ? "Out of stock" : `${stock} ${unit} in stock`}
        </p>

        <div className="mt-2 flex gap-2">
          <button
            onClick={() => addToCart(product)}
            disabled={outOfStock}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest-800 px-3 py-2 text-xs font-semibold text-cream transition hover:bg-forest-700 disabled:cursor-not-allowed disabled:bg-forest-200 disabled:text-forest-500"
          >
            {outOfStock ? <PackageX size={14} /> : <ShoppingCart size={14} />}
            {outOfStock ? "Unavailable" : "Add to Cart"}
          </button>
          <Link
            to={`/product/${id}`}
            className="flex items-center justify-center rounded-full border border-forest-200 px-3 py-2 text-xs font-semibold text-forest-800 transition hover:bg-forest-50"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
