'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, Role } from '@/types';
import { clearSession } from '@/lib/auth';

interface NavItem {
  href: string;
  label: string;
  icon: string;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'ホーム', icon: '📊', roles: ['admin', 'staff'] },
  { href: '/employees', label: '従業員', icon: '👥', roles: ['admin', 'staff'] },
  { href: '/applications', label: '申請', icon: '📝', roles: ['admin', 'staff', 'driver'] },
  { href: '/audit', label: '監査出力', icon: '📋', roles: ['admin'] },
];

export default function BottomNav({ user }: { user: User }) {
  const pathname = usePathname();
  const router = useRouter();

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  const handleLogout = () => {
    clearSession();
    router.push('/');
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 flex md:hidden">
      {visibleItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-xs transition-colors ${
              isActive ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <span className="text-xl leading-none">{item.icon}</span>
            <span className="leading-tight">{item.label}</span>
            {isActive && <span className="absolute bottom-0 w-8 h-0.5 bg-blue-600 rounded-full" />}
          </Link>
        );
      })}
      <button
        onClick={handleLogout}
        className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-xs text-gray-500"
      >
        <span className="text-xl leading-none">🚪</span>
        <span className="leading-tight">ログアウト</span>
      </button>
    </nav>
  );
}
