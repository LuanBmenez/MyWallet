import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

import authRouter from "./routers/authRouter.js";
import transactionRouter from "./routers/transactionRouter.js";
app.use(authRouter);
app.use(transactionRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
