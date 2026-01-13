import type { PropsWithChildren } from "react";
import { AppHeader } from "../custom/AppHeader";

export const AppLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader />
      <main>{children}</main>
    </div>
  );
};
