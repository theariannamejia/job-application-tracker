interface StatCardProps {
  title: string;
  value?: string | number;
  children?: React.ReactNode;
}

export default function StatCard({
  title,
  value,
  children,
}: StatCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </h3>

      {value !== undefined && (
            <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">
                {value}
            </p>
        )}

      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}