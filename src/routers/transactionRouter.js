import { Router } from "express";
import {
  addTransaction,
  listTransactions,
  editTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateSchema } from "../middlewares/validateSchema.js";
import { transactionSchema } from "../schemas/transactionSchema.js";

const transactionRouter = Router();

transactionRouter.post(
  "/transactions",
  authMiddleware,
  validateSchema(transactionSchema),
  addTransaction
);
transactionRouter.get("/transactions", authMiddleware, listTransactions);
transactionRouter.put(
  "/transactions/:id",
  authMiddleware,
  validateSchema(transactionSchema),
  editTransaction
);
transactionRouter.delete(
  "/transactions/:id",
  authMiddleware,
  deleteTransaction
);

export default transactionRouter;
