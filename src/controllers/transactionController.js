import mongoClient from "../database/mongoClient.js";
import { ObjectId } from "mongodb";
export async function addTransaction(req, res) {
  const { value, description, type } = req.body;
  const { userId } = req.user;
  try {
    const db = mongoClient.db();
    await db.collection("transactions").insertOne({
      userId,
      value,
      description,
      type,
      date: new Date(),
    });
    res.status(201).send("Transação adicionada");
  } catch (err) {
    console.error("addTransaction error:", err);
    res.status(500).send("Erro interno do servidor");
  }
}

export async function listTransactions(req, res) {
  const { userId } = req.user;
  let { page = 1 } = req.query;
  page = Number(page);
  if (!page || page < 1) return res.status(400).send("Página inválida");
  try {
    const db = mongoClient.db();
    const transactions = await db
      .collection("transactions")
      .find({ userId })
      .sort({ date: -1 })
      .skip((page - 1) * 10)
      .limit(10)
      .toArray();
    res.status(200).send(transactions);
  } catch (err) {
    console.error("listTransactions error:", err);
    res.status(500).send("Erro interno do servidor");
  }
}

export async function editTransaction(req, res) {
  const db = mongoClient.db();
  const { id } = req.params;
  const { value, description, type } = req.body;
  const { userId } = req.user;
  try {
    const transaction = await db
      .collection("transactions")
      .findOne({ _id: new ObjectId(id) });
    if (!transaction) return res.status(404).send("Transação não encontrada");
    if (transaction.userId !== userId)
      return res.status(401).send("Não autorizado");
    await db
      .collection("transactions")
      .updateOne(
        { _id: new ObjectId(id) },
        { $set: { value, description, type } }
      );
    res.sendStatus(204);
  } catch (err) {
    console.error("editTransaction error:", err);
    res.status(500).send("Erro interno do servidor");
  }
}

export async function deleteTransaction(req, res) {
  const db = mongoClient.db();
  const { id } = req.params;
  const { userId } = req.user;
  try {
    const transaction = await db
      .collection("transactions")
      .findOne({ _id: new ObjectId(id) });
    if (!transaction) return res.status(404).send("Transação não encontrada");
    if (transaction.userId !== userId)
      return res.status(401).send("Não autorizado");
    await db
      .collection("transactions")
      .deleteOne({ _id: new ObjectId(id) });
    res.sendStatus(204);
  } catch (err) {
    console.error("deleteTransaction error:", err);
    res.status(500).send("Erro interno do servidor");
  }
}
