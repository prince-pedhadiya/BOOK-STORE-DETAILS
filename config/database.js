
const mongoose = require('mongoose')

const database = async() =>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/database2")
        console.log("Mongodb connected sussussfully")
        
    } catch (error) {
        console.log("Error Occured during Mongodb connection")
        
    }
}

module.exports = database;