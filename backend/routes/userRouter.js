const express = require("express");
const { 
  getAllUsers, 
  createUser, 
  updateUserById, 
  deleteUserById 
} = require("../controllers/userControler");
const auth = require("../middleware/auth");

const userRouter = express.Router();

userRouter.get("/", auth, getAllUsers);
userRouter.post("/", auth, createUser);
userRouter.put("/:id", auth, updateUserById);
userRouter.delete("/:id", auth, deleteUserById);

module.exports = userRouter;