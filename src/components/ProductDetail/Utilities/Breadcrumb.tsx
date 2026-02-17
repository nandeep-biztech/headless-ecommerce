import React from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  breadcrumbWrapperClassName?: string;
  breadcrumbItemClassName?: string;
  breadcrumbLinkClassName?: string;
  breadcrumbSeparatorClassName?: string;
  breadcrumbSeparator?: React.ReactNode;
}

interface BreadcrumbProps {
  LinkComponent: React.ComponentType<any>;
  items: BreadcrumbItem[];
  breadcrumbWrapperClassName?: string;
  breadcrumbItemClassName?: string;
  breadcrumbLinkClassName?: string;
  breadcrumbSeparatorClassName?: string;
  breadcrumbSeparator?: React.ReactNode;
}

const Breadcrumb = ({
  items,
  LinkComponent,
  breadcrumbWrapperClassName = "border-t border-b bg-lightbg mb-[40px] xl:mb-[54px] 2xl:mb-[70px]",
  breadcrumbItemClassName = "flex items-center",
  breadcrumbLinkClassName = "text-lightgray text-sm hover:text-primary",
  breadcrumbSeparatorClassName = "mx-1.5 text-lightgray text-sm",
  breadcrumbSeparator = "/",
}: BreadcrumbProps) => {
  return (
    <div className={breadcrumbWrapperClassName}>
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol className="flex items-center py-2">
            {items.map((item, index) => (
              <li key={item.label} className={breadcrumbItemClassName}>
                {item.href ? (
                  <LinkComponent
                    href={item.href}
                    title={item.label}
                    className={breadcrumbLinkClassName}
                    prefetch={true}
                  >
                    {item.label}
                  </LinkComponent>
                ) : (
                  <span className={breadcrumbItemClassName}>{item.label}</span>
                )}
                {index < items.length - 1 && (
                  <span className={breadcrumbSeparatorClassName}>
                    {breadcrumbSeparator}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;
