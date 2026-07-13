import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  const { id, category_name, category_image, product_count } = category;

  return (
    <Link
      to={`/category/${id}`}
      className="group flex flex-col overflow-hidden rounded-organic bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={category_image}
          alt={category_name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-0.5 px-4 py-3">
        <h3 className="font-display text-base font-semibold text-forest-900">
          {category_name}
        </h3>
        <p className="text-xs font-medium text-forest-600/80">
          {product_count} {product_count === 1 ? "product" : "products"}
        </p>
      </div>
    </Link>
  );
}
