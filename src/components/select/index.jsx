"use client";

import Select from "react-select";

const CustomSelect = ({ value, placeholder, options, onChange, width }) => {
  return (
    <div className="text-sm md:text-base h-8 md:h-10 w-full py-0">
      <Select
        components={{
          IndicatorSeparator: () => null,
        }}
        options={options}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        styles={{
          control: (baseStyles) => ({
            ...baseStyles,
            border: "1px solid #A86746",
            "&:hover": {
              border: "1px solid #A86746",
            },
            color: "#A86746",
            height: "100%",
            minHeight: "unset",
            // minHeight: "12px",
            // [`@media (min-width: 640px)`]: { minHeight: "32px" },
            // [`@media (min-width: 768px)`]: { minHeight: "40px" }, // Remove default minHeight
            borderRadius: "8px",
            boxShadow: "none",
            width: `${width}`,
            padding: "inherit",
          }),
          menu: (baseStyles) => ({
            ...baseStyles,
            border: "none",
            marginTop: "0px",
            color: "#A86746",
            width: "100%",
            fontSize: "900",
            marginTop: "5px",
          }),
          placeholder: (baseStyles) => ({
            ...baseStyles,
            border: "none",
            color: "#A86746",
            fontSize: "inherit",
            fontWeight: "400",
          }),
          singleValue: (baseStyles) => ({
            ...baseStyles,
            color: "#A86746",
            fontWeight: "400",
            fontSize: "inherit",
          }),
          input: (baseStyles) => ({
            ...baseStyles,
            color: "#A86746",
            padding: "inherit",
          }),
          valueContainer: (base) => ({
            ...base,
            paddingTop: "-10px", // default padding
            paddingBottom: "-10px",
            paddingLeft: "4px",
            [`@media (min-width: 640px)`]: {
              // sm breakpoint
              paddingTop: "3px", // default padding
              paddingBottom: "3px", // default padding
              paddingLeft: "4px",
            },
            [`@media (min-width: 768px)`]: {
              // md breakpoint
              paddingTop: "3px", // default padding
              paddingBottom: "3px", // default padding
              paddingLeft: "4px",
            },
          }),
          // the dropdown arrow icon
          dropdownIndicator: (baseStyles) => ({
            ...baseStyles,
            color: "#A86746",
            "&:hover": {
              color: "#A86746",
            },
          }),
          option: (baseStyles, { isFocused }) => ({
            ...baseStyles,
            backgroundColor: isFocused ? "#A86746" : "white",
            color: isFocused ? "white" : "#A86746",
            //   "&:hover": {
            //     backgroundColor: "#00013A",
            //     color: "white",
            //   },
          }),
        }}
      />
    </div>
  );
};

export default CustomSelect;
