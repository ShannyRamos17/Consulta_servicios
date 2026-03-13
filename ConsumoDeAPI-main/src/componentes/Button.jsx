import React from 'react';


const baseButtonStyle = {
  border: "none",
  borderRadius: "12px", 
  height: "45px",
  margin: "12px",
  cursor: "pointer",
  padding: "0 24px",
  fontSize: "14px",
  fontWeight: "600",
  letterSpacing: "0.5px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", 
};

const StylesButtonPrimary = {
  ...baseButtonStyle,
  backgroundColor: "#4F46E5",
  color: "#ffffff",
};

const StylesButtonSecondary = {
  ...baseButtonStyle,
  backgroundColor: "#F3F4F6", 
  color: "#374151",
  boxShadow: "inset 0 0 0 1px #E5E7EB",
};

function Button({
  type = "primary", 
  text = "Not defined", 
  action = () => alert("NO ACTION DEFINED")
}) {
  

  const handleMouseEnter = (e) => {
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 7px 14px rgba(0, 0, 0, 0.15)";
    if (type === "primary") e.target.style.backgroundColor = "#4338CA";
  };

  const handleMouseLeave = (e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = baseButtonStyle.boxShadow;
    if (type === "primary") e.target.style.backgroundColor = "#4F46E5";
  };

  return (
    <button
      style={type === "primary" ? StylesButtonPrimary : StylesButtonSecondary}
      onClick={action}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {text}
    </button>
  );
}

export default Button;