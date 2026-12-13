const mongoose = require("mongoose");
const User = require("../models/user");
const connectDB = async() => {   
 await mongoose.connect("mongodb+srv://kush628312:@cluster0.ejgco.mongodb.net/devTinder");
}; 
module.exports = {connectDB};
        
