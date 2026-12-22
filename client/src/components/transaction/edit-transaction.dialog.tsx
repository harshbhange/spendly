
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "react-toastify";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    transactionFormSchema,
} from "@/schemas/transaction.schema";

import {
    updateTransactionAPI,
} from "@/api/transaction.api";
import type { TransactionFormType, TransactionType } from "@/types";

type EditTransactionDialogProps = {
    transaction: TransactionType | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onUpdated: () => void;
};

export function EditTransactionDialog({
    transaction,
    open,
    onOpenChange,
    onUpdated,
}: EditTransactionDialogProps) {
    const form = useForm<TransactionFormType>({
        resolver: zodResolver(transactionFormSchema),
        defaultValues: {
            title: "",
            amount: 0,
            type: "EXPENSE",
            category: "",
        },
    });

    const {
        control,
        handleSubmit,
        reset,
        formState: { isSubmitting },
    } = form;

    // Populate existing transaction values
    useEffect(() => {
        if (transaction && open) {
            reset({
                title: transaction.title,
                amount: transaction.amount,
                type: transaction.type,
                category: transaction.category,
            });
        }
    }, [transaction, open, reset]);

    // Update transaction
    const onSubmit = async (data: TransactionFormType) => {
        if (!transaction) return;

        try {
            const res = await updateTransactionAPI(
                transaction._id,
                data
            );

            if (!res.success) {
                toast.error(res.message || "Unable to update transaction");
                return;
            }

            toast.success(res.message || "Transaction updated successfully");

            onOpenChange(false);
            onUpdated();
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message || "Something went wrong"
                );
            } else {
                toast.error("Unexpected error occurred");
            }
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">

                <DialogHeader>
                    <DialogTitle>Edit Transaction</DialogTitle>
                    <DialogDescription>
                        Update your transaction information.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <FieldGroup>
                        {/* Title */}
                        <Controller
                            name="title"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Transaction Title
                                    </FieldLabel>

                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Monthly Salary"
                                        aria-invalid={fieldState.invalid}
                                    />

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* Amount */}
                        <Controller
                            name="amount"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Amount (₹)
                                    </FieldLabel>

                                    <Input
                                        id={field.name}
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        ref={field.ref}
                                        name={field.name}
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

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* Type */}
                        <Controller
                            name="type"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Transaction Type
                                    </FieldLabel>

                                    <Select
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
                                            <SelectItem value="INCOME">
                                                Income
                                            </SelectItem>

                                            <SelectItem value="EXPENSE">
                                                Expense
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* Category */}
                        <Controller
                            name="category"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Category
                                    </FieldLabel>

                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Food, Salary, Shopping..."
                                        aria-invalid={fieldState.invalid}
                                    />

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Updating..." : "Save Changes"}
                        </Button>
                    </DialogFooter>
                </form>

            </DialogContent>
        </Dialog>
    );
}
