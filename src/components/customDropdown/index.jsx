"use client"

import { Dropdown } from "antd";
import { MdArrowDropDown } from "react-icons/md";

const CustomDropdown = ({ items, placement, heading, onOpenChange }) => {


  return (
    <>
      <Dropdown
        onOpenChange={onOpenChange}
        className=""
        menu={{ items }}
        placement={placement ?? "bottom"}
        buttonsRender={false}
        overlayClassName="bg-[#fff000] shadow-lg rounded-md"
      >
        <a onClick={(e) => e.preventDefault()} className="flex cursor-pointer items-center text-white text-lg font-normal">
          {heading}
          <MdArrowDropDown />
        </a>
      </Dropdown>
    </>
  );
};

export default CustomDropdown;
