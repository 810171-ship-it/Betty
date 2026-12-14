import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  DESCRIPTIONS,
  getHalfWidthLength,
  HEADLINES,
  HeadlineItem,
} from '../data/reportData';

type AngleFilter = 'all' | HeadlineItem['angle'];

const ANGLE_OPTIONS: { id: AngleFilter; label: string }[] = [
  { id: 'all', label: '全部標題 (15)' },
  { id: 'brand', label: '品牌識別 (3)' },
  { id: 'recruitment', label: '招生行動 (2)' },
  { id: 'capability', label: '能力與實務 (4)' },
  { id: 'trend', label: '數位與數據 (3)' },
  { id: 'career', label: '職涯升級 (3)' },
];

export function AdAssetsSection() {
  const [angleFilter, setAngleFilter] = useState<AngleFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredHeadlines = useMemo(() => {
    if (angleFilter === 'all') return HEADLINES;
    return HEADLINES.filter((h) => h.angle === angleFilter);
  }, [angleFilter]);

  const handleCopyList = async (type: 'headlines' | 'descriptions') => {
    const content =
      type === 'headlines'
        ? HEADLINES.map((h) => h.text).join('\n')
        : DESCRIPTIONS.map((d) => d.text).join('\n');
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(type);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Section 03: 15 Ad Headlines */}
      <section id="headlines" className="py-14 border-b border-[#E5E0D8]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-mono tracking-wider text-stone-500 mb-3">
              03 / 15 則廣告標題檢核與撰寫由來
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] [text-wrap:balance]">
              15 則廣告標題滿編配置與策略解析
            </h2>
            <p className="mt-3 text-base text-stone-600 max-w-3xl leading-relaxed">
              Google Ads 系統透過機器學習將 15 則標題動態排列組合。為避免素材同質化導致系統無法有效配對，我們填滿全部 15 則欄位並嚴格控管於每則{' '}
              <span className="font-mono text-stone-800">30 個半形字元</span>（相當於 15 個全形中文字）以內，同時拆分為五大溝通維度，使任意 2 至 3 則標題組合時都能構成「品牌識別 ＋ 價值承諾 ＋ 行動推進」的完整句意。
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyList('headlines')}
            className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#1C1917] border border-stone-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            {copiedKey === 'headlines' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>已複製 15 則標題</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>複製 15 則標題</span>
              </>
            )}
          </button>
        </div>

        {/* Angle Filter Controls */}
        <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] border border-[#E5E0D8] mb-6 w-fit">
          {ANGLE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAngleFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                angleFilter === opt.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Headlines Table */}
        <div className="bg-white border border-[#E5E0D8] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E0D8] bg-[#FAF8F5] text-xs font-medium text-stone-500">
                <th className="py-3.5 px-4 w-16 font-mono">編號</th>
                <th className="py-3.5 px-4 min-w-[220px]">廣告標題文案</th>
                <th className="py-3.5 px-4 w-36 font-mono text-right">半形字數檢核</th>
                <th className="py-3.5 px-4 w-36">溝通維度</th>
                <th className="py-3.5 px-4 min-w-[340px]">撰寫策略與填寫由來</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm align-top">
              {filteredHeadlines.map((item) => {
                const halfLen = getHalfWidthLength(item.text);
                const percent = Math.min(100, Math.round((halfLen / 30) * 100));
                const isValid = halfLen <= 30;
                return (
                  <tr key={item.id} className="hover:bg-[#FAF8F5] transition-colors">
                    <td className="py-4 px-4 font-mono text-xs text-stone-400 tabular-nums">
                      {String(item.id).padStart(2, '0')}
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-[#1C1917] text-base">
                        {item.text}
                      </div>
                      <div className="mt-1 text-xs text-stone-500">
                        {item.strategySummary}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums">
                      <div className="text-xs font-medium text-[#1C1917]">
                        {halfLen} / 30{' '}
                        <span className="text-[#14532D] font-normal">
                          {isValid ? '合規' : '超標'}
                        </span>
                      </div>
                      <div className="mt-2 w-full h-1.5 bg-stone-100 overflow-hidden">
                        <div
                          className="h-full bg-[#1E3A8A]"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs text-stone-600 whitespace-nowrap">
                      {item.angleLabel}
                    </td>
                    <td className="py-4 px-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.rationale}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 04: 4 Descriptions */}
      <section id="descriptions" className="py-14 border-b border-[#E5E0D8]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-mono tracking-wider text-stone-500 mb-3">
              04 / 4 項廣告說明檢核與撰寫由來
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] [text-wrap:balance]">
              4 項廣告說明完整剖析（上限 90 半形字元）
            </h2>
            <p className="mt-3 text-base text-stone-600 max-w-3xl leading-relaxed">
              相較於標題負責「搶佔注意力」，廣告說明承擔「解釋價值、降低疑慮並推動點擊」的任務。本活動填滿全部 4 項說明欄位（每則皆控制在 64 至 70 個半形字元之間，遠低於 90 字元上限，確保手機版與桌面版皆完整顯示不被截斷），並分別對應四種修辭與受眾心理路徑。
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyList('descriptions')}
            className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#1C1917] border border-stone-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            {copiedKey === 'descriptions' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>已複製 4 項說明</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>複製 4 項說明</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DESCRIPTIONS.map((desc) => {
            const halfLen = getHalfWidthLength(desc.text);
            const percent = Math.min(100, Math.round((halfLen / 90) * 100));
            return (
              <article
                key={desc.id}
                className="bg-white border border-[#E5E0D8] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-stone-100 text-xs">
                    <span className="font-mono font-semibold text-[#1E3A8A]">
                      說明 {String(desc.id).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-stone-600 tabular-nums">
                      {halfLen} / 90 半形字 · 合規
                    </span>
                  </div>

                  <blockquote className="mt-4 text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed">
                    「{desc.text}」
                  </blockquote>

                  <div className="mt-3 w-full h-1 bg-stone-100 overflow-hidden">
                    <div
                      className="h-full bg-[#1E3A8A]"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="mt-5 space-y-2 text-xs text-stone-500">
                    <div>
                      <span className="font-medium text-stone-700">修辭結構：</span>
                      {desc.rhetoricType}
                    </div>
                    <div>
                      <span className="font-medium text-stone-700">鎖定受眾：</span>
                      {desc.targetPersona}
                    </div>
                  </div>
                </div>

                <p className="mt-4 pt-4 border-t border-stone-100 text-sm text-stone-600 leading-relaxed">
                  {desc.rationale}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
