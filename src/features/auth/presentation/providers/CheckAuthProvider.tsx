import { type PropsWithChildren } from "react";
import { useCheckAuth } from "../hooks/useCheckAuth";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const CheckAuthProvider = ({ children }: PropsWithChildren) => {
  const { isLoading, isError, refetch } = useCheckAuth();

  if (isLoading) return <CustomFullScreenLoading />;

  if (isError) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Card className="w-96">
          <CardContent className="text-center py-12">
            <p className="text-red-600 mb-4">
              Error al verificar autenticación
            </p>
            <Button onClick={() => refetch()}>Reintentar</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return children;
};
