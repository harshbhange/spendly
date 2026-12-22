import { transactionFormSchema } from "@/schemas/transaction.schema"
import type { TransactionFormType } from "@/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Button } from "../ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import axios from "axios"
import { toast } from "react-toastify"
import { createTransactionAPI } from "@/api/transaction.api"

type AddTransactionFormProps = {
  onTransactionCreated: () => void
}
export default function AddTransactionForm({
  onTransactionCreated,
}: AddTransactionFormProps) {
  const form = useForm<TransactionFormType>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      amount: 0,
      category: "",
      title: "",
      type: "INCOME",
    },
  })

  const onSubmit = async (data: TransactionFormType) => {
    try {
      const res = await createTransactionAPI(data)

      if (!res.success) {
        toast.error(res.message || "Transaction creation failed")
        return
      }

      toast.success(res.message || "Transaction created successfully!")

      form.reset({
        title: "",
        amount: 0,
        type: "EXPENSE",
        category: "",
      })
      onTransactionCreated()
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong")
      } else {
        toast.error("Unexpected error occurred")
      }
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <FieldGroup>
        {/* Title */}
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Transaction Title</FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. Monthly Salary"
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Amount */}
        <Controller
          name="amount"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Amount (₹)</FieldLabel>

              <Input
                id={field.name}
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                name={field.name}
                ref={field.ref}
                onBlur={field.onBlur}
                value={field.value ?? ""}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : event.target.valueAsNumber
                  )
                }
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Type */}
        <Controller
          name="type"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Transaction Type</FieldLabel>

              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="INCOME">Income</SelectItem>

                  <SelectItem value="EXPENSE">Expense</SelectItem>
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Category */}
        <Controller
          name="category"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Category</FieldLabel>

              <Input
                {...field}
                id={field.name}
                placeholder="e.g. Food, Salary, Shopping"
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <Button
        type="submit"
        className="w-full"
        disabled={form.formState.isSubmitting}
      >
        {form.formState.isSubmitting
          ? "Adding Transaction..."
          : "Add Transaction"}
      </Button>
    </form>
  )
}
