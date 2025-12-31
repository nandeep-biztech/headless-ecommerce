import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <div className="border-t border-b bg-lightbg">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol className="flex items-center py-2">
            {items.map((item, index) => (
              <li key={item.label} className="flex items-center">
                {item.href ? (
                  <Link
                    href={item.href}
                    title={item.label}
                    className="text-lightgray text-sm hover:text-primary"
                    prefetch={true}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-sm">{item.label}</span>
                )}
                {index < items.length - 1 && (
                  <span className="mx-1.5 text-lightgray text-sm">/</span>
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
