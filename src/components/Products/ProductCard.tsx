import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Products } from "../../Types/products.types";

const ProductCard = ({ product }: { product: Products }) => {
  const [current, setCurrent] = useState(0);

  const next = () =>
    setCurrent((prev) => (prev + 1) % product.thumbnails.length);

  const prev = () =>
    setCurrent(
      (prev) =>
        (prev - 1 + product.thumbnails.length) % product.thumbnails.length,
    );

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="relative">
        <img
          src={product.thumbnails[current]}
          className="w-full h-80 object-cover"
        />

        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-3">
        {product.thumbnails.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full ${
              current === i ? "bg-yellow-400" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold">{product.title}</h2>

        <div className="flex gap-4 mt-3 font-bold">
          <p>● Total pages: {product.pages}</p>
          <p>● Page size: {product.size}</p>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="text-3xl font-extrabold text-orange-500">
            ₹{product.offerPrice}
          </span>

          <span className="text-lg text-gray-400 line-through">
            ₹{product.price}
          </span>

          <span className="rounded-full bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
            {Math.round(
              ((product.price - product.offerPrice) / product.price) * 100,
            )}
            % OFF
          </span>
        </div>

        <a
          href={`https://mentoons.com/products/${product._id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-5 w-full rounded-full bg-yellow-400 hover:bg-yellow-500 cursor-pointer py-3 font-bold">
            Available Mentoons
          </button>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
