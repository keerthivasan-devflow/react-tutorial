import React from "react";

type TextProps = {
  as: React.ElementType;
  children: string;
};

export const ExtractProps = ({ as, children }: TextProps) => {
  const Component = as || "div";
  return <Component>{children}</Component>;
};
