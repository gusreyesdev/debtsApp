import type { PropsWithChildren } from "react";
import { Card } from "@/components/ui/card";

interface AuthLayoutProps extends PropsWithChildren {
  title: string;
  subtitle: string;
}

export const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md p-8 my-8">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
        </div>
        {children}
      </Card>
    </div>
  );
};
