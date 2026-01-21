import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { css } from "./styled-system/css/index.mjs";

export interface ButtonProps extends React.ComponentPropsWithoutRef<
  typeof BaseButton
> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "md", className, ...props },
    ref,
  ) {
    return (
      <BaseButton
        className={css({
          bg: "gray100",
          borderRadius: "2px",
          border: "1px solid",
        })}
        ref={ref}
        {...props}
      />
    );
  },
);
