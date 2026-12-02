import { Folder, X } from "lucide-react";

export interface PreviewFile {
  name: string;
  text: string;
  /** 图片文件的 dataURL */
  preview?: string;
}

export default function FilePreviewDrawer({
  file,
  onClose,
}: {
  file: PreviewFile | null;
  onClose: () => void;
}) {
  if (!file) return null;

  const hasContent = file.text.trim().length > 0;

  return (
    <div
      data-preview-drawer=""
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        width: 507,
        background: "#ffffff",
        boxShadow:
          "inset 1px 0 0 #e6e6eb, -8px 0 44px -20px rgba(0, 0, 0, 0.02)",
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <DrawerHeader name={file.name} onClose={onClose} />

      <div
        style={{
          margin: "16px 32px 0",
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
        }}
      >
        {file.preview ? (
          <img
            src={file.preview}
            alt={file.name}
            style={{
              display: "block",
              width: "100%",
              borderRadius: 8,
              border: "1px solid #f4f4f7",
            }}
          />
        ) : (
          <>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                lineHeight: "18.2px",
                color: "#1e293b",
              }}
            >
              摘要
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 14,
                lineHeight: "22px",
                fontWeight: 400,
                color: "#1e293b",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {hasContent ? file.text : "暂无可预览的文本内容"}
            </div>
          </>
        )}
      </div>

      <DrawerFooter />
    </div>
  );
}

function DrawerHeader({
  name,
  onClose,
}: {
  name: string;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        margin: "32px 32px 0",
        height: 44,
        paddingBottom: 16,
        borderBottom: "1px solid #f4f4f7",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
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
        知识切片 · {name}
      </span>
      <button
        type="button"
        aria-label="关闭预览"
        onClick={onClose}
        style={{
          width: 28,
          height: 28,
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        <X size={14} strokeWidth={1.6} color="#181819" />
      </button>
    </div>
  );
}

function DrawerFooter() {
  return (
    <div
      style={{
        margin: "0 32px",
        padding: "16px 0 18px",
        borderTop: "1px solid #f4f4f7",
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      }}
    >
      <button
        type="button"
        style={{
          height: 33,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "#4f46e5",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "16.8px",
          color: "#ffffff",
        }}
      >
        <Folder size={14} strokeWidth={2} color="#ffffff" />
        打开所在目录
      </button>
    </div>
  );
}
