import type { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button"> & {
    isPending?: boolean
    pendingText?: string
};

const Button = ({
    type = "button",
    children,
    disabled,
    isPending = false,
    pendingText = "Bekleyin...",
    ...props

}: ButtonProps ) => {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || isPending}
        >
            {isPending ? pendingText : children}
        </button>
    );
};

export default Button;