const jwt = require("jsonwebtoken");

const authenticateUser = (req, res, next) => {
  const token = req.headers.authorization; // Retrieve the token from the cookie
  console.log(token);
  if (!token) {
    return res
      .status(401)
      .json({ message: "Authentication token is missing!" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRETKEY);
    req.user = decoded;
    console.log(decoded);
    next();
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Invalid or expired token!", error });
  }
};

module.exports = authenticateUser;
