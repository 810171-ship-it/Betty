import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { CAMPAIGN_META, SCREENSHOT_ASSETS, ScreenshotAsset } from '../data/reportData';

export function PerformanceSection() {
  const [zoomedAsset, setZoomedAsset] = useState<ScreenshotAsset | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const kpis = [
    {
      label: '總點擊數 Clicks',
      value: CAMPAIGN_META.metrics.clicks.toString(),
      detail: '高意圖升學與職涯流量',
    },
    {
      label: '總曝光數 Impressions',
      value: CAMPAIGN_META.metrics.impressions.toLocaleString(),
      detail: '集中於 2026年12月12日放量',
    },
    {
      label: '平均點閱率 CTR',
      value: CAMPAIGN_META.metrics.ctr,
      detail: `${CAMPAIGN_META.metrics.clicks} 次點擊 ÷ ${CAMPAIGN_META.metrics.impressions.toLocaleString()} 次曝光`,
    },
    {
      label: '平均單次點擊出價 Avg. CPC',
      value: CAMPAIGN_META.metrics.avgCpc,
      detail: '具成本效益之點擊獲取成本',
    },
    {
      label: '總費用 Cost',
      value: CAMPAIGN_META.metrics.cost,
      detail: `每日預算設定 ${CAMPAIGN_META.dailyBudget}`,
    },
  ];

  return (
    <section id="performance" className="py-14 border-b border-[#E5E0D8]">
      <div className="mb-10">
        <p className="text-xs font-mono tracking-wider text-stone-500 mb-3">
          01 / 實測投放成效與活動紀實
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] [text-wrap:balance]">
              {CAMPAIGN_META.campaignName} — 投放成效總覽
            </h2>
            <p className="mt-3 text-base text-stone-600 max-w-2xl leading-relaxed">
              本廣告活動於 Google Ads 採「{CAMPAIGN_META.campaignType}」架構進行投放驗證，觀測區間為{' '}
              <span className="font-mono text-stone-800">{CAMPAIGN_META.dataRange}</span>。期間集中觸及{' '}
              {CAMPAIGN_META.metrics.impressions.toLocaleString()} 次有效曝光並取得{' '}
              {CAMPAIGN_META.metrics.clicks} 次點擊，點閱率達{' '}
              <span className="font-mono font-medium text-[#1E3A8A]">{CAMPAIGN_META.metrics.ctr}</span>，平均單次點擊成本僅{' '}
              <span className="font-mono font-medium text-[#1E3A8A]">{CAMPAIGN_META.metrics.avgCpc}</span>。
            </p>
          </div>
          <div className="text-xs text-stone-500 font-mono space-y-1 shrink-0">
            <div>活動 ID：{CAMPAIGN_META.campaignId}</div>
            <div>原定走期：{CAMPAIGN_META.scheduleRange}</div>
            <div>截圖狀態：{CAMPAIGN_META.status}</div>
          </div>
        </div>
      </div>

      {/* 5-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E5E0D8] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="p-5 flex flex-col justify-between">
            <div className="text-xs text-stone-500 font-medium">{kpi.label}</div>
            <div className="mt-3 text-2xl sm:text-3xl font-mono font-semibold text-[#1C1917] tabular-nums">
              {kpi.value}
            </div>
            <div className="mt-2 text-xs text-stone-500">{kpi.detail}</div>
          </div>
        ))}
      </div>

      {/* Evidence Figure from Google Ads */}
      <div className="mt-10">
        {SCREENSHOT_ASSETS.map((asset) => {
          const isFailed = failedImages[asset.id];
          return (
            <figure key={asset.id} className="flex flex-col">
              <div className="relative bg-white border border-[#E5E0D8] overflow-hidden group">
                {!isFailed ? (
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [asset.id]: true }))
                    }
                    className="w-full h-auto block bg-white"
                  />
                ) : (
                  <div className="w-full h-64 sm:h-72 bg-stone-100 flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-xs font-mono text-stone-500 mb-1">
                      {asset.figNumber}
                    </span>
                    <span className="text-sm font-medium text-stone-700">
                      {asset.title}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setZoomedAsset(asset)}
                  className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/95 text-[#1C1917] border border-stone-300 hover:bg-[#1E3A8A] hover:text-white hover:border-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={`放大檢視 ${asset.title}`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>檢視原圖</span>
                </button>
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-stone-600">
                <span className="font-mono font-semibold text-stone-800 mr-2">
                  {asset.figNumber}
                </span>
                <span className="font-medium text-stone-800">{asset.title}</span>
                <span className="mx-1.5 text-stone-400" aria-hidden="true">
                  ·
                </span>
                <span>{asset.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Lightbox Modal for Screenshot Inspection */}
      {zoomedAsset && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedAsset.title}
          onClick={() => setZoomedAsset(null)}
        >
          <div
            className="bg-white max-w-6xl w-full border border-stone-300 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs font-mono text-stone-500 mr-2">
                  {zoomedAsset.figNumber}
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#1C1917]">
                  {zoomedAsset.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedAsset(null)}
                className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
                aria-label="關閉預覽"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 bg-stone-50 border border-stone-200 overflow-auto max-h-[75vh]">
              <img
                src={zoomedAsset.src}
                alt={zoomedAsset.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
            <p className="mt-3 text-xs text-stone-600 leading-relaxed">
              {zoomedAsset.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
