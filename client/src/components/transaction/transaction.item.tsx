import { FiEdit2, FiTrash2 } from "react-icons/fi"

import { Button } from "@/components/ui/button"
import type { TransactionType } from "@/types"

type TransactionItemProps = {
  transaction: TransactionType
  showActions?: boolean
  onEdit?: (transaction: TransactionType) => void
  onDelete?: (id: string) => void
  isDeleting?: boolean
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount)

export function TransactionItem({
  transaction,
  showActions = false,
  onEdit,
  onDelete,
  isDeleting = false,
}: TransactionItemProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 last:border-0">
      {/* Transaction Information */}
      <div className="min-w-0">
        <p className="truncate font-medium">{transaction.title}</p>

        <p className="text-sm text-muted-foreground">{transaction.category}</p>
      </div>

      {/* Amount and Actions */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="text-right">
          <p
            className={`font-semibold ${transaction.type === "INCOME" ? "text-green-600" : "text-red-500"
              }`}
          >
            {transaction.type === "INCOME" ? "+" : "-"}
            {formatCurrency(transaction.amount)}
          </p>

          <p className="text-xs text-muted-foreground">{transaction.type}</p>
        </div>

        {/* Actions - Hidden by default */}

        {showActions && (
          <div className="flex flex-col items-center gap-2">

            {/* Edit Button */}
            {onEdit && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onEdit(transaction)}
                className="h-9 gap-2 w-full rounded-xl border-border/70 bg-background px-3 text-xs font-medium shadow-none transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                <FiEdit2 size={15} />
                Edit
              </Button>
            )}

            {/* Delete Button */}
            {onDelete && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isDeleting}
                onClick={() => onDelete(transaction._id)}
                className="h-9 gap-2 rounded-xl bg-destructive/5 px-3 text-xs font-medium text-destructive transition-all hover:bg-destructive/10 hover:text-destructive"
              >
                <FiTrash2 size={15} />
                {isDeleting ? "Deleting..." : "Delete"}
              </Button>
            )}

          </div>
        )}

      </div>
    </div>
  )
}
