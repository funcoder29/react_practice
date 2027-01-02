import React from "react";

export const Field = ({
  labelName,
  name,
  type = "text",
  onInputChange,
  error,
  formData,
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "100px 200px",
        gap: "8px",
        margin: "8px auto 0",
        width: "fit-content",
      }}
    >
      <label style={{ textAlign: "left" }}>{labelName}</label>

      <input
        type={type}
        name={name}
        onChange={onInputChange}
        value={formData[name]}
      />
      <span></span>
      <div style={{ color: "red", fontSize: "10px" }}>
        <label>{error[name]}</label>
      </div>
    </div>
  );
};
