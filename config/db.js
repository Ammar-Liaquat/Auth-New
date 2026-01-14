const mongoose = require("mongoose")
const connectdb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
    console.log("MongoDB Connected");
    } catch (error) {
        console.log("MongoDB Not Connected");
    }
}
module.exports = connectdb