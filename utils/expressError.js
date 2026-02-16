class ExpressError extends Error {
    constructor(statusCode,message){
        super();
        this.statusCode;
        this.message;
    }
}

module.exports = ExpressError; 