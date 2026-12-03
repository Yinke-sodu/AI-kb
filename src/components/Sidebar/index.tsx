import { NavLink } from "react-router-dom";
import { Plus } from "lucide-react";
import kbMenuIcon from "../../assets/kb-menu-icon.png";

interface Props {
  activeKey: string;
}

export default function Sidebar({ activeKey }: Props) {
  return (
    <aside
      style={{
        width: 260,
        flexShrink: 0,
        height: "100vh",
        position: "sticky",
        top: 0,
        background: "#F4F4F7",
        borderRight: "1px solid #E2E8F0",
        paddingTop: 24,
        paddingRight: 12,
        paddingBottom: 16,
        paddingLeft: 12,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Frame 87 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {/* menu-section */}
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <NavLink to="/overview" style={{ display: "block" }}>
            <div style={itemStyle(activeKey === "knowledge")}>
              <img src={kbMenuIcon} alt="" width={18} height={18} />
              <span style={itemTextStyle}>知识库</span>
              <span
                style={{
                  marginLeft: "auto",
                  width: 18,
                  height: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Plus size={18} strokeWidth={1.5} color="#a4a3aa" />
              </span>
            </div>
          </NavLink>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 16 }} />
    </aside>
  );
}

function itemStyle(active: boolean): React.CSSProperties {
  return {
    height: 40,
    background: active ? "#FFFFFF" : "transparent",
    borderRadius: 8,
    padding: "10px 14px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
    transition: "background 0.15s",
  };
}

const itemTextStyle: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 500,
  color: "#181819",
  lineHeight: "19.6px",
};
