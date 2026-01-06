// import express from "express"
// import { addlawyer,allLawyers,loginAdmin,appointmentsAdmin,appointmentCancel, adminDashboard } from "../controllers/adminController.js"
// import upload from "../middlewares/multer.js"
// import authAdmin from "../middlewares/authAdmin.js"
// import { changeAvailability } from "../controllers/lawyerController.js"

// const adminRouter = express.Router()

// // Make sure the field name matches what your client is sending
// adminRouter.post("/add-lawyer",authAdmin, upload.single("image"), addlawyer)
// adminRouter.post("/login",  loginAdmin)
// adminRouter.post("/all-lawyers",authAdmin,  allLawyers)
// adminRouter.post("/change-availability",authAdmin,  changeAvailability)
// adminRouter.get("/appointments",authAdmin,  appointmentsAdmin)
// adminRouter.post("/cancel-appointment",authAdmin, appointmentCancel  )
// adminRouter.get("/dashboard",authAdmin,  adminDashboard)


// export default adminRouter
















// // backend/routes/adminRoute.js
// const express = require("express");
// const {
//   addlawyer,
//   allLawyers,
//   loginAdmin,
//   appointmentsAdmin,
//   appointmentCancel,
//   adminDashboard,
// } = require("../controllers/adminController");
// const { changeAvailability } = require("../controllers/lawyerController");

// const upload = require("../middlewares/multer");
// const authAdmin = require("../middlewares/authAdmin");

// const adminRouter = express.Router();

// // backend/routes/adminRoute.js
// adminRouter.post(
//   "/add-lawyer",
//   authAdmin,
//   upload.single("image"),
//   addlawyer
// );

// adminRouter.post("/change-availability", authAdmin, changeAvailability);
// adminRouter.post("/login", loginAdmin);
// adminRouter.post("/all-lawyers", authAdmin, allLawyers);
// adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
// adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);
// adminRouter.get("/dashboard", authAdmin, adminDashboard);


// module.exports = adminRouter;

const express = require("express");
const {
  addlawyer,
  allLawyers,
  loginAdmin,
  appointmentsAdmin,
  appointmentCancel,
  adminDashboard,
} = require("../controllers/adminController");

const { changeAvailability } = require("../controllers/lawyerController");
const upload = require("../middlewares/multer");
const authAdmin = require("../middlewares/authAdmin");

const adminRouter = express.Router();

adminRouter.post("/login", loginAdmin);
adminRouter.post("/add-lawyer", authAdmin, upload.single("image"), addlawyer);
adminRouter.post("/all-lawyers", authAdmin, allLawyers);
adminRouter.post("/change-availability", authAdmin, changeAvailability);
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);
adminRouter.get("/dashboard", authAdmin, adminDashboard);

module.exports = adminRouter;
