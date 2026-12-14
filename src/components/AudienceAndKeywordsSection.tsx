import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import {
  AUDIENCE_SEGMENTS,
  KEYWORD_CLUSTERS,
  KEYWORDS,
  KeywordClusterSummary,
} from '../data/reportData';

type ClusterFilter = 'all' | KeywordClusterSummary['id'];

export function AudienceAndKeywordsSection() {
  const [selectedCluster, setSelectedCluster] = useState<ClusterFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredKeywords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KEYWORDS.filter((kw) => {
      const matchesCluster =
        selectedCluster === 'all' || kw.clusterId === selectedCluster;
      const matchesSearch =
        q === '' ||
        kw.term.toLowerCase().includes(q) ||
        kw.intentStage.toLowerCase().includes(q);
      return matchesCluster && matchesSearch;
    });
  }, [selectedCluster, searchQuery]);

  const handleCopyKeywords = async (scope: ClusterFilter) => {
    const list =
      scope === 'all'
        ? KEYWORDS
        : KEYWORDS.filter((k) => k.clusterId === scope);
    const text = list.map((k) => k.term).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(scope);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable fallback ignored safely
    }
  };

  return (
    <section id="keywords" className="py-14 border-b border-[#E5E0D8]">
      {/* Part A: Target Audience Rationale */}
      <div className="mb-12">
        <p className="text-xs font-mono tracking-wider text-stone-500 mb-3">
          02 / 目標客群與關鍵字策略由來
        </p>
        <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] [text-wrap:balance]">
          目標客群設定由來與受眾剖析
        </h2>
        <p className="mt-3 text-base text-stone-600 max-w-3xl leading-relaxed">
          為讓「逢甲大學行銷碩士班」的廣告預算精準觸及具報考與進修潛力之受眾，我們依據台灣高教招生週期、中部地區產業結構以及當代行銷職能轉型趨勢，歸納出三大核心目標客群，並將其搜尋行為轉化為 Google Ads 訊號設計依據。
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {AUDIENCE_SEGMENTS.map((seg) => (
            <article
              key={seg.index}
              className="bg-white border border-[#E5E0D8] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-stone-100">
                  <span className="text-xs font-mono text-[#1E3A8A] font-semibold">
                    受眾 {seg.index}
                  </span>
                  <span className="text-xs font-mono text-stone-500 tabular-nums">
                    {seg.ageRange}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#1C1917]">
                  {seg.name}
                </h3>
                <p className="mt-2 text-xs text-stone-500 leading-relaxed">
                  核心訴求：{seg.coreNeed}
                </p>
                <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                  {seg.originRationale}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100 text-xs text-stone-500 leading-relaxed">
                <span className="font-medium text-stone-700">典型搜尋行為：</span>
                {seg.searchBehavior}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part B: 50 Keywords Origin & Funnel Architecture */}
      <div className="pt-8 border-t border-[#E5E0D8]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#1C1917]">
              50 組關鍵字選用由來與五層漏斗佈局
            </h3>
            <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">
              本次共規劃 50 組關鍵字（每層 10 組），採「品牌防衛 → 專業學科 → 升學意圖 → 職涯職務 → 前瞻科技與廣義商管」的五層漏斗架構，既能守住主動搜尋逢甲的精準流量，也能在最高成效與搜尋網路中拓展 AI 行銷與在職進修藍海受眾。
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyKeywords(selectedCluster)}
            className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#1C1917] border border-stone-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            {copiedId === selectedCluster ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>已複製目前篩選關鍵字</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>
                  {selectedCluster === 'all'
                    ? '複製全部 50 組關鍵字'
                    : '複製此分類 10 組關鍵字'}
                </span>
              </>
            )}
          </button>
        </div>

        {/* 5 Cluster Rationale Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border border-[#E5E0D8] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E5E0D8] mb-8">
          {KEYWORD_CLUSTERS.map((cluster) => (
            <div key={cluster.id} className="p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-stone-500">
                  {cluster.index} · {cluster.count} 組
                </div>
                <h4 className="mt-2 text-base font-semibold text-[#1C1917]">
                  {cluster.title}
                </h4>
                <div className="mt-1 text-xs text-[#1E3A8A] font-medium">
                  {cluster.funnelRole}
                </div>
                <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                  {cluster.rationale}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] border border-[#E5E0D8]">
            <button
              type="button"
              onClick={() => setSelectedCluster('all')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCluster === 'all'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              全部 (50)
            </button>
            {KEYWORD_CLUSTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCluster(c.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCluster === c.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {c.title.replace('字', '')} ({c.count})
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋關鍵字或意圖..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E5E0D8] text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>
        </div>

        {/* Complete 50 Keywords Table */}
        <div className="bg-white border border-[#E5E0D8] overflow-x-auto">
          {filteredKeywords.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500">
              找不到符合「{searchQuery}」的關鍵字，請清除搜尋條件或切換分類檢視。
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E0D8] bg-[#FAF8F5] text-xs font-medium text-stone-500">
                  <th className="py-3 px-4 w-16 font-mono">編號</th>
                  <th className="py-3 px-4">關鍵字字詞</th>
                  <th className="py-3 px-4">策略歸類</th>
                  <th className="py-3 px-4">搜尋意圖定位</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredKeywords.map((kw) => (
                  <tr key={kw.id} className="hover:bg-[#FAF8F5] transition-colors">
                    <td className="py-2.5 px-4 font-mono text-xs text-stone-400 tabular-nums">
                      {String(kw.id).padStart(2, '0')}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-[#1C1917]">
                      {kw.term}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-stone-600">
                      {kw.clusterLabel}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-stone-500">
                      {kw.intentStage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
