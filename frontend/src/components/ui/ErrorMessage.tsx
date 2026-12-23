type ErrorMessageProps = {
    message?: string,
    id?: string
}

const ErrorMessage = ({
    message,
    id,
}: ErrorMessageProps ) => {
    if(!message) {
        return null;
    };

    return (
        <p id={id} role="alert">
            {message}
        </p>
    );
};

export default ErrorMessage;