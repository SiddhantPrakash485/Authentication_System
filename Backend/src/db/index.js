import mongoose from "mongoose"
const ConnectDB =async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected succesfully");
    } catch (error) {
        console.log("Error Connecting MongoDB",error);
        process.exit(1);
    }
}
export default ConnectDB;