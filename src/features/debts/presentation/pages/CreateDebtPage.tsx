import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Field, FieldLabel, FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateDebt } from "../hooks/useCreateDebt";
import { useUsers } from "@/features/auth/presentation/hooks/useUsers";
import {
  createDebtSchema,
  type CreateDebtFormData,
} from "../schemas/debt-schemas";
import { DebtFormLayout } from "../layouts/DebtFormLayout";

const CreateDebtPage = () => {
  const navigate = useNavigate();
  const { mutate: createDebt } = useCreateDebt();
  const { data: users, isLoading: loadingUsers } = useUsers({
    excludeMe: true,
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateDebtFormData>({
    resolver: zodResolver(createDebtSchema),
    defaultValues: {
      amount: 0,
      creditorId: "",
    },
  });

  const onSubmit = async (data: CreateDebtFormData) => {
    createDebt(data, {
      onSuccess: () => {
        toast.success("Deuda creada exitosamente");
        navigate("/");
      },
      onError: (error) => {
        toast.error("Error al crear la deuda", {
          description: error.message,
        });
      },
    });
  };

  return (
    <DebtFormLayout title="Nueva Deuda" subtitle="Registra una nueva deuda">
      <Card>
        <CardHeader>
          <CardTitle>Información de la deuda</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="description">Descripción</FieldLabel>
                  <Input
                    id="description"
                    type="text"
                    placeholder="Ej: Préstamo para..."
                    {...register("description")}
                    aria-invalid={!!errors.description}
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.description.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="amount">Monto (USD)</FieldLabel>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0"
                    {...register("amount", { valueAsNumber: true })}
                    aria-invalid={!!errors.amount}
                  />
                  {errors.amount && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.amount.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="creditorId">
                    Acreedor (a quien le debo)
                  </FieldLabel>
                  {loadingUsers ? (
                    <p className="text-sm text-gray-500">
                      Cargando usuarios...
                    </p>
                  ) : (
                    <Controller
                      name="creditorId"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="creditorId"
                            aria-invalid={!!errors.creditorId}
                            className="w-full"
                          >
                            <SelectValue placeholder="Selecciona un acreedor" />
                          </SelectTrigger>
                          <SelectContent>
                            {users?.map((user) => (
                              <SelectItem key={user.id} value={user.id}>
                                {user.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  )}
                  {errors.creditorId && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.creditorId.message}
                    </p>
                  )}
                </Field>
              </FieldGroup>
            </FieldSet>

            <div className="flex gap-4 pt-6">
              <Link to="/" className="flex-1">
                <Button type="button" variant="outline" className="w-full">
                  Cancelar
                </Button>
              </Link>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                Crear Deuda
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </DebtFormLayout>
  );
};

export default CreateDebtPage;
