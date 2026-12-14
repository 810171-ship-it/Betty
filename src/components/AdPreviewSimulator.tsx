import { useState } from 'react';
import { Monitor, Shuffle, Smartphone } from 'lucide-react';
import { DESCRIPTIONS, HEADLINES } from '../data/reportData';

export function AdPreviewSimulator() {
  const [headlineIds, setHeadlineIds] = useState<[number, number, number]>([1, 5, 15]);
  const [descIds, setDescIds] = useState<[number, number]>([1, 2]);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const selectedHeadlines = headlineIds.map(
    (id) => HEADLINES.find((h) => h.id === id) ?? HEADLINES[0]
  );
  const selectedDescs = descIds.map(
    (id) => DESCRIPTIONS.find((d) => d.id === id) ?? DESCRIPTIONS[0]
  );

  const handleShuffle = () => {
    const shuffledH = [...HEADLINES].sort(() => Math.random() - 0.5);
    const shuffledD = [...DESCRIPTIONS].sort(() => Math.random() - 0.5);
    setHeadlineIds([shuffledH[0].id, shuffledH[1].id, shuffledH[2].id]);
    setDescIds([shuffledD[0].id, shuffledD[1].id]);
  };

  return (
    <section id="preview" className="py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-mono tracking-wider text-stone-500 mb-3">
            05 / 動態版位組合模擬器
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] [text-wrap:balance]">
            Google Ads 搜尋與動態組合實境預覽
          </h2>
          <p className="mt-3 text-base text-stone-600 max-w-2xl leading-relaxed">
            可自由點選下方任一標題與說明組合，或點擊「隨機輪播組合」，即時檢視 15 則標題與 4 項說明在電腦與行動裝置搜尋結果頁上的實際排版效果。
          </p>
        </div>

        <div className="no-print flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-[#EFECE6] border border-[#E5E0D8]">
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                device === 'desktop'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>電腦版</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                device === 'mobile'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>手機版</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1E3A8A] text-white hover:bg-[#172D6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>隨機輪播組合</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Live SERP Preview Canvas */}
        <div className="lg:col-span-7 bg-[#F2EFE9] border border-[#E5E0D8] p-6 sm:p-10 flex justify-center">
          <div
            className={`bg-white border border-stone-200 p-6 transition-all duration-200 ${
              device === 'mobile' ? 'w-full max-w-[380px]' : 'w-full'
            }`}
          >
            <div className="text-xs font-bold text-[#1C1917] mb-1">贊助商廣告</div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 bg-[#1E3A8A] text-white text-xs font-serif font-bold flex items-center justify-center shrink-0">
                逢
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#1C1917] truncate">
                  逢甲大學行銷碩士班
                </div>
                <div className="text-xs text-stone-500 font-mono truncate">
                  https://www.fcu.edu.tw/marketing-master
                </div>
              </div>
            </div>

            <a
              href="#headlines"
              className="block text-lg sm:text-xl font-medium text-[#1a0dab] hover:underline leading-snug"
            >
              {selectedHeadlines.map((h) => h.text).join(' — ')}
            </a>

            <p className="mt-2 text-sm text-[#4d5156] leading-relaxed">
              {selectedDescs.map((d) => d.text).join(' ')}
            </p>
          </div>
        </div>

        {/* Right: Slot Selector Controls */}
        <div className="no-print lg:col-span-5 bg-white border border-[#E5E0D8] p-6 space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-[#1C1917] mb-3">
              自訂標題配對組合
            </h3>
            <div className="space-y-3">
              {[0, 1, 2].map((slotIdx) => (
                <label key={slotIdx} className="block">
                  <span className="block text-xs text-stone-500 mb-1">
                    標題欄位 {slotIdx + 1}
                  </span>
                  <select
                    value={headlineIds[slotIdx]}
                    onChange={(e) => {
                      const next = [...headlineIds] as [number, number, number];
                      next[slotIdx] = Number(e.target.value);
                      setHeadlineIds(next);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#E5E0D8] text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
                  >
                    {HEADLINES.map((h) => (
                      <option key={h.id} value={h.id}>
                        {String(h.id).padStart(2, '0')}. {h.text} ({h.angleLabel})
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100">
            <h3 className="text-sm font-semibold text-[#1C1917] mb-3">
              自訂說明配對組合
            </h3>
            <div className="space-y-3">
              {[0, 1].map((slotIdx) => (
                <label key={slotIdx} className="block">
                  <span className="block text-xs text-stone-500 mb-1">
                    說明欄位 {slotIdx + 1}
                  </span>
                  <select
                    value={descIds[slotIdx]}
                    onChange={(e) => {
                      const next = [...descIds] as [number, number];
                      next[slotIdx] = Number(e.target.value);
                      setDescIds(next);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#E5E0D8] text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
                  >
                    {DESCRIPTIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        說明 {String(d.id).padStart(2, '0')}：{d.text.slice(0, 22)}...
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
