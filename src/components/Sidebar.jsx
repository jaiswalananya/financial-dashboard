import { LayoutDashboard, MoonStar, PanelLeftClose, PanelLeftOpen, ReceiptText, Sparkles, SunMedium } from 'lucide-react'
import { navItems } from '../data/seed'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { Dropdown } from './ui/Dropdown'

const navIcons = {
  overview: LayoutDashboard,
  transactions: ReceiptText,
  insights: Sparkles,
}

export function Sidebar({
  activeSection,
  onNavigate,
  collapsed,
  onToggleCollapsed,
  theme,
  onToggleTheme,
  role,
  onRoleChange,
  isSidebarOpen,
  setIsSidebarOpen,
}) {
  const roleOptions = [
    { value: 'viewer', label: 'Viewer' },
    { value: 'admin', label: 'Admin' },
  ]

  const sidebarContent = (
    <Card
      className={`h-full w-full min-h-0 overflow-y-auto rounded-none bg-gradient-to-br from-white via-blue-50 to-blue-100 px-3 py-4 shadow-lg backdrop-blur-lg transition-all duration-300 ease-in-out lg:rounded-2xl dark:border-r dark:border-white/10 dark:bg-[#020617] dark:shadow-[0_10px_40px_rgba(0,0,0,0.72)] ${
        collapsed ? 'flex w-full flex-col items-center' : 'flex w-full flex-col'
      }`}
    >
      <div className={`flex min-h-0 py-1 ${collapsed ? 'w-full flex-col items-center gap-4' : 'flex-col gap-4'}`}>
        <div className={`w-full ${collapsed ? 'flex flex-col items-center gap-4' : 'flex items-center justify-between px-3'}`}>
          <div className={`flex min-h-[44px] ${collapsed ? 'justify-center' : 'items-center gap-3'}`}>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-sm">
              <LayoutDashboard size={20} />
            </div>
            {collapsed ? null : (
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold text-gray-900 dark:text-white">Zorvyn</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">Premium finance cockpit</p>
              </div>
            )}
          </div>
          <button
            onClick={onToggleCollapsed}
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gray-500 transition-all duration-200 hover:bg-white/20 hover:text-gray-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white lg:flex"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>

        {collapsed ? null : (
          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-3 backdrop-blur dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500 dark:text-slate-400">Portfolio pulse</p>
            <p className="mt-3 font-display text-3xl font-semibold text-gray-900 dark:text-white">$24.8k</p>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-500 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
              <span>Runway</span>
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">+18.2%</span>
            </div>
          </div>
        )}

        <nav className={`mt-2 flex w-full flex-col overflow-hidden ${collapsed ? 'items-center gap-3' : 'gap-3'}`}>
          {navItems.map((item) => {
            const Icon = navIcons[item.id]
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                }}
                className={`group relative h-12 w-full overflow-hidden rounded-xl transition-all duration-300 ease-in-out ${
                  active
                    ? 'bg-blue-50 text-blue-600 shadow-sm dark:bg-white/10 dark:text-white'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                <div className={`flex h-full w-full ${collapsed ? 'items-center justify-center px-0' : 'items-center gap-3 px-3'}`}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Icon
                      size={18}
                      className={active ? 'text-blue-600 dark:text-white' : 'text-gray-500 dark:text-slate-400'}
                    />
                  </div>
                  {collapsed ? null : <span className="truncate text-sm font-medium">{item.label}</span>}
                </div>
                {collapsed ? (
                  <span className="pointer-events-none absolute left-full ml-3 -translate-x-1 whitespace-nowrap rounded-md bg-[#020617] px-3 py-1.5 text-xs text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                    {item.label}
                  </span>
                ) : null}
              </button>
            )
          })}
        </nav>

        <div className={`mt-auto flex w-full flex-col ${collapsed ? 'items-center gap-4 pt-4' : 'gap-4 pt-6'}`}>
          {collapsed ? null : (
            <>
              <div className="w-full rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-3 backdrop-blur dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-gray-500 dark:text-slate-400">
                  Role
                </label>
                <Dropdown
                  value={role}
                  options={roleOptions}
                  onChange={onRoleChange}
                  buttonClassName="bg-white/80 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:border-white/10 dark:text-white"
                  menuClassName="dark:bg-[rgba(2,6,23,0.96)]"
                />
              </div>
              <Button
                variant="ghost"
                className="w-full justify-between rounded-xl border border-gray-200 bg-white/80 text-gray-900 transition-all duration-200 hover:scale-[1.02] hover:bg-gray-100 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-200 dark:hover:bg-[#0f172a]"
                onClick={onToggleTheme}
              >
                <span>{theme === 'dark' ? 'Switch to light' : 'Switch to dark'}</span>
                {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
              </Button>
            </>
          )}

          {collapsed ? (
            <button
              onClick={onToggleTheme}
              className="group relative flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white/80 text-gray-500 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-gray-100 hover:text-gray-900 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300 dark:hover:bg-[#0f172a] dark:hover:text-white"
              aria-label="Toggle theme"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl">
                {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
              </div>
              <span className="pointer-events-none absolute left-full ml-3 -translate-x-1 whitespace-nowrap rounded-md bg-[#020617] px-3 py-1.5 text-xs text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                {theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </Card>
  )

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen w-64 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:fixed lg:top-6 lg:left-6 lg:h-[calc(100vh-3rem)] lg:translate-x-0 ${
        collapsed ? 'lg:w-20' : 'lg:w-64'
      }`}
    >
      <div className="h-full min-h-0">{sidebarContent}</div>
    </aside>
  )
}
