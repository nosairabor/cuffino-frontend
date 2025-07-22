"use client";

import Select from "react-select";

const CustomSelect = ({ value, placeholder, options, onChange, width }) => {
  return (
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
          height: "35px",
          borderRadius: "8px",
          boxShadow: "none",
          width: `${width}`,
        }),
        menu: (baseStyles) => ({
          ...baseStyles,
          border: "none",
          marginTop: "0px",
          color: "#A86746",
          width: "100%",
          fontSize: "900",
          marginTop: "5px"
        }),
        placeholder: (baseStyles) => ({
          ...baseStyles,
          border: "none",
          color: "#A86746",
          fontSize: "16px",
          fontWeight: "400",
        }),
        singleValue: (baseStyles) => ({
          ...baseStyles,
          color: "#A86746",
          fontWeight: "400",
          fontSize: "16px",
        }),
        input: (baseStyles) => ({
          ...baseStyles,
          color: "#A86746",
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
  );
};

export default CustomSelect;
