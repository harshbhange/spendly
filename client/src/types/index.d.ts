import type { loginFromSchema } from "@/schemas/login.schema"
import type { registerFormSchema } from "@/schemas/register.schema"
import type { transactionFormSchema } from "@/schemas/transaction.schema"
import type z from "zod"

export type RegisterFormType = z.infer<typeof registerFormSchema>

export type LogInFormType = z.infer<typeof loginFromSchema>

export type TransactionFormType = z.infer<typeof transactionFormSchema>

export interface UserInterFace {
  _id: string
  name: string
  email: string
}
export type REGISTER_API_RESPONSE_TYPE = {
  success: boolean
  message: string
  user: UserInterFace
}
export type login_API_RESPONSE_TYPE = {
  success: boolean
  message: string
  user: UserInterFace
}
export type GET_USER_RESPONSE_TYPE = {
  success: boolean
  user: UserInterFace
}

export type DASHBOARD_SUMMARY_RESPONSE_TYPE = {
  totalIncome: number
  totalExpenses: number
  balance: number
}

export type TransactionType = {
  _id: string
  title: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category: string
}

type GetTransactionsResponse = {
  transactions: TransactionType[]
}

export type CreateTransactionPayload = {
  title: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category: string
}

export type CreateTransactionResponse = {
  success: boolean
  message: string
  transaction: TransactionType
}
export type DeleteTransactionResponse = {
  success: boolean
  message: string
  transaction: TransactionType
}


export type UpdateTransactionResponse = {
  success: boolean;
  message: string;
  transaction: TransactionType;
};
