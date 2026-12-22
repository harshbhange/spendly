
import { useCallback, useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { toast } from "react-toastify";

// UI Components
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// API
import {
  getTransactionsAPI,
  deleteTransactionAPI,
  type TransactionFilters,
} from "@/api/transaction.api";

// Custom Components
import { TransactionItem } from "@/components/transaction/transaction.item";
import { EditTransactionDialog } from "@/components/transaction/edit-transaction.dialog";

// Custom Hook
import { useApi } from "@/hooks/use-api";
import type { TransactionType } from "@/types";

// Types
type TransactionTypeFilter = "ALL" | "INCOME" | "EXPENSE";

// Transactions Page
export default function TransactionsPage() {
  // Search and filter states
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] =
    useState<TransactionTypeFilter>("ALL");

  const [filters, setFilters] = useState<TransactionFilters>({});

  // Delete state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Edit state
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionType | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);

  // Fetch transactions
  const fetchTransactions = useCallback(() => {
    return getTransactionsAPI(filters);
  }, [filters]);

  const {
    data,
    loading,
    error,
    refetch,
  } = useApi(fetchTransactions);

  const transactions = data?.transactions ?? [];

  // Handle API errors
  useEffect(() => {
    if (error) {
      toast.error("Unable to load transactions");
    }
  }, [error]);

  // Apply search and filters
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFilters({
      search: search.trim() || undefined,
      type: selectedType === "ALL" ? undefined : selectedType,
    });
  };

  // Clear filters
  const handleClear = () => {
    setSearch("");
    setSelectedType("ALL");
    setFilters({});
  };

  // Delete transaction
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const res = await deleteTransactionAPI(id);

      if (!res.success) {
        toast.error(res.message || "Unable to delete transaction");
        return;
      }

      toast.success(res.message || "Transaction deleted successfully");

      // Refresh transactions
      refetch();

    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Unable to delete transaction"
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setDeletingId(null);
    }
  };

  // Open edit dialog
  const handleEdit = (transaction: TransactionType) => {
    setSelectedTransaction(transaction);
    setIsEditOpen(true);
  };

  return (
    <div className="bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Heading */}
        <header>
          <h1 className="text-3xl font-bold tracking-tight">
            Transactions
          </h1>

          <p className="text-muted-foreground">
            Manage all your income and expenses.
          </p>
        </header>

        {/* Search and Filters */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <Input
            type="search"
            placeholder="Search transactions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="flex-1"
          />

          <Select
            value={selectedType}
            onValueChange={(value) =>
              setSelectedType(value as TransactionTypeFilter)
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Transaction type" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="ALL">
                All transactions
              </SelectItem>

              <SelectItem value="INCOME">
                Income
              </SelectItem>

              <SelectItem value="EXPENSE">
                Expense
              </SelectItem>
            </SelectContent>
          </Select>

          <Button type="submit" disabled={loading}>
            Search
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
          >
            Clear
          </Button>
        </form>

        {/* Transactions List */}
        <Card>
          <CardHeader>
            <CardTitle>
              All Transactions ({transactions.length})
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="py-6 text-center text-muted-foreground">
                Loading transactions...
              </p>
            ) : transactions.length === 0 ? (
              <p className="py-6 text-center text-muted-foreground">
                No transactions found.
              </p>
            ) : (
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <TransactionItem
                    key={transaction._id}
                    transaction={transaction}
                    showActions
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    isDeleting={deletingId === transaction._id}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edit Transaction Dialog */}
        <EditTransactionDialog
          transaction={selectedTransaction}
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
          onUpdated={refetch}
        />

      </div>
    </div>
  );
}
