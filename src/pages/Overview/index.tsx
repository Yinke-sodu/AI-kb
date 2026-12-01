import { useState } from "react";
import { RefreshCw, SlidersHorizontal, Plus } from "lucide-react";
import KnowledgeCard from "../../components/KnowledgeCard";
import { knowledgeBases } from "../../data/mock";

export default function OverviewPage() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  return (
    <div className="min-h-screen bg-bg-page py-8 px-8">
      <div className="max-w-[1116px] mx-auto">
        {/* Header Bar */}
        <div className="flex items-center justify-between h-9">
          <h1 className="text-[24px] font-bold text-text-title leading-none">
            知识库
          </h1>
          <div className="flex items-center gap-2">
            <button className="btn btn-secondary h-9">
              <RefreshCw size={14} />
              <span>刷新</span>
            </button>
            <button className="btn btn-purple h-9">
              <SlidersHorizontal size={14} />
              <span>高级设置</span>
            </button>
            <button className="btn btn-primary h-9">
              <Plus size={16} />
              <span>新建知识库</span>
            </button>
          </div>
        </div>

        {/* Subtitle */}
        <div className="flex items-center gap-2 mt-4 h-[17px]">
          <span className="text-[14px] text-text-primary">已配置知识库</span>
          <span className="w-1 h-1 rounded-full bg-slate-400"></span>
          <span className="text-[14px] font-bold text-primary">
            {knowledgeBases.length} 个
          </span>
        </div>

        {/* Cards Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {knowledgeBases.map((kb) => (
            <KnowledgeCard
              key={kb.id}
              kb={kb}
              selected={selectedIds.has(kb.id)}
              onToggleSelect={() => {
                setSelectedIds((prev) => {
                  const next = new Set(prev);
                  if (next.has(kb.id)) next.delete(kb.id);
                  else next.add(kb.id);
                  return next;
                });
              }}
            />
          ))}

          {/* "新建知识库" 占位卡片 */}
          <button className="card h-[251px] border-2 border-dashed border-border-default flex flex-col items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-text-tertiary cursor-pointer group">
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-border-default flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
              <Plus size={24} />
            </div>
            <span className="text-[14px]">添加新的知识库</span>
          </button>
        </div>
      </div>
    </div>
  );
}
