export const errorMiddleware = (err, req, res, next) => {
    err.status_code = err.status_code || 500;
    err.message = err.message || "Internal server error"

    return res.status(err.status_code).json({
        success: false,
        message: err.message,
        stack: err.stack
    })
}