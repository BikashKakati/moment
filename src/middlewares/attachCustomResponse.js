export const attachCustomResponse = (req, res, next) => {
    res.customResponse = (statusCode, message="", data = {})=>{
        res.status(statusCode).json({
            success: statusCode < 400,
            message,
            data
        })
    }
    next()
}