import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb";
import { Skeleton } from "../ui/skeleton";

export interface IBreadCrumbItem {
  href: string;
  title: string;
}
interface BreadCrumbProps {
  items: IBreadCrumbItem[];
  isLoading?: boolean;
}
export function BreadCrumb({ items, isLoading }: BreadCrumbProps) {
  if (isLoading) return <Skeleton className="w-40 h-4 rounded-sm" />;
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items?.map(({ href, title }, index) => (
          <div key={index} className="flex items-center gap-2">
            <BreadcrumbItem>
              <BreadcrumbLink
                href={href}
                className={`${index === items.length - 1 ? "text-black font-medium" : "text-grey-50"} text-base`}
              >
                {title}
              </BreadcrumbLink>
            </BreadcrumbItem>
            {index !== items.length - 1 && <BreadcrumbSeparator />}
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
