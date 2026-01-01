// const jwt = require ("jsonwebtoken");

// //admin authentication middleware
// const authAdmin = (req, res, next) => {
//   try {

//     const {atoken} = req.headers
//     if (!atoken) {
//       return res.json({ success: false, message: "Not Authorized Personnel, Please login Again" })
//     }
//     const token_decode = jwt.verify(atoken, process.env.JWT_SECRET_KEY)
//     if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//       return res.json({ success: false, message: "Not Authorized Personnel, Please login Again" })
//     }

//     next()
//   }
//   catch(error){
//     console.log(error)
//     res.json({ success: false, message: error.message })
//   }
// }

// export default authAdmin
















// backend/middlewares/authAdmin.js
const jwt = require("jsonwebtoken");

// Admin authentication middleware
const authAdmin = (req, res, next) => {
  try {
    const { atoken } = req.headers;

    if (!atoken) {
      return res.json({
        success: false,
        message: "Not Authorized Personnel, Please login Again",
      });
    }

    const token_decode = jwt.verify(atoken, process.env.JWT_SECRET_KEY);

    if (
      token_decode !==
      process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD
    ) {
      return res.json({
        success: false,
        message: "Not Authorized Personnel, Please login Again",
      });
    }

    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

module.exports = authAdmin;
