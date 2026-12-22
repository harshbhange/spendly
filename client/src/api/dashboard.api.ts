import { axiosInstance } from "@/lib/axios"
import type { DASHBOARD_SUMMARY_RESPONSE_TYPE } from "@/types"

export const getDashboardSummaryAPI =
  async (): Promise<DASHBOARD_SUMMARY_RESPONSE_TYPE> => {
    const response = await axiosInstance.get<DASHBOARD_SUMMARY_RESPONSE_TYPE>(
      "/auth/transaction/dashboard/summary"
    )

    return response.data
  }
