import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import AskBox from "../../components/AskBox";
import KnowledgeChunkModal from "../../components/KnowledgeChunkModal";
import qaLogo from "../../assets/qa-logo.png";
import qaBell from "../../assets/qa-bell.png";

interface Source {
  title: string;
  content: string;
}

interface ChatMsg {
  id: string;
  role: "user" | "ai";
  text?: string;
  /** 回答生成中 */
  pending?: boolean;
}

const MOCK_INTRO =
  "RAG (Retrieval-Augmented Generation，检索增强生成) 是一种将 「外部专属知识库检索」 与 「大语言模型生成能力」 相结合的技术架构。其核心思想是：在生成回答之前，首先利用向量匹配技术在本地文档库中检索与问题最相关的核心切片（Chunk），并将这些高度相关的背景上下文随同原始问题一并输入大模型进行推理。";

const MOCK_HEADING = "RAG 技术在知识库检索中提升准确性的三大核心优势：";

const MOCK_BULLETS = [
  {
    title: "1. 彻底解决幻觉，保障回答真实度",
    desc: "由于 LLM (大模型) 缺乏特定垂直领域、私有数据或校内科研的核心数据，容易产生幻觉。RAG 通过直接向大模型输入精准定位的本地学术论文、规范文件（上下文限制内），让大模型“开卷考试”，杜绝无中生有。",
  },
  {
    title: "2. 零成本动态数据更新",
    desc: "传统的微调 (Fine-tuning) 模型周期长、算力成本高昂，且难以保持实时更新。RAG 架构下，一旦校内发布了最新版教学及开发规范文档，只需对该文档进行向量化索引入库，即可立刻在提问中生效，实现零延迟对齐最新政策。",
  },
  {
    title: "3. 严格细粒度数据隐私与权限控制",
    desc: "相较于直接将敏感数据灌入基础模型训练，RAG 可以在搜索引擎或向量数据库阶段，针对不同的校内或企业角色配置底层文件读取权限，从物理隔绝上阻止越权信息生成，全面守护组织数据隐私安全。",
  },
];

const MOCK_SOURCES: Source[] = [
  "1、公司网站建设如何与集团品牌体系对齐",
  "2、上海制作网站中的图片与视频素材规范文件名上海市|命令提示符_网易订阅",
  "3、怎么设计响应式Logo_多设备Logo设计适配技巧",
  "4、怎么让自己的网站在百度搜索中带图片显示_百度站长工具能设置配图吗-CSDN博客",
  "5、《网页设计与制作》规范要点:网站设计通用规则－CSDN文库",
  "6、如何制作和更换网站Logo?网站网站标志/站点标识/品牌标识通用方案－可有仙子迎风立－博客园",
  "7、网页设计标准",
  "8、16各种设计LOGO标准尺寸－乔锌铭－博客园",
  "9、响应式网页设计",
  "10、网页设计标准尺寸参考-网站制作教程-网站建设资讯-网站建设-海南中立科技",
].map((title) => ({
  title,
  content:
    "克里斯滕森_创新者的窘境.md\n41·颠覆性创新与好公司为何失败:克里斯滕森《创新者的窘境》深度精读\n文献信息\n作者:克莱顿·克里斯滕森（ClaytonM.Christensen,1952-2020）\n原书: The Innovator's Dilemma: When New Technologies Cause Great Firms to Fail, 1997\n类型:经典著作（全书精读,重点拆解\"颠覆性创新\"\"维持性创新\"与\"好公司失败\"机制）\n学派归属:创新管理·颠覆性创新理论\n一、为什么\"做得好\"的公司反而失败了\n克里斯滕森的核心问题是管理学史上最反直觉的之一:为什么那些\"什么都做对了\"的公司—倾听客户、投资研发、追求质量、提升效率——反而被颠覆了?\n这个问题的反直觉之处在于:传统管理理论说\"倾听客户、追求质量、提升效率\"是成功之道。波特（第28篇）说\"贴近顾客\"是竞争优势来源，彼得斯和沃特曼（第35篇）把\"贴近顾客\"列为八条原则之一。但克里斯滕森发现:正是这些\"正确做法\"导致了失败。\n他的答案是:这些公司被颠覆性创新（disruptiveinnovation）打败了—一种来自市场低端或边缘的、最初性能不如主流产品、但逐步改进最终替代主流的创新。颠覆性创新之所以致命，不是因为领先公司技术能力不足—而是因为它们\"做得太好了\"它们太善于倾听现有客户、太善于改进现有产品，以至于忽视了那些\"现有客户不需要\"的新技术。\n二、克里斯滕森其人：从咨询到学术",
}));

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [activeSource, setActiveSource] = useState<Source | null>(null);
  const [generating, setGenerating] = useState(false);
  const timerRef = useRef<number | null>(null);
  const navigate = useNavigate();

  const handleSend = (text: string) => {
    if (generating) return;
    const aiId = `a-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text },
      { id: aiId, role: "ai", pending: true },
    ]);
    setGenerating(true);
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiId ? { ...msg, pending: false } : msg,
        ),
      );
      setGenerating(false);
      timerRef.current = null;
    }, 1500);
  };

  const handleStop = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setGenerating(false);
    setMessages((prev) => prev.filter((msg) => !msg.pending));
  };

  const askBox = (shadow: boolean) => (
    <AskBox
      boxShadow={shadow ? "0 4px 24px -12px rgba(0, 0, 0, 0.12)" : "none"}
      onSend={handleSend}
      loading={generating}
      onStop={handleStop}
    />
  );

  return (
    <div
      className="relative w-full"
      style={{ height: "100vh", background: "#ffffff" }}
    >
      <img
        src={qaBell}
        alt="通知"
        width={20}
        height={20}
        style={{ position: "absolute", top: 24, right: 24, zIndex: 10 }}
      />

      {messages.length === 0 ? (
        <div className="w-full h-full overflow-auto">
          <div style={{ width: 860, maxWidth: "100%", margin: "0 auto", paddingTop: 394 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src={qaLogo} alt="" width={56} height={56} />
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span
                  style={{
                    fontSize: 12,
                    lineHeight: "18px",
                    fontWeight: 400,
                    color: "#737d90",
                  }}
                >
                  你好, 我是GEAK AI
                </span>
                <span
                  style={{
                    fontSize: 22,
                    lineHeight: "33px",
                    fontWeight: 700,
                    color: "#181819",
                  }}
                >
                  我能帮你做什么
                </span>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>{askBox(true)}</div>
          </div>
        </div>
      ) : (
        <>
          {/* 顶部工具栏 */}
          <header
            style={{
              height: 68,
              display: "flex",
              alignItems: "center",
              background: "#ffffff",
            }}
          >
            <div style={{ width: 860, maxWidth: "100%", margin: "0 auto" }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  lineHeight: "25.2px",
                  color: "#1f2329",
                }}
              >
                智能管家
              </span>
            </div>
          </header>

          {/* 会话内容 */}
          <div
            style={{
              height: "calc(100vh - 68px)",
              overflowY: "auto",
              padding: "20px 32px 160px",
            }}
          >
            <div
              style={{
                width: 860,
                maxWidth: "100%",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: 36,
              }}
            >
              {messages.map((msg) =>
                msg.role === "user" ? (
                  <div
                    key={msg.id}
                    style={{ display: "flex", justifyContent: "flex-end" }}
                  >
                    <div
                      style={{
                        maxWidth: "70%",
                        padding: "12px 16px",
                        background: "#f4f4f7",
                        borderRadius: 12,
                        fontSize: 14,
                        lineHeight: "22px",
                        fontWeight: 400,
                        color: "#181819",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ) : msg.pending ? (
                  <LoadingAnswer key={msg.id} />
                ) : (
                  <AnswerMessage
                    key={msg.id}
                    sources={MOCK_SOURCES}
                    onOpenSource={setActiveSource}
                  />
                ),
              )}
            </div>
          </div>

          {/* 底部输入框 */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 16,
              padding: "0 32px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "100%", maxWidth: 860 }}>{askBox(false)}</div>
          </div>
        </>
      )}

      <KnowledgeChunkModal
        open={activeSource !== null}
        title={`知识切片 · ${activeSource?.title ?? ""}.pdf`}
        content={activeSource?.content ?? ""}
        onClose={() => setActiveSource(null)}
        onOpenFolder={() => {
          setActiveSource(null);
          navigate("/overview");
        }}
      />
    </div>
  );
}

function LoadingAnswer() {
  return (
    <div
      aria-label="正在生成回答"
      style={{
        height: 20,
        display: "flex",
        alignItems: "center",
        fontSize: 12,
        lineHeight: "20px",
        fontWeight: 400,
        color: "#18181a",
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            animation: "answer-dot-pulse 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.16}s`,
          }}
        >
          •
        </span>
      ))}
    </div>
  );
}

