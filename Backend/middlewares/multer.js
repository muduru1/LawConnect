// import multer from "multer"
// import path from "path"

// // Set storage engine
// const storage = multer.diskStorage({
//   destination: "./uploads/",
//   filename: (req, file, cb) => {
//     cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname))
//   },
// })

// // Initialize upload
// const upload = multer({
//   storage: storage,
//   limits: { fileSize: 5000000 }, // 5MB limit
//   fileFilter: (req, file, cb) => {
//     checkFileType(file, cb)
//   },
// })

// // Check file type
// function checkFileType(file, cb) {
//   // Allowed extensions
//   const filetypes = /jpeg|jpg|png|gif/
//   // Check extension
//   const extname = filetypes.test(path.extname(file.originalname).toLowerCase())
//   // Check mime type
//   const mimetype = filetypes.test(file.mimetype)

//   if (mimetype && extname) {
//     return cb(null, true)
//   } else {
//     cb("Error: Images Only!")
//   }
// }

// export default upload













// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("../config/cloudinary");

// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: {
//     folder: "law-connect/lawyers",
//     allowed_formats: ["jpg", "jpeg", "png"],
//     transformation: [{ width: 500, height: 500, crop: "limit" }],
//   },
// });

// const upload = multer({ storage });

// module.exports = upload;









// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("../config/cloudinary");

// // const storage = new CloudinaryStorage({
// //   cloudinary,
// //   params: {
// //     folder: "law-connect/lawyers",
// //     allowed_formats: ["jpg", "jpeg", "png"],
// //     transformation: [{ width: 500, height: 500, crop: "limit" }],
// //   },
// // });
// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: {
//     folder: "law-connect/lawyers",
//     resource_type: "image",
//     allowed_formats: ["jpg", "jpeg", "png"],
//     transformation: [{ width: 500, height: 500, crop: "limit" }],
//   },
// });


// const upload = multer({ storage });

// module.exports = upload;





























// backend/middlewares/multer.js
const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

module.exports = upload;

