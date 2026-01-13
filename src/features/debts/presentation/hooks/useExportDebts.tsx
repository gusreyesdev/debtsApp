import { useMutation } from "@tanstack/react-query";
import { debtsApi } from "@/config/api/debtsApi";

interface ExportDebtsParams {
  format?: "json" | "csv";
  isPaid?: boolean;
}

const exportDebts = async (params: ExportDebtsParams): Promise<void> => {
  const queryParams = new URLSearchParams();

  if (params.format) {
    queryParams.append("format", params.format);
  }

  if (params.isPaid !== undefined) {
    queryParams.append("isPaid", params.isPaid.toString());
  }

  const response = await debtsApi.get(
    `/debts/export?${queryParams.toString()}`,
    {
      responseType: "blob",
    }
  );

  const blob = new Blob([response.data], {
    type: params.format === "csv" ? "text/csv" : "application/json",
  });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `my-debts-${Date.now()}.${params.format || "json"}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const useExportDebts = () => {
  return useMutation({
    mutationFn: (params: ExportDebtsParams) => exportDebts(params),
  });
};
