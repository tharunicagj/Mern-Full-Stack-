const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || (err.name === "MulterError" ? 400 : 500);
    console.error("Request failed:", err.message);

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

export default errorHandler;