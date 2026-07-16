import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchParentCategories } from '../utils/apiHelpers';
import type { Category } from '../utils/apiHelpers';
import { getImageUrl } from '../utils/imageHelper';

export default function CategoriesCarousel() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchParentCategories()
      .then((list) => {
        if (!cancelled) setCategories(list);
      })
      .catch(() => {
        if (!cancelled) setCategories([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex overflow-x-auto scrollbar-hide gap-4 py-4 -mx-4 px-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex-shrink-0 w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
        ))}
      </div>
    );
  }

  const scrollByAmount = 200;

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: -scrollByAmount, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: scrollByAmount, behavior: 'smooth' });
  };

  return (
    <div className="relative -mx-4 px-4">
      <button
        type="button"
        onClick={scrollLeft}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-white shadow border border-gray-200 hover:bg-gray-100"
        aria-label="Scroll categories left"
      >
        <ChevronLeft className="w-4 h-4 text-gray-700" />
      </button>
      <button
        type="button"
        onClick={scrollRight}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-white shadow border border-gray-200 hover:bg-gray-100"
        aria-label="Scroll categories right"
      >
        <ChevronRight className="w-4 h-4 text-gray-700" />
      </button>
      <div
        ref={scrollRef}
        className="flex overflow-x-auto overflow-y-hidden scrollbar-hide gap-4 py-4 scroll-smooth"
      >
        <Link
          to="/shop"
          className="flex-shrink-0 w-24 flex flex-col items-center gap-2"
        >
          <div className="w-20 h-20 rounded-full bg-[#ff9100] shadow flex items-center justify-center overflow-hidden border border-orange-200">
            <span className="text-white font-semibold text-xs text-center px-2">
              All Categories
            </span>
          </div>
          <span className="text-xs font-medium text-[#ff9100] text-center">
            All Categories
          </span>
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.id}`}
            className="flex-shrink-0 w-24 flex flex-col items-center gap-2"
            title={cat.slug ? `${cat.name} (${cat.slug})` : cat.name}
          >
            <div className="w-20 h-20 rounded-full bg-white shadow flex items-center justify-center overflow-hidden border border-gray-100 flex-shrink-0">
              <img
                src={getImageUrl(cat.image)}
                alt={cat.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span className="text-xs font-medium text-[var(--foreground)] text-center">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
