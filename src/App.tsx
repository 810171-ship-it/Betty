/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { PerformanceSection } from './components/PerformanceSection';
import { AudienceAndKeywordsSection } from './components/AudienceAndKeywordsSection';
import { AdAssetsSection } from './components/AdAssetsSection';
import { AdPreviewSimulator } from './components/AdPreviewSimulator';
import { buildPlainTextReport, CAMPAIGN_META } from './data/reportData';

export default function App() {
  const [copiedFullReport, setCopiedFullReport] = useState(false);

  const handlePrintReport = () => {
    window.print();
  };

  const handleCopyFullReport = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextReport());
      setCopiedFullReport(true);
      setTimeout(() => setCopiedFullReport(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-[#E5E0D8]">
        <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="text-base sm:text-lg font-serif font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            逢甲行銷碩士班 · 廣告報告
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="報告章節導覽"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="#performance"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              成效總覽
            </a>
            <a
              href="#keywords"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              客群與關鍵字
            </a>
            <a
              href="#headlines"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              15 則標題
            </a>
            <a
              href="#descriptions"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              4 項說明
            </a>
            <a
              href="#preview"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              廣告預覽
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrintReport}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172D6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>列印 / 匯出報告</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Report Container */}
      <main id="top" className="flex-1 max-w-[1240px] w-full mx-auto px-6">
        {/* Hero Editorial Header */}
        <section className="py-12 sm:py-16 border-b border-[#E5E0D8]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500 mb-4">
            <span>Google Ads 廣告策略與結案報告</span>
            <span aria-hidden="true">·</span>
            <span>{CAMPAIGN_META.dataRange}</span>
            <span aria-hidden="true">·</span>
            <span>{CAMPAIGN_META.campaignType}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#1C1917] leading-tight max-w-4xl [text-wrap:balance]">
            逢甲大學行銷碩士班數位廣告投放策略與成效解析
          </h1>

          {/* Operational Summary Strip & Copy Report Utility */}
          <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-stone-600 tabular-nums">
              <span>50 組關鍵字五層漏斗</span>
              <span aria-hidden="true">/</span>
              <span>15 則標題滿編（16–22 半形字）</span>
              <span aria-hidden="true">/</span>
              <span>4 項說明滿編（64–70 半形字）</span>
              <span aria-hidden="true">/</span>
              <span>實測點閱率 {CAMPAIGN_META.metrics.ctr}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyFullReport}
              className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#1C1917] border border-stone-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              {copiedFullReport ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                  <span>已複製完整文字報告</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>一鍵複製報告全文</span>
                </>
              )}
            </button>
          </div>
        </section>

        <PerformanceSection />
        <AudienceAndKeywordsSection />
        <AdAssetsSection />
        <AdPreviewSimulator />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E5E0D8] bg-[#FAF8F5] py-8 mt-6">
        <div className="max-w-[1240px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            逢甲大學行銷碩士班 · Google Ads 廣告活動結案報告（活動 ID：{CAMPAIGN_META.campaignId}）
          </div>
          <a
            href="#top"
            className="no-print hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
          >
            回到報告頂部
          </a>
        </div>
      </footer>
    </div>
  );
}
