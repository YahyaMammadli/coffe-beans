
import { AdminSectionProvider } from "@/components/pages/admin/admin-section";
import { Aside } from "@/components/pages/admin/components/aside";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark min-h-svh bg-background text-foreground">
      <SidebarProvider>
        <AdminSectionProvider>
          <Aside />
          <main className="min-h-svh flex-1 bg-background">
            <SidebarTrigger />
            {children}
          </main>
        </AdminSectionProvider>
      </SidebarProvider>
    </div>
  );
}