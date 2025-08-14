// // src/shared/ui/Button.tsx
// const Button = ({ children = "Get Started"}: { children?: React.ReactNode }) => {
//   return (
//     <button className="btn-gradient px-8 py-3 text-lg">
//       {children}
//     </button>
//   );
// };

// export default Button;




// src/shared/ui/Button.tsx
"use client";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

const Button = ({ children = "Get Started", ...props }: ButtonProps) => {
  return (
    <button
      {...props} // <-- yahan se onClick, type, disabled sab pass hoga
      className={`btn-gradient px-8 py-3 text-lg ${props.className || ""}`}
    >
      {children}
    </button>
  );
};

export default Button;