function AnswerMessage({
  sources,
  onOpenSource,
}: {
  sources: Source[];
  onOpenSource: (source: Source) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* 思考过程 */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          height: 20,
          padding: 0,
          display: "flex",
          alignItems: "center",
          gap: 4,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          width: "fit-content",
        }}
      >
        <span
          style={{
            fontSize: 12,
            lineHeight: "20px",
            fontWeight: 400,
            color: "#a4a3aa",
          }}
        >
          思考过程
        </span>
        <span
          style={{
            width: 16,
            height: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {open ? (
            <ChevronUp size={16} strokeWidth={1.33} color="#737373" />
          ) : (
            <ChevronDown size={16} strokeWidth={1.33} color="#737373" />
          )}
        </span>
      </button>

      {open && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {sources.map((source) => (
            <SourceRow
              key={source.title}
              source={source}
              onClick={() => onOpenSource(source)}
            />
          ))}
        </div>
      )}

      <div style={{ height: 1, background: "#e6e6eb" }} />

      {/* 回答正文 */}
      <div
        style={{
          fontSize: 14,
          lineHeight: "24px",
          fontWeight: 400,
          color: "#475569",
        }}
      >
        {MOCK_INTRO}
      </div>

      <div
        style={{
          fontSize: 14,
          lineHeight: "19.6px",
          fontWeight: 600,
          color: "#0f172a",
        }}
      >
        {MOCK_HEADING}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {MOCK_BULLETS.map((item) => (
          <div key={item.title} style={{ display: "flex", gap: 10 }}>
            <span
              style={{
                width: 6,
                height: 6,
                marginTop: 9,
                flexShrink: 0,
                background: "#635bff",
                borderRadius: 3,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontSize: 14,
                  lineHeight: "19.6px",
                  fontWeight: 600,
                  color: "#0f172a",
                }}
              >
                {item.title}
              </span>
              <span
                style={{
                  fontSize: 13,
                  lineHeight: "20px",
                  fontWeight: 400,
                  color: "#475569",
                }}
              >
                {item.desc}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SourceRow({
  source,
  onClick,
}: {
  source: Source;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: 0,
        background: "transparent",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        fontSize: 12,
        lineHeight: "20px",
        fontWeight: 400,
        color: hover ? "#4f46e5" : "#a4a3aa",
        textDecoration: hover ? "underline" : "none",
      }}
    >
      {source.title}
    </button>
  );
}
