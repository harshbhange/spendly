import { model, Schema } from "mongoose";

const TransactionMongooseSchema = new Schema(
    {
        title: { type: String, required: true, trim: true },
        amount: { type: Number, required: true, min: 0.01 },
        type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
        category: { type: String, trim: true, required: true },
        description: { type: String, required: false, trim: true },
        userId: { type: Schema.Types.ObjectId, ref: "user", required: true },
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
    },
    { timestamps: true }
);

TransactionMongooseSchema.index({ userId: 1, date: -1 });

export const Transaction = model("transaction", TransactionMongooseSchema);
