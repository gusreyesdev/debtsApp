import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Download } from "lucide-react";
import {
  getDebtStatusBadgeClasses,
  getDebtStatusLabel,
} from "../helpers/debt-ui.helper";
import { useDebts } from "../hooks/useDebts";
import { useAggregations } from "../hooks/useAggregations";
import { useExportDebts } from "../hooks/useExportDebts";
import { currencyFormatter } from "@/lib/currency-formatter";
import { InfinitySpin } from "react-loader-spinner";

type FilterStatus = "all" | "pending" | "paid";

const DebtsListPage = () => {
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");

  const { mutate: exportDebts } = useExportDebts();
  const { data: aggregations } = useAggregations();

  const { data: debts, isLoading } = useDebts({
    status: filterStatus === "all" ? undefined : filterStatus,
  });

  if (isLoading) {
    return <InfinitySpin color="#4fa94d" />;
  }

  const filteredDebts = debts?.filter((debt) => {
    if (filterStatus === "all") return true;
    if (filterStatus === "paid") return debt.isPaid;
    if (filterStatus === "pending") return !debt.isPaid;
    return true;
  });

  const handleExport = (format: "json" | "csv") => {
    exportDebts(
      {
        format,
        isPaid:
          filterStatus === "paid"
            ? true
            : filterStatus === "pending"
            ? false
            : undefined,
      },
      {
        onSuccess: () => {
          toast.success(`Deudas exportadas en formato ${format.toUpperCase()}`);
        },
        onError: (error) => {
          toast.error("Error al exportar deudas", {
            description:
              error instanceof Error ? error.message : "Error desconocido",
          });
        },
      }
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Mis Deudas</h1>
          <p className="text-gray-600 mt-1">
            Administra tus deudas pendientes y pagadas
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExport("json")}>
            <Download className="w-4 h-4 mr-2" />
            Exportar JSON
          </Button>
          <Button variant="outline" onClick={() => handleExport("csv")}>
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
          </Button>
          <Link to="/debts/new">
            <Button className="w-full sm:w-auto">Nueva Deuda</Button>
          </Link>
        </div>
      </div>

      {aggregations && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Total Deudas
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {aggregations.totalDebts}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">Pagadas</p>
                  <p className="text-xl font-bold text-green-600 mt-1">
                    {aggregations.totalPaid}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {currencyFormatter(aggregations.amountPaid)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Pendientes
                  </p>
                  <p className="text-xl font-bold text-yellow-600 mt-1">
                    {aggregations.totalPending}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {currencyFormatter(aggregations.amountPending)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        <Button
          variant={filterStatus === "all" ? "default" : "outline"}
          onClick={() => setFilterStatus("all")}
        >
          Todas
        </Button>
        <Button
          variant={filterStatus === "pending" ? "default" : "outline"}
          onClick={() => setFilterStatus("pending")}
        >
          Pendientes
        </Button>
        <Button
          variant={filterStatus === "paid" ? "default" : "outline"}
          onClick={() => setFilterStatus("paid")}
        >
          Pagadas
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDebts?.map((debt) => (
          <Card key={debt.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{debt.description}</CardTitle>
                  <CardDescription className="mt-1">
                    {new Date(debt.createdAt).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardDescription>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getDebtStatusBadgeClasses(
                    debt
                  )}`}
                >
                  {getDebtStatusLabel(debt)}
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-3xl font-bold text-gray-900">
                    {currencyFormatter(debt.amount)}
                  </p>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Acreedor:</span>
                    <span className="font-medium">
                      {debt.creditor?.name || "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Deudor:</span>
                    <span className="font-medium">
                      {debt.debtor?.name || "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <Link to={`/debts/${debt.id}`} className="w-full">
                <Button variant="outline" className="w-full">
                  Ver detalle
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DebtsListPage;
