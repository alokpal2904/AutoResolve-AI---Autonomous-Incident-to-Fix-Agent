import { Outlet } from "react-router";
import { Sidebar } from "../navigation/sidebar";
import { Header } from "../navigation/header";

export function RootLayout() {
  return (
    <div className="flex h-screen bg-[#0d1117] text-[#e6edf3] overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
