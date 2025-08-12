const Express = require("express")
const Mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const Cors = require("cors")
const Bcrypt = require("bcrypt")

let app = Express()

app.get("/", (req, res) => {
    res.send("Hello World")
})


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})