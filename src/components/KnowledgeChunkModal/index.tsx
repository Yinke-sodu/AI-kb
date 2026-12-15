import { useState } from "react";
import { Folder, X } from "lucide-react";

// 精确还原 Figma node 3716:9610
export default function KnowledgeChunkModal({
  open,
  title,
  content,
  onClose,
  onOpenFolder,
}: {
  open: boolean;
  title: string;
  content: string;
  onClose: () => void;
  onOpenFolder?: () => void;
}) {
  const [primaryHover, setPrimaryHover] = useState(false);

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0, 0, 0, 0.2)",
        backdropFilter: "blur(32px)",
        WebkitBackdropFilter: "blur(32px)",
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          width: 640,
          height: 607,
          maxHeight: "calc(100vh - 64px)",
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          background: "#ffffff",
          border: "1px solid #f4f4f7",
          borderRadius: 16,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HeaderArea */}
        <div
          style={{
            height: 44,
            paddingBottom: 16,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 12,
            borderBottom: "1px solid #f4f4f7",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 500,
              lineHeight: "22.4px",
              color: "#1e293b",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </span>
          <button
            type="button"
            aria-label="关闭"
            onClick={onClose}
            style={{
              width: 28,
              height: 28,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#f1f5f9",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            <X size={14} strokeWidth={1.2} color="#000000" />
          </button>
        </div>

        {/* 摘要 + 切片内容 */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 500,
              lineHeight: "18.2px",
              color: "#1e293b",
              flexShrink: 0,
            }}
          >
            摘要
          </span>
          <div
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              fontSize: 14,
              fontWeight: 400,
              lineHeight: "22px",
              color: "#1e293b",
              whiteSpace: "pre-wrap",
            }}
          >
            {content}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            paddingTop: 16,
            borderTop: "1px solid #f4f4f7",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{
              height: 32,
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#ffffff",
              border: "1px solid #f4f4f7",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              lineHeight: "15.6px",
              color: "#0f172a",
            }}
          >
            关闭
          </button>
          <button
            type="button"
            onClick={onOpenFolder}
            onMouseEnter={() => setPrimaryHover(true)}
            onMouseLeave={() => setPrimaryHover(false)}
            style={{
              height: 33,
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              background: primaryHover ? "#3f38b7" : "#4f46e5",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500,
              lineHeight: "16.8px",
              color: "#ffffff",
              transition: "background-color 0.15s ease",
            }}
          >
            <Folder size={14} strokeWidth={1.17} color="#ffffff" />
            打开所在目录
          </button>
        </div>
      </div>
    </div>
  );
}
