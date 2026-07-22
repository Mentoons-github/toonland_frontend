import { useEffect } from "react";
import BackButton from "../components/BackButton";
import ProductCard from "../components/Products/ProductCard";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { fetchProductsThunk } from "../features/redux/products/productThunk";

const Products = () => {
  const dispatch = useAppDispatch();
  const { loading, products } = useAppSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProductsThunk());
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4 bg-linear-to-bl from-[#53A8D5] via-[#7EC2D9] to-[#9DD9E1]">
        <span className="text-7xl animate-bounce">🎠</span>
        <p
          className="text-3xl font-black text-[#9B59B6]"
          style={{ fontFamily: "'Baloo 2', cursive" }}
        >
          Loading Products…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-bl from-[#53A8D5] via-[#7EC2D9] to-[#9DD9E1] p-6 md:p-10">
      <BackButton />
      <div className="pb-8 text-center">
        <h1
          className="text-4xl md:text-6xl font-black text-[#FFD93D] drop-shadow-[4px_4px_0_#6B1E3A]"
          style={{ fontFamily: "'Baloo 2', cursive" }}
        >
          Toonland Products
        </h1>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-8 h-fit">
          <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-[#FFD93D] text-center">
            <div className="text-6xl mb-4">🛍️</div>

            <h2 className="text-2xl font-black text-[#6B1E3A]">
              Discover More!
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Explore the complete collection of
              <span className="font-bold text-[#FF6B6B]">
                {" "}
                Toonland books, activity kits, games,
              </span>{" "}
              and much more on the Mentoons Store.
            </p>

            <div className="mt-6 rounded-2xl bg-[#FFF7D6] p-4 border-2 border-dashed border-[#FFD93D]">
              <p className="font-semibold text-[#6B1E3A]">
                🎁 New products are added regularly!
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Visit Mentoons to discover our latest releases.
              </p>
            </div>

            <a
              href="https://mentoons.com/products"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center w-full rounded-full bg-[#FFD93D] px-6 py-3 font-black text-[#421E26] hover:scale-105 transition"
            >
              Visit Mentoons →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
