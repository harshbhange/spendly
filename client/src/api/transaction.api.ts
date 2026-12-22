import { axiosInstance } from "@/lib/axios"
import type {
  CreateTransactionPayload,
  CreateTransactionResponse,
  DeleteTransactionResponse,
  GetTransactionsResponse,
  UpdateTransactionResponse,
} from "@/types"

export type TransactionFilters = {
  search?: string
  type?: "INCOME" | "EXPENSE"
}

export const getTransactionsAPI = async (
  filters: TransactionFilters = {}
): Promise<GetTransactionsResponse> => {
  const params: Record<string, string> = {}

  if (filters.search?.trim()) {
    params.search = filters.search.trim()
  }

  if (filters.type) {
    params.type = filters.type
  }

  const response = await axiosInstance.get<GetTransactionsResponse>(
    "/auth/transaction/all",
    { params }
  )

  return response.data
}

export const createTransactionAPI = async (
  data: CreateTransactionPayload
): Promise<CreateTransactionResponse> => {
  const response = await axiosInstance.post<CreateTransactionResponse>(
    "/auth/transaction/create",
    { ...data }
  )
  return response.data
}

export const deleteTransactionAPI = async (
  id: string
): Promise<DeleteTransactionResponse> => {
  const response = await axiosInstance.delete<DeleteTransactionResponse>(
    `/auth/transaction/delete/${id}`
  )

  return response.data
}


export const updateTransactionAPI = async (
  id: string,
  data: CreateTransactionPayload
): Promise<UpdateTransactionResponse> => {
  const response = await axiosInstance.patch<UpdateTransactionResponse>(
    `/auth/transaction/update/${id}`,
    data
  );

  return response.data;
};
