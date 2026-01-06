// import express from 'express'
// import { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment } from '../controllers/userController.js'
// import authUser from '../middlewares/authUser.js'
// import upload from '../middlewares/multer.js'

// const userRouter = express.Router()

// userRouter.post('/register', registerUser)

// userRouter.post('/login', loginUser)

// userRouter.get("/get-profile", authUser, getProfile);

// userRouter.post("/update-profile",upload.single("image"), authUser,updateProfile);

// userRouter.post('/book-appointment',authUser, bookAppointment)

// userRouter.get('/my-appointments',authUser, listAppointment)

// userRouter.post('/cancel-appointment',authUser, cancelAppointment)

// export default userRouter














// backend/routes/userRoute.js
const express = require("express");

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
} = require("../controllers/userController");

const authUser = require("../middlewares/authUser");
const upload = require("../middlewares/multer");

const userRouter = express.Router();

// userRouter.post("/register", registerUser);
// userRouter.post("/login", loginUser);

// userRouter.get("/get-profile", authUser, getProfile);

// userRouter.post(
//   "/update-profile",
//   authUser,
//   upload.single("image"),
//   updateProfile
// );

// userRouter.post("/book-appointment", authUser, bookAppointment);
// userRouter.get("/my-appointments", authUser, listAppointment);
// userRouter.post("/cancel-appointment", authUser, cancelAppointment);


userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

userRouter.get("/get-profile", authUser, getProfile);

userRouter.post(
  "/update-profile",
  authUser,
  upload.single("image"),
  updateProfile
);

userRouter.post("/book-appointment", authUser, bookAppointment);
userRouter.get("/my-appointments", authUser, listAppointment);
userRouter.post("/cancel-appointment", authUser, cancelAppointment);


module.exports = userRouter;
