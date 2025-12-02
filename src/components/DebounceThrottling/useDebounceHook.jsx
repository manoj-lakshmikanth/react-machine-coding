import { useEffect, useState } from "react";

const useDebounceHook = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState("");
  
  useEffect(() => {
      let timeoutId;
      timeoutId = setTimeout(() => {
        console.log(value, "valu")
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounceHook;
