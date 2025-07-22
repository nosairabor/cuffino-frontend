import Link from "next/link";
import Footer from "@/components/footer";
import Image from "next/image";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import { IoChevronBack } from "react-icons/io5";
import CustomSelect from "@/components/select";

const filterCategories = [
  { label: "Popular", value: "popular" },
  { label: "Most Bought", value: "most_bought" },
];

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

const Shop = () => {
   
  return (
    <div className="">
      <div className="md:px-[100px] lg:px-[100px] 2xl:px-[200px] linearGradientBackground pb-12">
        <DesktopNavbar textColor={`!text-black`} />
        <Link
          href=""
          className="text-[33px] text-primary flex gap-x-1 items-center pt-[70px]"
        >
          <IoChevronBack className="font-black" />
          <p>Shop</p>
        </Link>
      </div>

      {/* sort by */}
      <div className="pt-[70px] flex justify-between md:px-[100px] lg:px-[100px] 2xl:px-[200px] text-primary">
        <div className="text-xl font-light">Showing 1-16 of 40 products</div>
        <div className="flex items-center gap-x-2">
          <p className="text-lg font-light">Sort By:</p>
          <div className="">
            <CustomSelect
              placeholder="Featured"
              options={filterCategories}
              width="170px"
            />
          </div>
        </div>
      </div>

      {/* products */}
      <div className="pt-7 md:px-[100px] lg:px-[100px] 2xl:px-[200px]">
        <div className=" flex flex-col justify-center items-center">
          <div className="grid grid-cols-4 gap-5 pt-6">
            {ourProducts.map((item) => (
              <div className="group" key={item.id}>
                <div className="relative overflow-hidden duration-500">
                  <Image
                    height={0}
                    width={0}
                    src={`${item?.imageUrl}`}
                    className="w-auto h-full duration-500 group-hover:rounded-lg"
                    alt=""
                  />
                  <div className="absolute -bottom-20 group-hover:bottom-3 start-3 end-3 duration-500">
                    <Link
                      href="/shop-cart"
                      className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-white text-primary w-full rounded-md"
                    >
                      Add to Cart
                    </Link>
                  </div>
                </div>
                <div className="flex flex-col  pt-3">
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="text-sm font-medium">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="pt-[100px]">
        <Footer/>
      </div>
      
    </div>
  );
};

export default Shop;
