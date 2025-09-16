"use client";
import { useState } from "react";
import { BannerDataTypes, ProductsTypes } from "../app/page";
import FooterBanner from "../comps/FooterBanner";
import MainBanner from "./MainBanner";
import Products from "../app/Products";

interface HomeProps {
  products: ProductsTypes[];
  bannerData: BannerDataTypes[];
}

const Home = ({ products, bannerData }: HomeProps) => {
  const [sortOrder, setSortOrder] = useState<string>("");

  // Sort products when sortOrder changes
  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === "low-to-high") {
      return a.price - b.price;
    }
    if (sortOrder === "high-to-low") {
      return b.price - a.price;
    }
    return 0; // Default no sorting
  });

  return (
    <main>
      {/* === MAIN BANNER  */}
      <MainBanner banner={bannerData[0]} />

      {/* ===== Header Section ===== */}
      <section className="mb-4 flex flex-col items-center">
        <h1
          className="headTitle px-8 py-4 sm:py-2 sm:text-4xl text-2xl text-secondary
          font-sans font-extrabold sm:rounded-t-3xl"
        >
          Best Selling Headphones
        </h1>

        {/* Sort Dropdown */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="mt-4 p-2 border rounded"
        >
          <option value="">Sort by price</option>
          <option value="low-to-high">Low to High</option>
          <option value="high-to-low">High to Low</option>
        </select>
      </section>

      {/* === SHOW PRODUCTS (3 x 4 grid) === */}
      <section
        className="grid grid-cols-3 md:grid-cols-4 gap-4 lg:mx-20 overflow-hidden"
      >
        {sortedProducts.map((product: ProductsTypes) => (
          <Products
            key={product._id}
            products={{
              ...product,
              // Format price to Japanese Yen
              price: parseFloat(
                new Intl.NumberFormat("ja-JP", {
                  style: "currency",
                  currency: "JPY",
                }).format(product.price).replace(/[^\d.-]/g, "")
              ),
            }}
          />
        ))}
      </section>

      {/* === Horizontal List (Right to Left) === */}
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Related Products</h2>
        <div className="flex overflow-x-auto space-x-4 flex-row-reverse">
          {products.map((product) => (
            <Products key={product._id} products={product} />
          ))}
        </div>
      </section>

      {/* ==== FOOTER BANNER  */}
      <FooterBanner bannerData={bannerData && bannerData[1]} />
    </main>
  );
};

export default Home;
