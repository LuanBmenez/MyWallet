import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import mongoClient from "../database/mongoClient.js";

export async function signUp(req, res) {
  const { name, email, password } = req.body;
  try {
    const db = mongoClient.db();
    const userExists = await db.collection("users").findOne({ email });
    if (userExists) return res.status(409).send("E-mail já cadastrado");

    const hash = await bcrypt.hash(password, 10);
    await db.collection("users").insertOne({ name, email, password: hash });
    res.status(201).send("Usuário criado com sucesso");
  } catch (err) {
    console.error('signUp error:', err);
    res.status(500).send("Erro interno do servidor");
  }
}

export async function signIn(req, res) {
  const { email, password } = req.body;
  try {
    const db = mongoClient.db();
    const user = await db.collection("users").findOne({ email });
    if (!user) return res.status(404).send("Usuário não encontrado");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).send("Senha incorreta");

    const token = jwt.sign(
      { userId: user._id, name: user.name },
      process.env.JWT_SECRET
    );
    res.status(200).send({ token });
  } catch (err) {
    console.error('signIn error:', err);
    res.status(500).send("Erro interno do servidor");
  }
}
