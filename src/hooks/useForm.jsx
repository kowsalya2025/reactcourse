import { useState } from "react";

export default function useForm(initial = {}, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    if (validate) {
      const err = validate({ ...values, [name]: value });
      setErrors(err || {});
    }
  }

  function handleSubmit(onSubmit) {
    return e => {
      e.preventDefault();
      const err = validate ? validate(values) : {};
      setErrors(err || {});
      if (!err || Object.keys(err).length === 0) onSubmit(values);
    };
  }

  return { values, errors, handleChange, handleSubmit, setValues };
}
