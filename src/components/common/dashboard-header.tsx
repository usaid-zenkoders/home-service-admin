interface IDashboardHeaderProps {
  title: string;
  subText?: string;
}
const DashboardHeader = ({ title, subText }: IDashboardHeaderProps) => {
  return (
    <div className="space-y-1 mt-4">
      <h1 className="text-2xl  md:text-3xl font-medium">{title}</h1>
      {subText && (
        <p className="text-foreground-light sm:text-lg text-md">{subText}</p>
      )}
    </div>
  );
};

export default DashboardHeader;
