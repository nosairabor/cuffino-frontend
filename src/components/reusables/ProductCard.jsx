"use client";
import Image from "next/image";
import Link from "next/link";
import useCart from "@/core/zustand/cart.store";
import { toast } from "sonner";

const ProductCard = ({ product, utilityClassName }) => {
  const { productId, id, name, price, images = [], imageUrl } = product || {};

  const imageUrlLink = images[0]?.imageUrl || imageUrl || "/placeholder.png";
  const prdId = productId || id;

  console.log("image is", imageUrlLink);

  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigation to product detail
    addToCart(product, 1);
    toast.success(`${name} added to cart!`);
  };

  return (
    <div className={`group `} key={prdId}>
      <div className="relative overflow-hidden duration-500">
        <Link href={`/products/${prdId}`}>
          <Image
            height={0}
            width={0}
            src={`${imageUrlLink}`}
            className={`${utilityClassName} w-full h-full duration-500 group-hover:rounded-lg`}
            alt=""
          />
        </Link>
        <div className="absolute -bottom-20 group-hover:bottom-3 start-3 end-3 duration-500">
          <button
            onClick={handleAddToCart}
            className={`py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center linearGradientBackground text-primary w-full rounded-md hover:bg-opacity-90 ${
              utilityClassName && "!w-[240px] md:!w-[270px] !h-auto"
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="flex flex-col pt-3">
        <p className="text-lg font-semibold">{name}</p>
        <p className="text-sm font-medium">${price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
