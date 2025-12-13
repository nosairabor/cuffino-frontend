import { useState, useRef } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";

const libraries = ["places"];

const AddressAutocomplete = ({ form, name = "address" }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY || "",
    libraries,
  });

  const autocompleteRef = useRef(null);
  const [inputValue, setInputValue] = useState(form.values[name] || "");

  const handlePlaceSelect = () => {
    if (!autocompleteRef.current) return;
    const place = autocompleteRef.current.getPlace();

    if (!place || !place.address_components) return;

    const address = place.formatted_address || "";
    const city =
      place.address_components.find((component) =>
        component.types.includes("locality")
      )?.long_name || "";
    const state =
      place.address_components.find((component) =>
        component.types.includes("administrative_area_level_1")
      )?.long_name || "";
    const zipCode =
      place.address_components.find((component) =>
        component.types.includes("postal_code")
      )?.long_name || "";
    setInputValue(address);
    form.setFieldValue(name, address);
    form.setFieldValue(`${name}City`, city);
    form.setFieldValue(`${name}State`, state);
    form.setFieldValue(`${name}ZipCode`, zipCode.replace(" ", ""));
  };

  if (!isLoaded) return <p>Loading...</p>;

  return (
    <Autocomplete
      onLoad={(autocomplete) => (autocompleteRef.current = autocomplete)}
      onPlaceChanged={handlePlaceSelect}
      options={{
        types: ["address"],
        componentRestrictions: { country: "ca" },
      }}
    >
      <input
        type="text"
        placeholder="Enter your Home address"
        className="mt-3 p-2 border rounded w-full"
        value={inputValue}
        onChange={(e) => {
          form.setFieldValue(name, e.target.value);
          setInputValue(e.target.value);
        }}
      />
    </Autocomplete>
  );
};

export default AddressAutocomplete;
