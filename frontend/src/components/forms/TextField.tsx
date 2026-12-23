import { type ComponentPropsWithRef } from "react";
import ErrorMessage from "../ui/ErrorMessage";

type TextFieldProps = ComponentPropsWithRef<"input"> & {
    label: string,
    error?: string
};

const TextField = ({
    label,
    error,
    ...input
}: TextFieldProps) => {

    return (
        <div>
            <label> 
                {label} 
                <input {...input}/>
            </label>


            <ErrorMessage message={error}/>
        </div>
    );
};

export default TextField;