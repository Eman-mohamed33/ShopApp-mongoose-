import mongoose from "mongoose";
const ConnectDB = async () => {
    try {
        const result = await mongoose.connect("mongodb://localhost:27017/shopApp",
            { serverSelectionTimeoutMS: 2000 });
        console.log({ result });
        console.log("DB Connected");
    
    } catch (error) {
        console.log("Fail to connect DB", error);
    
    }
}

export default ConnectDB;