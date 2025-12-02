import { useEffect, useRef, useState } from "react";

const useThrottleHook = (value, limit = 1000) => {
  const [throttledValue, setThrottledValue] = useState("");

  const lastRef = useRef(Date.now())
//   lastRef.current = 0;
  useEffect(() => {
    function throttling(closureVal) {

      function insideThrottle() {
        const now = Date.now();

        console.log(now, "now");
        console.log(lastRef.current, "lastRef.current");

        if (now - lastRef.current >= limit) {
          lastRef.current = now;
          console.log("first");
          setThrottledValue(closureVal);
        }
      }

      insideThrottle();
    }

    throttling(value);
  }, [value, limit]);

  return throttledValue;
};

export default useThrottleHook;
