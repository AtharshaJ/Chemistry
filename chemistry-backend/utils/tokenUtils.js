const crypto = require("crypto");

// Generate a secure random token
const generateToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

// Generate a hashed version of the token
const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

module.exports = {
    generateToken,
    hashToken
};