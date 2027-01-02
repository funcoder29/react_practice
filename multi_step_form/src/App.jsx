import "./App.css";
import { useState } from "react";
import { Field } from "./Field.jsx";

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    zipcode: "",
    street: "",
  });
  const [error, setError] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    zipcode: "",
    street: "",
  });

  const validateForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const resetData = () => {
    setFormData({});
    setStep(1);
  };

  const onNext = () => {
    console.log("formData", formData);
    if (validateStep()) setStep((prev) => prev + 1);
  };
  const onPrev = () => {
    setStep((prev) => prev - 1);
  };
  const validateStep = () => {
    const newErrors = {};
    if (step == 1) {
      if (!formData.name?.trim()) newErrors.name = "Name should not be empty";
      if (!formData.email?.trim())
        newErrors.email = "Email should not be empty";
      if (!formData.password?.trim())
        newErrors.password =
          "Password should bot be empty and min 5 characters";
    }
    if (step == 2) {
      if (!formData.address.trim())
        newErrors.address = "Address should not be empty";
      if (!formData.zipcode.trim())
        newErrors.zipcode = "zip code should not be empty";
      if (!formData.street.trim())
        newErrors.street = "Street should not be empty";
    }
    setError({ ...newErrors });
    console.log(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = () => {
    setStep((prev) => prev + 1);
    console.log(formData);
  };

  return (
    <>
      {step == 1 && (
        <>
          <Field
            name="name"
            labelName="Name:"
            error={error}
            formData={formData}
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
          <Field
            name="email"
            labelName="Email:"
            error={error}
            formData={formData}
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
          <Field
            name="password"
            labelName="Password:"
            type="password"
            error={error}
            formData={formData}
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
        </>
      )}
      {step == 2 && (
        <>
          <Field
            labelName="Address:"
            type="text"
            name="address"
            error={error}
            formData={formData}
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
          <Field
            name="zipcode"
            labelName="zip code:"
            error={error}
            formData={formData}
            type="text"
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
          <Field
            name="street"
            labelName="street:"
            formData={formData}
            error={error}
            type="address"
            onInputChange={(e) => {
              validateForm(e);
            }}
          ></Field>
        </>
      )}
      {step == 3 && (
        <div>
          <h2>Review</h2>
          <div>Name: {formData.name}</div>
          <div>Email: {formData.email}</div>
          <div>Password: {formData.password}</div>
          <div>Address: {formData.address}</div>
          <div>Zip code: {formData.zipcode}</div>
          <div>Street: {formData.street}</div>
        </div>
      )}
      {step < 4 && (
        <span
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center",
            marginTop: "8px",
          }}
        >
          {(step == 2 || step == 3) && <button onClick={onPrev}>Back</button>}
          {step < 3 ? (
            <button onClick={onNext}>Next</button>
          ) : (
            <button onClick={submitForm}>Submit</button>
          )}
        </span>
      )}
      {step > 3 && (
        <>
          <div>Form submitted successfully</div>
          <span>
            <button onClick={resetData}>Reset</button>
          </span>
        </>
      )}
    </>
  );
}

export default App;
