import { useEffect, useRef, useState } from "react";
import { ArrowUp, BookOpen, Check, X } from "lucide-react";
import { loadKbs } from "../../lib/kbStore";

export interface AskChip {
  name: string;
  icon?: string;
  onRemove?: () => void;
}

export default function AskBox({
  boxShadow = "none",
  label = "全部知识库",
  chips = [],
  onSend,
  loading = false,
  onStop,
}: {
  boxShadow?: string;
  label?: string;
  chips?: AskChip[];
  onSend?: (text: string) => void;
  loading?: boolean;
  onStop?: () => void;
}) {
  const [value, setValue] = useState("");
  const [sendHover, setSendHover] = useState(false);
  const canSend = value.trim().length > 0;

  const [menuOpen, setMenuOpen] = useState(false);
  const [kbs, setKbs] = useState<{ id: string; name: string }[]>([]);
  const [selectedKbId, setSelectedKbId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    let alive = true;
    loadKbs()
      .then((list) => {
        if (alive) setKbs(list.map((kb) => ({ id: kb.id, name: kb.name })));
      })
      .catch(() => undefined);
    const onMouseDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      alive = false;
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const currentLabel = selectedKbId
    ? (kbs.find((kb) => kb.id === selectedKbId)?.name ?? label)
    : label;

  const submit = () => {
    const text = value.trim();
    if (!text) return;
    onSend?.(text);
    setValue("");
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 860,
        height: chips.length > 0 ? 155 : 127,
        background: "#ffffff",
        border: "1.2px solid #e6e6eb",
        borderRadius: 12,
        padding: "13px 12px 12px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {chips.length > 0 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {chips.map((chip, i) => (
              <span
                key={`${chip.name}-${i}`}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f4f4f7";
                  e.currentTarget.style.borderColor = "#e6e6eb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#ffffff";
                  e.currentTarget.style.borderColor = "#f4f4f7";
                }}
                style={{
                  height: 34,
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  flexShrink: 0,
                  background: "#ffffff",
                  border: "1px solid #f4f4f7",
                  borderRadius: 8,
                }}
              >
                {chip.icon && (
                  <img
                    src={chip.icon}
                    alt=""
                    width={16}
                    height={16}
                    style={{ flexShrink: 0 }}
                  />
                )}
                <span
                  style={{
                    fontSize: 12,
                    lineHeight: "16px",
                    fontWeight: 400,
                    color: "#181819",
                    maxWidth: 160,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {chip.name}
                </span>
                {chip.onRemove && (
                  <button
                    type="button"
                    aria-label={`移除 ${chip.name}`}
                    onClick={chip.onRemove}
                    style={{
                      width: 12,
                      height: 12,
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    <X size={12} strokeWidth={1.6} color="#181819" />
                  </button>
                )}
              </span>
            ))}
          </div>
        )}

        <input
          type="text"
          placeholder="有问题尽管问"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) submit();
          }}
          className="placeholder:text-[#c3c3c3]"
          style={{
            width: "100%",
            border: "none",
            outline: "none",
            padding: 0,
            background: "transparent",
            fontSize: 16,
            lineHeight: "24px",
            fontWeight: 400,
            color: "#181819",
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div ref={menuRef} style={{ position: "relative" }}>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              height: 28,
              padding: "6px 12px 6px 10px",
              background: menuOpen ? "#f4f4f7" : "transparent",
              border: "0.5px solid #dadde6",
              borderRadius: 8,
              cursor: "pointer",
              color: "#181819",
            }}
          >
            <BookOpen size={14} strokeWidth={2} />
            <span
              style={{
                fontSize: 12,
                lineHeight: "16px",
                fontWeight: 500,
                maxWidth: 160,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {currentLabel}
            </span>
          </button>

          {menuOpen && (
            <div
              role="listbox"
              style={{
                position: "absolute",
                left: 0,
                bottom: 34,
                width: 140,
                maxHeight: 280,
                overflowY: "auto",
                padding: 4,
                background: "#ffffff",
                border: "1px solid #e6e6eb",
                borderRadius: 12,
                boxShadow: "0 4px 24px -12px rgba(0, 0, 0, 0.12)",
                zIndex: 20,
              }}
            >
              <KbOption
                selected={selectedKbId === null}
                onClick={() => {
                  setSelectedKbId(null);
                  setMenuOpen(false);
                }}
              >
                全部知识库
              </KbOption>
              {kbs.map((kb) => (
                <KbOption
                  key={kb.id}
                  selected={selectedKbId === kb.id}
                  onClick={() => {
                    setSelectedKbId(kb.id);
                    setMenuOpen(false);
                  }}
                >
                  {kb.name}
                </KbOption>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          aria-label={loading ? "停止生成" : "发送"}
          disabled={!loading && !canSend}
          onClick={loading ? onStop : submit}
          onMouseEnter={() => setSendHover(true)}
          onMouseLeave={() => setSendHover(false)}
          style={{
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              !loading && canSend
                ? sendHover
                  ? "#3f38b7"
                  : "#4f46e5"
                : "#cfcfd5",
            borderRadius: 8,
            border: "none",
            cursor: loading || canSend ? "pointer" : "default",
            transition: "background-color 0.15s ease",
          }}
        >
          {loading ? (
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: "#ffffff",
              }}
            />
          ) : (
            <ArrowUp size={14} strokeWidth={1.33} color="#ffffff" />
          )}
        </button>
      </div>
    </div>
  );
}

function KbOption({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "100%",
        height: 34,
        padding: "0 8px 0 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        background: hover ? "#f4f4f7" : "transparent",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        textAlign: "left",
        fontSize: 12,
        lineHeight: "16px",
        fontWeight: 500,
        color: "#181819",
      }}
    >
      <span
        style={{
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </span>
      {selected && (
        <Check
          size={14}
          strokeWidth={2}
          color="#4f46e5"
          style={{ flexShrink: 0 }}
        />
      )}
    </button>
  );
}
