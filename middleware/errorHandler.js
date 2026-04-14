const { constants } = require("../contants");
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    switch (statusCode) {
        case constants.VALIDATION_STATUS_CODE:
            res.json({
                title: "Validation Failed!",
                message: err.message,
                stackTrace: err.stack,
            });
            break;
        case constants.NOT_FOUND_STATUS_CODE:
            res.json({
                title: "Not Found!",
                message: err.message,
                stackTrace: err.stack,
            });
            break;
        case constants.UNAUTHORIZED_STATUS_CODE:
            res.json({
                title: "Unauthorized!",
                message: err.message,
                stackTrace: err.stack,
            });
            break;
        case constants.FORBIDDEN_STATUS_CODE:
            res.json({
                title: "Forbidden!",
                message: err.message,
                stackTrace: err.stack,
            });
            break;
        case constants.INTERNAL_SERVER_ERROR_STATUS_CODE:
            res.status(statusCode).json({
                title: "Internal Server Error",
                message: err.message,
                stackTrace: err.stack,
            });
        default:

            break;
    }
};

module.exports = { errorHandler };
