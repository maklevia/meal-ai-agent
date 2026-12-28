import { Link } from '@tanstack/react-router';
import { Refrigerator, ShoppingCart, type LucideIcon } from 'lucide-react';
import { MAIN_NAV, ROUTES } from 'src/app/nav';
import { UI_LABELS } from 'src/components/constants';

const NAV_ICONS: Record<(typeof MAIN_NAV)[number]['to'], LucideIcon> = {
  [ROUTES.pantry]: Refrigerator,
  [ROUTES.shoppingList]: ShoppingCart,
};

export function SidebarNav() {
  return (
    <nav aria-label={UI_LABELS.mainNav} className='flex flex-col gap-0.5 px-3'>
      {MAIN_NAV.map((item) => {
        const Icon = NAV_ICONS[item.to];
        return (
          <Link
            key={item.to}
            to={item.to}
            className='flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium hover:bg-muted
            aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground aria-[current=page]:font-semibold'
          >
            <Icon className='size-5' /> {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
