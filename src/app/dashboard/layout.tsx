import { SidebarTrigger, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/dashboard/components/AppSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <AppSidebar />
        <main className="flex-1 overflow-y-auto">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger variant="outline" size="icon" />
          </header>
          <div className="p-8">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
