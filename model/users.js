const mongoose = require('mongoose')

const usersSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type: Number,
        required: true
    },
    mobile:{
        type: Number,
        required: true,
        unique : true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    image:{
        type: String,
    }
})

module.exports = mongoose.model("Users",usersSchema )