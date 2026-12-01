import { NavLink } from "react-router-dom";
import { Settings, ChevronRight, Search, Trash2 } from "lucide-react";

interface Props {
  activeKey: string;
  modelActive?: boolean;
}

export default function Sidebar({ activeKey, modelActive }: Props) {
  // sidebar (0,0) 260x965 bg=#F4F4F7 padding 24,12,16,12
  return (
    <aside
      style={{
        width: 260,
        flexShrink: 0,
        height: "100vh",
        position: "sticky",
        top: 0,
        background: "#F4F4F7",
        paddingTop: 24,
        paddingRight: 12,
        paddingBottom: 16,
        paddingLeft: 12,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* brand-header (12,24) 236x32 HORIZONTAL */}
      <div
        style={{
          height: 32,
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Frame 86 122x32 */}
        <div style={{ width: 122, display: "flex", alignItems: "center", gap: 8 }}>
          {/* image 1 32x32 紫色图标 */}
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "#4F46E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.09 8.26L20 9.27L15.5 13.14L16.91 19.02L12 15.77L7.09 19.02L8.5 13.14L4 9.27L9.91 8.26L12 2Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
          {/* "本地知识库" 16px w600 #0F172A */}
          <span
            style={{
              fontFamily: '"PingFang SC", system-ui',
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
        {/* "v1.0.88" 11px w400 #CFCFD5 */}
        <span
          style={{
            marginLeft: "auto",
            fontFamily: '"PingFang SC", system-ui',
            fontSize: 11,
            fontWeight: 400,
            color: "#CFCFD5",
            lineHeight: "15.4px",
          }}
        >
          v1.0.88
        </span>
      </div>

      {/* Frame 87 (12,88) 236x299 VERTICAL */}
      <div
        style={{
          marginTop: 12,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* 导航项目 搜索框 (12,88) 236x40 bg=#FFFFFF r=8 padding 0,4,0,8 */}
        <div
          style={{
            height: 40,
            background: "#FFFFFF",
            borderRadius: 8,
            paddingTop: 0,
            paddingRight: 4,
            paddingBottom: 0,
            paddingLeft: 8,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Search size={20} stroke="#171719" strokeWidth={1.25} />
          <span
            style={{
              fontFamily: '"PingFang SC", system-ui',
              fontSize: 14,
              fontWeight: 400,
              color: "#A4A3AA",
              lineHeight: "20.3px",
            }}
          >
            检索问题
          </span>
        </div>

        {/* menu-section (12,136) 236x81 VERTICAL gap=1? */}
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
          {/* sidebar-item-知识库检索 (236x40) 选中态 */}
          <NavLink to="/chat" className="block">
            <MenuItem
              label="知识问答"
              icon={<MessageIcon />}
              active={activeKey === "qa"}
            />
          </NavLink>

          {/* sidebar-item-知识库 (236x40) 带展开指示 */}
          <NavLink to="/overview" className="block">
            <MenuItem
              label="知识库"
              icon={<DatabaseIcon />}
              active={activeKey === "knowledge"}
              hasChevron
            />
          </NavLink>
        </div>

        {/* Frame 41 项目区 */}
        <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Component 37 项目 header 40px */}
          <div
            style={{
              height: 40,
              paddingTop: 0,
              paddingRight: 9,
              paddingBottom: 0,
              paddingLeft: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: '"PingFang SC", system-ui',
                fontSize: 12,
                fontWeight: 400,
                color: "#A4A3AA",
                lineHeight: "17.4px",
              }}
            >
              项目
            </span>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 4,
                padding: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Trash2 size={16} stroke="#CFCFD5" strokeWidth={1.5} />
            </div>
          </div>

          {/* Frame 40 3 个项目条目 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              "AI大模型是什么，能帮我们干什么？",
              "本地知识库快速入门指南",
              "如何用好向量检索技术",
            ].map((name) => (
              <ProjectItem key={name} name={name} />
            ))}
          </div>
        </div>
      </div>

      {/* spacer */}
      <div style={{ flex: 1, minHeight: 100 }} />

      {/* 关于区域 (12,899) 236x50 paddingTop 10 */}
      <div style={{ paddingTop: 10 }}>
        <NavLink to="/model" className="block">
          <div
            style={{
              height: 40,
              paddingTop: 0,
              paddingRight: 9,
              paddingBottom: 0,
              paddingLeft: 9,
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
            }}
          >
            {/* settings icon 16x16 */}
            <Settings size={16} strokeWidth={1.5} color="#919191" />
            <span
              style={{
                fontFamily: '"PingFang SC", system-ui',
                fontSize: 14,
                fontWeight: 400,
                color: modelActive ? "#4F46E5" : "#919191",
                lineHeight: "20.3px",
              }}
            >
              模型设置
            </span>
            {/* chevron-right 15x15 */}
            <div style={{ marginLeft: "auto", width: 15, height: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronRight size={15} strokeWidth={1.5} color="#262626" />
            </div>
          </div>
        </NavLink>
      </div>
    </aside>
  );
}

function MenuItem({
  label,
  icon,
  active,
  hasChevron,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  hasChevron?: boolean;
}) {
  return (
    <div
      style={{
        height: 40,
        background: active ? "#FFFFFF" : "transparent",
        borderRadius: 8,
        paddingTop: 10,
        paddingRight: 14,
        paddingBottom: 10,
        paddingLeft: 14,
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
        transition: "background 0.15s",
      }}
    >
      <div style={{ width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {icon}
      </div>
      <span
        style={{
          fontFamily: '"PingFang SC", system-ui',
          fontSize: 14,
          fontWeight: 500,
          color: "#171719",
          lineHeight: "19.6px",
        }}
      >
        {label}
      </span>
      {hasChevron && (
        <div style={{ marginLeft: "auto", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ChevronRight size={14} strokeWidth={1.5} color="#5D5C61" />
        </div>
      )}
    </div>
  );
}

function ProjectItem({ name }: { name: string }) {
  return (
    <div
      style={{
        height: 40,
        borderRadius: 8,
        paddingTop: 0,
        paddingRight: 4,
        paddingBottom: 0,
        paddingLeft: 9,
        display: "flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      {/* Markdown 文件图标 20x20 */}
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 4,
          background: "#FFFFFF",
          border: "1px solid #E6E6EA",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span style={{ fontFamily: "monospace", fontSize: 8, fontWeight: 700, color: "#5D5C61" }}>MD</span>
      </div>
      <span
        style={{
          fontFamily: '"PingFang SC", system-ui',
          fontSize: 14,
          fontWeight: 400,
          color: "#5D5C61",
          lineHeight: "20.3px",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          flex: 1,
        }}
      >
        {name}
      </span>
      {/* trash 32x32 */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 4,
          padding: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          cursor: "pointer",
        }}
      >
        <Trash2 size={16} stroke="#CFCFD5" strokeWidth={1.5} />
      </div>
    </div>
  );
}

function MessageIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M1.5 3.5C1.5 2.39 2.39 1.5 3.5 1.5H11.5C12.61 1.5 13.5 2.39 13.5 3.5V8.5C13.5 9.61 12.61 10.5 11.5 10.5H7L4.5 13V10.5C2.84 10.5 1.5 9.16 1.5 7.5V3.5Z" stroke="#171719" strokeWidth="1.25" strokeLinejoin="round"/>
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <ellipse cx="9" cy="4" rx="7" ry="2.5" stroke="#171719" strokeWidth="1.25"/>
      <path d="M2 4V14C2 15.1 5.13 16 9 16C12.87 16 16 15.1 16 14V4" stroke="#171719" strokeWidth="1.25"/>
      <path d="M2 9C2 10.1 5.13 11 9 11C12.87 11 16 10.1 16 9" stroke="#171719" strokeWidth="1.25"/>
    </svg>
  );
}
