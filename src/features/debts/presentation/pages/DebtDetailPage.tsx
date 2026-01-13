import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { CircleDollarSign, Receipt } from "lucide-react";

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
import {
  getDebtStatusBadgeClasses,
  getDebtStatusLabel,
} from "../helpers/debt-ui.helper";
import { useDebt } from "../hooks/useDebt";
import { useUpdateDebt } from "../hooks/useUpdateDebt";
import { useActivateDebt } from "../hooks/useActivateDebt";
import { useMarkAsPaid } from "../hooks/useMarkAsPaid";
import { useDeleteDebt } from "../hooks/useDeleteDebt";
import { useUsers } from "@/features/auth/presentation/hooks/useUsers";
import {
  updateDebtSchema,
  type UpdateDebtFormData,
} from "../schemas/debt-schemas";
import { currencyFormatter } from "@/lib/currency-formatter";
import { InfinitySpin } from "react-loader-spinner";
import { DebtFormLayout } from "../layouts/DebtFormLayout";

const DebtDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: debt, isLoading } = useDebt(id!);
  const { mutate: updateDebt } = useUpdateDebt();
  const { mutate: activateDebt } = useActivateDebt();
  const { mutate: markAsPaid } = useMarkAsPaid();
  const { mutate: deleteDebt } = useDeleteDebt();
  const { data: users, isLoading: loadingUsers } = useUsers({
    excludeMe: false,
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<UpdateDebtFormData>({
    resolver: zodResolver(updateDebtSchema),
    values: debt
      ? {
          amount: debt.amount,
          description: debt.description,
          creditorId: debt.creditorId,
        }
      : undefined,
  });

  const onSubmit = async (data: UpdateDebtFormData) => {
    if (!debt || !id) return;

    const updateData = {
      id,
      ...(data.amount !== debt.amount && { amount: data.amount }),
      ...(data.description !== debt.description && {
        description: data.description,
      }),
      ...(data.creditorId !== debt.creditorId && {
        creditorId: data.creditorId,
      }),
    };

    updateDebt(updateData, {
      onSuccess: () => {
        toast.success("Deuda actualizada exitosamente");
        navigate("/");
      },
      onError: (error) => {
        toast.error("Error al actualizar la deuda", {
          description: error.message,
        });
      },
    });
  };

  const handleActivate = () => {
    if (!id) return;

    activateDebt(id, {
      onSuccess: () => {
        toast.success("Deuda activada exitosamente");
      },
      onError: (error) => {
        toast.error("Error al activar la deuda", {
          description: error.message,
        });
      },
    });
  };

  const handleMarkAsPaid = () => {
    if (!id) return;

    markAsPaid(id, {
      onSuccess: () => {
        toast.success("Deuda marcada como pagada");
      },
      onError: (error) => {
        toast.error("Error al marcar como pagada", {
          description: error.message,
        });
      },
    });
  };

  const handleDelete = () => {
    if (!id) return;

    deleteDebt(id, {
      onSuccess: () => {
        toast.success("Deuda eliminada exitosamente");
        navigate("/");
      },
      onError: (error) => {
        toast.error("Error al eliminar la deuda", {
          description: error.message,
        });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <InfinitySpin color="#4fa94d" />
      </div>
    );
  }

  if (!debt) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500">Deuda no encontrada</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  console.log("🔍 DEBUG Debt Detail:", {
    myRole: debt.myRole,
    isActivated: debt.isActivated,
    isPaid: debt.isPaid,
    canBeActivated: debt.canBeActivated,
    canBePaid: debt.canBePaid,
    canBeModified: debt.canBeModified,
    canBeDeleted: debt.canBeDeleted,
  });

  console.log("🎨 Renderizando botones:", {
    "Activar visible?": debt.canBeActivated,
    "Pagar visible?": debt.canBePaid,
    "Eliminar visible?": debt.canBeDeleted,
  });

  return (
    <DebtFormLayout
      title="Detalle de Deuda"
      subtitle={
        debt.canBeModified
          ? "Edita o gestiona esta deuda"
          : "Visualiza esta deuda"
      }
      headerExtra={
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getDebtStatusBadgeClasses(
            debt
          )}`}
        >
          {getDebtStatusLabel(debt)}
        </span>
      }
    >
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Monto</p>
              <p className="text-2xl font-bold text-gray-900">
                {currencyFormatter(debt.amount)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Creada</p>
              <p className="text-lg font-medium">
                {new Date(debt.createdAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Acreedor</p>
              <p className="text-lg font-medium">{debt.creditor?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Deudor</p>
              <p className="text-lg font-medium">{debt.debtor?.name}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {debt.canBeModified && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Editar Deuda</CardTitle>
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
                      <p className="text-sm text-gray-500">Cargando usuarios</p>
                    ) : (
                      <Controller
                        name="creditorId"
                        defaultValue={debt.creditorId}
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
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={isSubmitting || !isDirty}
                >
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Acciones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {debt.canBeActivated && (
              <Button
                onClick={handleActivate}
                variant="outline"
                className="w-full justify-start"
              >
                <CircleDollarSign className="w-4 h-4 mr-2" />
                Activar Deuda
              </Button>
            )}

            {debt.canBePaid && (
              <Button
                onClick={handleMarkAsPaid}
                variant="outline"
                className="w-full justify-start"
              >
                <Receipt className="w-4 h-4 mr-2" />
                Marcar como Pagada
              </Button>
            )}

            {debt.canBeDeleted && (
              <Button
                onClick={handleDelete}
                variant="outline"
                className="w-full justify-start text-red-600"
              >
                Eliminar Deuda
              </Button>
            )}

            {!debt.canBeModified && !debt.canBeActivated && !debt.canBePaid && (
              <p className="text-sm text-gray-500 text-center py-4">
                No hay acciones disponibles para esta deuda
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </DebtFormLayout>
  );
};

export default DebtDetailPage;
