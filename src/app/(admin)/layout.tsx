export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-zinc-100 dark:bg-zinc-900">
      {/* Admin Sidebar Placeholder */}
      <aside className="w-64 bg-white dark:bg-zinc-950 border-r p-4 hidden md:block">
        <div className="font-bold mb-8">Admin Dashboard</div>
        <nav className="flex flex-col gap-2">
          <a href="/dashboard" className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Overview</a>
          <a href="/projects" className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Projects</a>
          <a href="/guestbook" className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Guestbook</a>
        </nav>
      </aside>
      
      <div className="flex-1 flex flex-col">
        {/* Admin Header Placeholder */}
        <header className="h-16 bg-white dark:bg-zinc-950 border-b flex items-center px-4 justify-between">
          <div className="md:hidden font-bold">Admin</div>
          <div>User Menu</div>
        </header>

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
