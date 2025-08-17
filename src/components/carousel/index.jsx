"use client";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "../reusables/ProductCard";

const CarouselField = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet1: {
      breakpoint: { max: 1024, min: 900 },
      items: 2.7,
    },
    tablet: {
      breakpoint: { max: 900, min: 700 },
      items: 2.3,
    },
    semiTablet2: {
      breakpoint: { max: 700, min: 590 },
      items: 2.1,
    },
     semiTablet1: {
      breakpoint: { max: 590, min: 558 },
      items: 1.8,
    },
     semiTablet: {
      breakpoint: { max: 558, min: 464 },
      items: 1.6,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1.2,
    },
  };

  const ourProducts = [
    {
      id: 1,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg",
    },
    {
      id: 2,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg",
    },
    {
      id: 3,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg",
    },
    {
      id: 4,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg",
    },
    {
      id: 5,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg",
    },
    {
      id: 6,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg",
    },
    {
      id: 7,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg",
    },
    {
      id: 8,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg",
    },
    {
      id: 9,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg",
    },
    {
      id: 10,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg",
    },
    {
      id: 11,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg",
    },
    {
      id: 12,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg",
    },
  ];

  return (
    <div className="  lg:hidden pl-6 md:pl-9 pt-8">
      <Carousel
        responsive={responsive}
        className="pb-[60px] w-full  "
        arrows={false}
        showDots={true}
        swipeable={true}
        draggable={true}
        partialVisible={true} // ✅ Correct spelling
        partialVisibilityGutter={70}
      >
        {ourProducts.map((item) => (
          <ProductCard key={item.id} product={item} utilityClassName="!w-[260px] md:!w-[295px] !h-auto" />
        ))}
      </Carousel>
    </div>
  );
};

export default CarouselField;
