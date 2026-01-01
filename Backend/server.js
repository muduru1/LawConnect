// // import express from 'express'
// // import cors from 'cors'
// // import 'dotenv/config'
// // import connectDB from './config/mongodb.js'
// // import connectCloudinary from './config/cloudinary.js'
// // import adminRouter from './routes/adminRoute.js'
// // import lawyerRouter from './routes/lawyerRoute.js'
// // import userRouter from './routes/userRoute.js'
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config(); // replaces import 'dotenv/config'

// // const connectDB = require("./config/mongodb.js");
// const connectCloudinary = require("./config/cloudinary.js");

// const adminRouter = require("./routes/adminRoute.js");
// const lawyerRouter = require("./routes/lawyerRoute.js");
// const userRouter = require("./routes/userRoute.js");

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB Connected Successfully");
//   })
//   .catch((err) => {
//     console.error("MongoDB Connection Error:", err.message);
//     process.exit(1); // stop server so we see error
//   });
// // connectCloudinary()

// //middlewares
// app.use(express.json())
// app.use(cors())

// // api endpoints
// app.use('/api/admin', adminRouter)
// // localhost:4000/api/admin

// app.use('/api/lawyer', lawyerRouter)
// app.use('/api/user', userRouter)

// app.get('/',(req,res)=>{
//   res.send('API Working')
// })

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log("Server running on port", PORT));








// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const mongoose = require("mongoose");
// // const connectCloudinary = require("./config/cloudinary.js");
// // const adminRouter = require("./routes/adminRoute.js");
// // const lawyerRouter = require("./routes/lawyerRoute.js");
// // const userRouter = require("./routes/userRoute.js");

// const app = express();

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected Successfully"))
//   .catch((err) => {
//     console.error("MongoDB Connection Error:", err.message);
//     process.exit(1);
//   });

// app.use(express.json());
// app.use(cors());

// // app.use("/api/admin", adminRouter);
// // app.use("/api/lawyer", lawyerRouter);
// // app.use("/api/user", userRouter);

// app.get("/", (req, res) => res.send("API Working"));

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log("Server running on port", PORT));











// backend/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const adminRouter = require("./routes/adminRoute");
const lawyerRouter = require("./routes/lawyerRoute");
const userRouter = require("./routes/userRoute");

const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  });

app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRouter);
app.use("/api/lawyer", lawyerRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => res.send("API Working"));

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log("Server running on port", PORT));

