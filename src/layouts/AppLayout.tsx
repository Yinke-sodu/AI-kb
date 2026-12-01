import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import type { SidebarKey } from "../types";

function getActiveKey(pathname: string): SidebarKey {
  if (pathname.startsWith("/chat")) return "qa";
  if (pathname.startsWith("/model")) return "model";
  if (pathname.startsWith("/kb")) return "knowledge";
  if (pathname.startsWith("/overview") || pathname === "/") return "knowledge";
  return "knowledge";
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const activeKey = getActiveKey(location.pathname);
  // /model 页面里 "知识库" 菜单也高亮（Figma 设计如此）
  const menuActive = activeKey === "model" ? "knowledge" : activeKey;
  const modelActive = activeKey === "model";

  return (
    <div className="flex w-full min-h-screen" style={{ background: "#FFFFFF" }}>
      <Sidebar activeKey={menuActive} modelActive={modelActive} />
      <main className="flex-1 min-w-0 overflow-auto">{children}</main>
    </div>
  );
}
