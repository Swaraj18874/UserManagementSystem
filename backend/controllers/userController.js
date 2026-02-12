import User from "../models/User.js";
import { createObjectCsvWriter } from "csv-writer";

export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getUsers = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;
  const search = req.query.search || "";

  const query = {
    name: { $regex: search, $options: "i" }
  };

  const users = await User.find(query)
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await User.countDocuments(query);

  res.json({ users, total });
};

export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
};

export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User Deleted" });
};

export const exportCSV = async (req, res) => {
  const users = await User.find();

  const csvWriter = createObjectCsvWriter({
    path: "users.csv",
    header: [
      { id: "name", title: "Name" },
      { id: "email", title: "Email" },
      { id: "phone", title: "Phone" },
      { id: "age", title: "Age" }
    ]
  });

  await csvWriter.writeRecords(users);

  res.download("users.csv");
};
