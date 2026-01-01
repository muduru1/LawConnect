// // import jwt from "jsonwebtoken"

// // //user authentication middleware
// // const authUser = (req, res, next) => {
// //   try {

// //     const {token} = req.headers
// //     if (!token) {
// //       return res.json({ success: false, message: "Not Authorized Personnel, Please login Again" })
// //     }
// //     const token_decode = jwt.verify(token, process.env.JWT_SECRET_KEY)

// //     req.body.userId = token_decode.id

// //     next()
// //   }
// //   catch(error){
// //     console.log(error)
// //     res.json({ success: false, message: error.message })
// //   }
// // }

// // export default authUser








// import jwt from "jsonwebtoken";

// const authUser = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization || req.headers.token;

//     if (!authHeader) {
//       return res.status(401).json({
//         success: false,
//         message: "Not authorized",
//       });
//     }

//     const token = authHeader.startsWith("Bearer ")
//       ? authHeader.split(" ")[1]
//       : authHeader;

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = { id: decoded.id }; // 🔥 VERY IMPORTANT

//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Token is invalid",
//     });
//   }
// };

// export default authUser;




















// backend/middlewares/authUser.js
const jwt = require("jsonwebtoken");

// User authentication middleware
const authUser = async (req, res, next) => {
  try {
    // Accept token from Authorization header or custom token header
    const authHeader = req.headers.authorization || req.headers.token;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    // Support: "Bearer TOKEN" or plain TOKEN
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    // ⚠️ Make sure this matches what you used when signing JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Attach user to request (VERY IMPORTANT)
    req.user = { id: decoded.id };
    req.body.userId = decoded.id; // optional, for backward compatibility

    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({
      success: false,
      message: "Token is invalid or expired",
    });
  }
};

module.exports = authUser;
