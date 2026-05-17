const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

exports.userAuth = async (req, res) => {
    console.log("Signup attempt with body:", req.body);
    try {
        if (!req.body.password) {
            return res.status(400).json({ message: "Password is required" });
        }
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const user = new userModel({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        });
        const savedUser = await user.save();
        res.json(savedUser);
    } catch (e) {
        console.error("Signup Error:", e);
        res.status(400).json({ message: "Error", details: e.message });
    }
}

exports.login = async (req, res) => {
    try {
        const user = await userModel.findOne({ name: req.body.name });
        if (!user) {
            return res.json({ message: "Invalid Credentials" });
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (isMatch) {
            const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: '1h' });
            res.json({ message: "Login Successful", accessToken: token, user: { name: user.name, email: user.email } });
        } else {
            res.json({ message: "Invalid Credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
}
