import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { NAV } from '@/components/Layout';
import { PageHeader } from '@/components/ui';

export function More() {
  const items = NAV.filter((n) => !n.mobile);
  return (
    <div>
      <PageHeader title="Все разделы" />
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        {items.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60">
            <Icon size={20} className="text-brand-600 dark:text-brand-400" />
            <span className="flex-1 font-medium">{label}</span>
            <ChevronRight size={18} className="text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  );
}
