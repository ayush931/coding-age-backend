export class AppError extends Error {
    constructor(message, statusCode) {
        super(message); // overriding or giving our own message
        this.statusCode = statusCode; // statusCode

        Error.captureStackTrace(this, this.constructor); // tells us where the error is
    }
}
