import React, { useMemo, useState } from "react";
import { debounce } from "./debounce";
import useDebounceHook from "./useDebounceHook";
import { throttle } from "./throttle";
import useThrottleHook from "./useThrottleHook";

const DebounceThrottling = () => {
  const [name, setName] = useState("");

  //with hook (debounce)
  //   const debouncedValue = useDebounceHook(name);
  //   const handleDebounceChange = (e) => {
  //     setName(e.target.value);
  //   };

  //with hook (throttle)
  // const throttledValue = useThrottleHook(name)
  //   const handleThrottleChange = (e) => {
  //     setName(e.target.value);
  //   };

  //   withoutHook (debounce)
  //   const [debouncedName, setDebouncedName] = useState("");
  //   const debouncedSearch = useMemo(() =>
  //     debounce((value) => {
  //       setDebouncedName(value);
  //     }, 1000)
  //   , []);
  //   const handleDebounceChange = (e) => {
  //     setName(e.target.value);
  // debouncedSearch(e.target.value);
  //   };

  //   withoutHook (throttle)
  //   const [throttledName, setThrottledname] = useState("")
  //   const throttledSearch = useMemo(() => throttle((value) => {setThrottledname(value)}, 2000), [])
  //   const handleThrottleChange = (e) => {
  //     setName(e.target.value);
  //     throttledSearch(e.target.value)
  //   };

  //spam click control
  //   const throttledControl = useMemo(() => throttle(()=> console.log("Saving"), 1000) ,[])
  //   const handleSpamClick = () => {
  //     throttledControl()
  //   };

  return (
    <div>
      {/* <input
        type="text"
        // onChange={handleDebounceChange}
        onChange={handleThrottleChange}
        value={name}
        name="name"
      />
      <p>default value: {name}</p> */}
      {/* <p>debounce value: {debouncedName}</p> */}
      {/* <p>debounce value: {debouncedValue}</p> */}
      {/* <p>Throttle value: {throttledName}</p> */}
      {/* <p>Throttle value: {throttledValue}</p> */}

      {/* <button onClick={handleSpamClick}>save</button> */}
    </div>
  );
};

export default DebounceThrottling;
