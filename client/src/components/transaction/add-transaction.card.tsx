import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import AddTransactionForm from "./add-transaction.form"

type AddTransactionCardProps = {
  onTransactionCreated: () => void
}

export function AddTransactionCard({
  onTransactionCreated,
}: AddTransactionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Transaction</CardTitle>
        <CardDescription>Record your income or expenses.</CardDescription>
      </CardHeader>

      <CardContent>
        <AddTransactionForm onTransactionCreated={onTransactionCreated} />
      </CardContent>
    </Card>
  )
}
