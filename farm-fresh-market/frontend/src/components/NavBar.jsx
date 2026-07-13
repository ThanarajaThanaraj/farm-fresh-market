import { Link } from "react-router-dom";

export default function NavBar({ categories = [] }) {
  return (
    <nav className="w-full border-b border-forest-100 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80 sticky top-0 z-30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 overflow-x-auto py-3 text-sm font-medium text-forest-800 [scrollbar-width:none] [-ms-overflow-style:none]">
          <style>{`nav div::-webkit-scrollbar{display:none}`}</style>
          <Link to="/" className="shrink-0 hover:text-forest-500">
            Home
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="shrink-0 whitespace-nowrap hover:text-forest-500"
            >
              {cat.category_name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
