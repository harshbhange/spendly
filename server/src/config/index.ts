import { connect } from "mongoose";
const connectDb = async () => {
    const dbUrl = process.env.MONGO_URI;
    if (!dbUrl) {
        throw new Error("Env Not Loaded");
    }
    try {
        await connect(dbUrl);
        console.log("mongoose connected to db ");
        return;
    } catch (error) {
        console.error(error);
    }
};

export { connectDb };
