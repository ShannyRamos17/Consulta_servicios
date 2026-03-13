import React, { useState } from 'react'

const containerStyle = {
  margin: "12px",
  display: "flex",
  flexDirection: "column"
}

const inputStyleBase = {
  width: "280px", 
  height: "45px", 
  padding: "0 15px",
  borderRadius: "12px", 
  fontSize: "15px",
  border: "1px solid #E5E7EB", 
  backgroundColor: "#FFFFFF",
  color: "#374151",
  outline: "none", 
  transition: "all 0.3s ease",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)", 
}

function Input({ type = "text", placeholder = "Escribe aquí...", event, value }) {
  const [isFocused, setIsFocused] = useState(false);

  const dynamicStyle = {
    ...inputStyleBase,
    borderColor: isFocused ? "#4F46E5" : "#E5E7EB",
    boxShadow: isFocused 
      ? "0 0 0 4px rgba(79, 70, 229, 0.1)" 
      : inputStyleBase.boxShadow,
    transform: isFocused ? "scale(1.01)" : "scale(1)" 
  };

  return (
    <div style={containerStyle}>
      <input 
        type={type} 
        placeholder={placeholder} 
        onChange={event} 
        style={dynamicStyle} 
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  )
}

export default Input