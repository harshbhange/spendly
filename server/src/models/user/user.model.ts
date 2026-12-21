import { model, Schema } from "mongoose";

const UserMongooseSchema = new Schema(
    {
        name: { type: String, required: true },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: { type: String, required: true },
    },
    { timestamps: true }
);

export const User = model("user", UserMongooseSchema);
