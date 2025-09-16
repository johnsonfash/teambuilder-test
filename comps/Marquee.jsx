import styles from "../styles/Marquee.module.css";
import Products from "../app/Products";
import { memo } from "react";

const Marquee = ({ products }) => {
  console.log("marquee");
  return (
    <div className="mt-20">
      <h1 className="text-center text-secondary text-xl font-extrabold">
        You may also like
      </h1>

      <section className="mt-10 relative h-52 sm:h-96 w-full overflow-hidden">
        {/* Scrolling track */}
        <div className={`${styles.anim} flex`}>
          {products.concat(products).map((product, index) => (
            <Products gap="mr-5" key={`${product._id}-${index}`} products={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default memo(Marquee);
