import Link from "next/link";
import { client } from "../lib/client";
import Img from "next/image";
import { useNextSanityImage } from "next-sanity-image";
import { ProductsTypes } from "./page";
import { memo, useContext, useEffect, useState } from "react";
import { UC } from "./context";

interface ProductsProps {
  products: ProductsTypes;
  gap?: string;
}

const Products = ({ products, gap }: ProductsProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { onAdd, cartItems } = useContext(UC);

  const [update, setUpdate] = useState(false); // force re-render for favorites
  const imageProps = useNextSanityImage(client, products.image[0]);

  // Format prices to Japanese Yen
  const formatYen = (amount: number) =>
    new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
      minimumFractionDigits: 0,
    }).format(amount);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  /**
   * Check if a product is in favorites
   */
  const isFavorite = () => {
    if (!localStorage.trxfav) return false;
    return JSON.parse(localStorage.trxfav).some(
      (item: ProductsTypes) => item._id === products._id
    );
  };

  /**
   * Toggle favorite product in localStorage
   */
  const toggleFavorite = (product: ProductsTypes) => {
    const existingFavs = localStorage.trxfav
      ? JSON.parse(localStorage.trxfav)
      : [];

    const updatedFavs = isFavorite()
      ? existingFavs.filter((item: ProductsTypes) => item._id !== product._id)
      : [...existingFavs, product];

    localStorage.setItem("trxfav", JSON.stringify(updatedFavs));
    setUpdate((prev) => !prev); // trigger re-render
  };

  /**
   * Check if item is in cart
   */
  const inCart = cartItems.some((item: any) => item._id === products._id);

  return (
    <div
      className={`${gap} grid justify-center hover:scale-105 transition my-5`}
    >
      <div
        className="relative cursor-pointer shadow-sm shadow-lightDim overflow-hidden
            rounded-md h-32 w-32 sm:h-40 sm:w-40 lg:h-56 lg:w-56"
      >
        {/* === PRODUCT IMAGE === */}
        <Link href={`/product/${products.slug.current}`}>
          <Img className="object-cover" alt={products.name} {...imageProps} />
        </Link>
        <div className="absolute h-2/4 w-full bg-lightDim1 bottom-0 z-[-2]" />
      </div>

      {/* === NAME & PRICE === */}
      <section className="mx-1 sm:mx-2 flex mt-2 items-center justify-between">
        <nav className="text-sm font-normal sm:font-medium">
          <p>{products.name}</p>
          <div className="flex gap-3 items-center">
            {products.oldPrice > products.price && (
              <span className="text-sm text-lightGray line-through">
                {formatYen(products.oldPrice)}
              </span>
            )}
            <b className="text-zinc-900">{formatYen(products.price)}</b>
          </div>
        </nav>

        {/* === FAVORITE & CART ICONS === */}
        <div className="flex justify-between gap-5 items-center">
          {/* === FAVORITE ICON === */}
          {isLoaded && (
            <svg
              onClick={() => toggleFavorite(products)}
              className={`h-6 cursor-pointer transition-colors duration-300
                ${isFavorite() ? "fill-love stroke-love" : "stroke-lightGray"}
                hover:stroke-love sm:hover:fill-love`}
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={1.5}
            >
              <title>{isFavorite() ? "Remove from Favorite" : "Add to Favorite"}</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5
                  4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 
                  4.5 0 00-6.364 0z"
              />
            </svg>
          )}

          {/* === CART ICON === */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            onClick={() => onAdd(products, 1)}
            className={`w-6 h-6 cursor-pointer hidden sm:block transition-colors
              ${inCart ? "text-dim stroke-[2]" : "text-lightGray stroke-[1.5]"}
              hover:stroke-dim`}
          >
            <title>{inCart ? "In Cart" : "Add to Cart"}</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </div>
      </section>
    </div>
  );
};

export default memo(Products);
