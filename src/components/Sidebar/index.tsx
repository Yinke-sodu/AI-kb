import { NavLink } from "react-router-dom";
import { BookOpen, ChevronRight, Plus, Settings } from "lucide-react";
import kbIcon from "../../assets/kb-icon.png";
import projectIcon from "../../assets/project-icon.png";

interface Props {
  activeKey: string;
  modelActive?: boolean;
}

const projects: string[] = [];

export default function Sidebar({ activeKey, modelActive }: Props) {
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
      {/* brand-header */}
      <div style={{ height: 32, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={kbIcon} alt="" width={32} height={32} />
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#0F172A",
              lineHeight: "22.4px",
              whiteSpace: "nowrap",
            }}
          >
            本地知识库
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 400,
            color: "#CFCFD5",
            lineHeight: "15.4px",
            whiteSpace: "nowrap",
          }}
        >
          v1.0.88
        </span>
      </div>

      {/* Frame 87 */}
      <div
        style={{
          marginTop: 32,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {/* menu-section */}
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <NavLink to="/chat" style={{ display: "block" }}>
            <div style={itemStyle(activeKey === "qa")}>
              <ChatIcon />
              <span style={itemTextStyle}>知识问答</span>
            </div>
          </NavLink>

          <NavLink to="/overview" style={{ display: "block" }}>
            <div style={itemStyle(activeKey === "knowledge")}>
              <BookOpen size={18} strokeWidth={1.25} color="#181819" />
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

        {/* Frame 41 项目区 */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              height: 40,
              paddingLeft: 9,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: "#A4A3AA",
                lineHeight: "17.4px",
              }}
            >
              项目
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {projects.map((name, index) => (
              <div
                key={index}
                style={{
                  height: 40,
                  borderRadius: 8,
                  paddingLeft: 9,
                  paddingRight: 4,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, minWidth: 0 }}>
                  <img src={projectIcon} alt="" width={20} height={20} />
                  <span
                    style={{
                      width: 167,
                      fontSize: 14,
                      fontWeight: 400,
                      color: "#5D5C61",
                      lineHeight: "20.3px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 16 }} />

      {/* 关于区域 */}
      <div style={{ paddingTop: 10 }}>
        <NavLink to="/model" style={{ display: "block" }}>
          <div
            style={{
              height: 40,
              paddingLeft: 9,
              paddingRight: 9,
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
            }}
          >
            <Settings size={16} strokeWidth={1.6} color="#919191" />
            <span
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: modelActive ? "#4F46E5" : "#919191",
                lineHeight: "20.3px",
              }}
            >
              模型设置
            </span>
            <span
              style={{
                marginLeft: "auto",
                width: 15,
                height: 15,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronRight size={15} strokeWidth={1.5} color="#262626" />
            </span>
          </div>
        </NavLink>
      </div>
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

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M2 4C2 3.17 2.67 2.5 3.5 2.5H11C11.83 2.5 12.5 3.17 12.5 4V7.5C12.5 8.33 11.83 9 11 9H6.5L4.5 11V9H3.5C2.67 9 2 8.33 2 7.5V4Z"
        stroke="#000000"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 11.5C6.5 10.67 7.17 10 8 10H14.5C15.33 10 16 10.67 16 11.5V14C16 14.83 15.33 15.5 14.5 15.5H12.5L10.5 17V15.5H8C7.17 15.5 6.5 14.83 6.5 14V11.5Z"
        stroke="#000000"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
