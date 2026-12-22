import { useCallback, useEffect } from "react"
import { toast } from "react-toastify"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { AddTransactionCard } from "@/components/transaction/add-transaction.card"

import { getDashboardSummaryAPI } from "@/api/dashboard.api"
import { getTransactionsAPI } from "@/api/transaction.api"

import { useApi } from "@/hooks/use-api"
import { TransactionItem } from "@/components/transaction/transaction.item"

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount)
}

export default function DashboardPage() {
  // Fetch summary and transactions together
  const fetchDashboardData = useCallback(async () => {
    const [summary, transactionResponse] = await Promise.all([
      getDashboardSummaryAPI(),
      getTransactionsAPI(),
    ])

    return {
      summary,
      transactions: transactionResponse.transactions,
    }
  }, [])

  // Custom API hook
  const { data, loading, error, refetch } = useApi(fetchDashboardData)

  // Handle API errors
  useEffect(() => {
    if (error) {
      toast.error("Unable to load dashboard data")
    }
  }, [error])

  const transactions = data?.transactions ?? []

  return (
    <div className="bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Dashboard heading */}
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Here's an overview of your finances.
          </p>
        </header>

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ">
          {/* Balance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Total Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {loading
                  ? "Loading..."
                  : formatCurrency(data?.summary.balance ?? 0)}
              </p>
            </CardContent>
          </Card>

          {/* Income */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Total Income
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">
                {loading
                  ? "Loading..."
                  : formatCurrency(data?.summary.totalIncome ?? 0)}
              </p>
            </CardContent>
          </Card>

          {/* Expenses */}
          <Card className="sm:col-span-2 md:col-span-1">
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Total Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-500">
                {loading
                  ? "Loading..."
                  : formatCurrency(data?.summary.totalExpenses ?? 0)}
              </p>
            </CardContent>
          </Card>
        </section>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Add Transaction */}
          <AddTransactionCard onTransactionCreated={refetch} />

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>

            <CardContent>
              {loading ? (
                <p className="text-sm text-muted-foreground">
                  Loading transactions...
                </p>
              ) : transactions.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No transactions yet. Start by adding one!
                </p>
              ) : (
                <div className="space-y-4 capitalize">
                  {transactions.slice(0, 5).map((transaction) => (
                    <TransactionItem
                      key={transaction._id}
                      transaction={transaction}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
