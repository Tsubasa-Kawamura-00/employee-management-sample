'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, Role } from '@/types';
import { clearSession, getRoleLabel } from '@/lib/auth';

interface NavItem {
  href: string;
  label: string;
  icon: string;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'ダッシュボード', icon: '📊', roles: ['admin', 'staff'] },
  { href: '/employees', label: '従業員一覧', icon: '👥', roles: ['admin', 'staff'] },
  { href: '/applications', label: '申請フォーム', icon: '📝', roles: ['admin', 'staff', 'driver'] },
  { href: '/audit', label: '監査出力', icon: '📋', roles: ['admin'] },
];

export default function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearSession();
    router.push('/');
  };

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  return (
    <aside className="w-64 bg-blue-900 text-white flex flex-col h-full shrink-0">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🚛</span>
          <div>
            <p className="font-bold text-sm leading-tight">従業員情報 管理ソフト</p>
            <p className="text-blue-300 text-xs">Employee Management</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-6 py-4 border-b border-blue-800 bg-blue-800/40">
        <p className="text-xs text-blue-300 mb-0.5">ログイン中</p>
        <p className="font-semibold text-sm">{user.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="bg-blue-600 text-blue-100 text-xs px-2 py-0.5 rounded-full">
            {getRoleLabel(user.role)}
          </span>
          <span className="text-blue-300 text-xs">{user.branch}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {visibleItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-blue-200 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-blue-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-300 hover:bg-blue-800 hover:text-white transition-colors"
        >
          <span className="text-lg">🚪</span>
          ログアウト
        </button>
      </div>
    </aside>
  );
}
