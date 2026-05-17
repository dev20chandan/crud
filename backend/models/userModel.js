const mongoes = require("mongoose")

const userSchema = new mongoes.Schema({
    name : String,
    email: String,
    password: String
}, {timestamps: true})

module.exports = mongoes.model("User", userSchema)