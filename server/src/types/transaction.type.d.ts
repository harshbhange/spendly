import type { loginZodSchema, registerZodSchema } from "../schemas/auth.schema";
import type { createTransactionSchema } from "../schemas/transaction.schema";

export type Transaction = z.infer<typeof createTransactionSchema>;
export type RegisterType = z.infer<typeof registerZodSchema>;
export type RegisterType = z.infer<typeof loginZodSchema>;
