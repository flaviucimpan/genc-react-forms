import { useState } from "react";

export const useInput = (validate) => {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const error = touched ? validate(value) : null;

  return {
    value,
    setValue,
    bind: {
      value,
      onChange: (e) => setValue(e.target.value),
      onBlur: () => setTouched(true),
    },
    error,
    reset: () => {
      setValue("");
      setTouched(false);
    },
  };
};
