import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export function Breadcrumbs({ items, variant = 'light' }: BreadcrumbsProps) {
  const textClass = variant === 'dark' ? 'text-[#D0DEEC]' : 'text-[#546375]';
  const activeClass = variant === 'dark' ? 'text-white font-semibold' : 'text-[#162235] font-semibold';
  const hoverClass = variant === 'dark' ? 'hover:text-white' : 'hover:text-[#365E84]';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs ${textClass}`}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className={`transition-colors ${hoverClass}`}>
                  {item.label}
                </Link>
              ) : (
                <span className={activeClass} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
