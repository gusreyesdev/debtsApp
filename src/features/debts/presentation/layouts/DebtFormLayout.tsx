import type { PropsWithChildren } from "react";

interface DebtFormLayoutProps extends PropsWithChildren {
  title: string;
  subtitle: string;
  headerExtra?: React.ReactNode;
}

export const DebtFormLayout = ({
  title,
  subtitle,
  headerExtra,
  children,
}: DebtFormLayoutProps) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-600 mt-1">{subtitle}</p>
        </div>
        {headerExtra}
      </div>
      {children}
    </div>
  );
};
