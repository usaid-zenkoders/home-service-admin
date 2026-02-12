import { Skeleton } from "../ui/skeleton";

interface IDashboardHeaderProps {
  title: string;
  subText?: string;
  className?: string;
  isLoading?: boolean;
}
const DashboardHeader = ({
  title,
  subText,
  className,
  isLoading,
}: IDashboardHeaderProps) => {
  return (
    <div className={`space-y-1 ${className}`}>
      {isLoading ? (
        <Skeleton className="w-22 h-5  rounded-sm" />
      ) : (
        <h1 className="text-2xl  md:text-3xl font-medium">{title}</h1>
      )}
      {subText && (
        <p className="text-foreground-light sm:text-lg text-md">{subText}</p>
      )}
    </div>
  );
};

export default DashboardHeader;
