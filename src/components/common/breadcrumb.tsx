import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface IBreadCrumbItem {
  href: string;
  title: string;
}
interface BreadCrumbProps {
  items: IBreadCrumbItem[];
}
export function BreadCrumb({ items }: BreadCrumbProps) {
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
