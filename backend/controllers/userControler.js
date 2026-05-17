const userModel = require("../models/userModel");

exports.createUser = async (req, res) => {
  try {
    const newItem = new userModel(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.getAllUsers = async (req, res) => {
  try {
    const items = await userModel.find();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.getUserById = async (req, res) => {
  try {
    const item = await userModel.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.updateUserById = async (req, res) => {
  try {
    const updatedItem = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) return res.status(404).json({ error: "Item not found" });
    res.status(200).json(updatedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.deleteUserById = async (req, res) => {
  try {
    const deletedItem = await userModel.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Item not found" });
    res.status(200).json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}