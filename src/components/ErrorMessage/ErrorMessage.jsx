const ErrorMessage = ({ message = "Whoops, something went wrong! Please try reloading the page." }) => {
    return (
        <div>
            <p>{message}</p>
        </div>
    );
};

export default ErrorMessage;