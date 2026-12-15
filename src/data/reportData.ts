export interface KeywordItem {
  id: number;
  term: string;
  clusterId: 'brand' | 'discipline' | 'admissions' | 'career' | 'martech';
  clusterLabel: string;
  intentStage: string;
}

export interface KeywordClusterSummary {
  id: 'brand' | 'discipline' | 'admissions' | 'career' | 'martech';
  index: string;
  title: string;
  count: number;
  funnelRole: string;
  rationale: string;
}

export interface AudienceSegment {
  index: string;
  name: string;
  ageRange: string;
  coreNeed: string;
  searchBehavior: string;
  originRationale: string;
}

export interface HeadlineItem {
  id: number;
  text: string;
  angle: 'brand' | 'recruitment' | 'capability' | 'trend' | 'career';
  angleLabel: string;
  strategySummary: string;
  rationale: string;
}

export interface DescriptionItem {
  id: number;
  text: string;
  rhetoricType: string;
  targetPersona: string;
  rationale: string;
}

export interface ScreenshotAsset {
  id: string;
  figNumber: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

/**
 * 依據 Google Ads 官方半形字元計算標準：
 * ASCII 與半形字元計為 1 字元，全形中文字與全形標點符號計為 2 字元。
 */
export function getHalfWidthLength(text: string): number {
  let count = 0;
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    // Half-width ASCII (0x0000-0x00FF) and half-width katakana/forms
    if (code <= 0x00ff || (code >= 0xff61 && code <= 0xff9f)) {
      count += 1;
    } else {
      count += 2;
    }
  }
  return count;
}

export const CAMPAIGN_META = {
  programName: '逢甲大學行銷碩士班',
  campaignName: '逢甲大學 全球行銷',
  campaignType: '最高成效廣告活動 (Performance Max)',
  campaignId: '24630986119',
  status: '已暫停',
  dailyBudget: 'NT$150.00',
  scheduleRange: '2026年12月12日 – 2026年12月15日',
  dataRange: '2026年12月12日（上午12時 – 下午11時）',
  peakDate: '2026年12月12日（週六）',
  metrics: {
    impressions: 1524,
    clicks: 97,
    ctr: '6.36%',
    cost: 'NT$314',
    avgCpc: 'NT$3.24',
  },
};

export const SCREENSHOT_ASSETS: ScreenshotAsset[] = [
  {
    id: 'overview-chart',
    figNumber: 'Fig. 1',
    title: 'Google Ads 廣告活動單日成效指標與時段趨勢圖',
    caption:
      '統計日期 2026年12月12日（上午12時 – 下午11時）：單日累計點擊 97 次、曝光 1,524 次（CTR 6.36%）、平均單次點擊出價 NT$3.24、總費用 NT$314。',
    src: '/assets/aistudio/_____2026.12.12__dadd7960.png',
    alt: 'Google Ads 2026年12月12日成效圖表顯示點擊 97、曝光 1,524、平均單次點擊出價 NT$3.24、費用 NT$314',
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    index: '01',
    name: '應屆大學畢業生與準研究生',
    ageRange: '21 – 24 歲',
    coreNeed: '升學選擇與就業起跑點差異化',
    searchBehavior: '搜尋「行銷研究所推薦」、「碩士班招生」、「逢甲大學研究所」與考試進修資訊。',
    originRationale:
      '每年第四季（12 月）正值台灣研究所甄試放榜後與一般入學考試衝刺前夕，大四學生及延畢/重考族群對「系所品牌」與「課程實務性」高度敏感。鎖定此客群能直接承接具明確升學意圖的主動搜尋流量。',
  },
  {
    index: '02',
    name: '在職行銷企劃與品牌從業人員',
    ageRange: '25 – 35 歲',
    coreNeed: '職涯升遷、跨出執行層並強化策略管理視野',
    searchBehavior: '搜尋「逢甲碩士在職專班」、「在職進修」、「品牌經理」、「行銷職涯」等職務與學位字組。',
    originRationale:
      '中台灣（特別是大台中都會區）擁有龐大製造業升級與品牌電商從業人口，許多行銷人員具備 2–5 年實務經驗卻缺乏系統性商管與策略架構，渴望透過「行銷碩士」與「在職專班」完成學歷與職能雙重升級。',
  },
  {
    index: '03',
    name: '跨領域轉職與數據行銷潛力族群',
    ageRange: '23 – 32 歲',
    coreNeed: '切入高成長 AI 行銷與數據決策領域',
    searchBehavior: '搜尋「AI行銷」、「大數據行銷」、「行銷科技」、「數位轉型」與「數位行銷人才」。',
    originRationale:
      '隨著生成式 AI 與 MarTech 重塑行銷產業，傳統文字或視覺背景的工作者急需補強「數據分析」與「科技應用」能力。將行銷科技與 AI 納入目標客群訊號，能吸引高潛力跨領域申請者並凸顯逢甲商學院的前瞻定位。',
  },
];

export const KEYWORD_CLUSTERS: KeywordClusterSummary[] = [
  {
    id: 'brand',
    index: '01',
    title: '品牌與校系核心字',
    count: 10,
    funnelRole: '底層轉換防衛 · 高精準品牌意圖',
    rationale:
      '針對已知悉「逢甲大學」或直接搜尋本校商學院、碩士班與在職專班的受眾建立搜尋防衛網，確保潛在考生在比較不同學校時，第一時間接觸官方招生訊息與品牌價值主張。',
  },
  {
    id: 'discipline',
    index: '02',
    title: '行銷專業學科領域字',
    count: 10,
    funnelRole: '中層興趣媒合 · 專業知識檢索',
    rationale:
      '涵蓋從傳統「行銷管理」、「消費者行為」到現代「數位行銷」、「社群行銷」、「整合行銷」等核心課綱概念，精準對接對行銷專業感興趣的學習者，並建立逢甲課程完整的專業聯想。',
  },
  {
    id: 'admissions',
    index: '03',
    title: '升學意圖與學位轉換字',
    count: 10,
    funnelRole: '中下層決策評估 · 競品與排行比較',
    rationale:
      '捕捉尚未決定就讀哪一所學校、但已產生「研究所推薦」、「碩士進修」、「研究所考試」明確行動意圖的族群，透過高相關度的招生廣告將泛搜流量導流至逢甲大學行銷碩士班。',
  },
  {
    id: 'career',
    index: '04',
    title: '職涯發展與目標職務字',
    count: 10,
    funnelRole: '上中層需求喚起 · 職能焦慮與進階',
    rationale:
      '將碩士學位與「行銷企劃」、「品牌經理」、「市場分析」及「職涯發展」直接掛鉤，回應目標客群「唸碩士對未來找工作或升遷有何幫助」的核心痛點，擴大潛在受眾池。',
  },
  {
    id: 'martech',
    index: '05',
    title: '前瞻科技與跨領域商管字',
    count: 10,
    funnelRole: '差異化破圈 · AI 與廣義商管流量',
    rationale:
      '納入了「AI行銷」、「大數據行銷」、「行銷科技」、「數位轉型」等高趨勢關鍵字，同時搭配「商管研究所」、「管理碩士」兩個泛商管入口字，兼顧前瞻差異化定位與廣泛商管考生的觸及覆蓋率。',
  },
];

export const KEYWORDS: KeywordItem[] = [
  // Group 1: Brand (1-10)
  { id: 1, term: '逢甲大學', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '品牌防衛' },
  { id: 2, term: '逢甲大學行銷', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '校系直搜' },
  { id: 3, term: '逢甲行銷碩士班', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '精準學程' },
  { id: 4, term: '逢甲大學研究所', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '校級升學' },
  { id: 5, term: '逢甲研究所招生', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '即時招生' },
  { id: 6, term: '逢甲大學碩士班', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '校級學位' },
  { id: 7, term: '逢甲行銷研究所', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '同義變體' },
  { id: 8, term: '逢甲大學商學院', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '學院背書' },
  { id: 9, term: '逢甲碩士在職專班', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '在職進修' },
  { id: 10, term: '逢甲大學招生', clusterId: 'brand', clusterLabel: '品牌與校系核心字', intentStage: '廣泛招生' },

  // Group 2: Discipline (11-20)
  { id: 11, term: '行銷管理', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '核心理論' },
  { id: 12, term: '數位行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '熱門領域' },
  { id: 13, term: '品牌行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '策略管理' },
  { id: 14, term: '社群行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '實務操作' },
  { id: 15, term: '網路行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '泛搜長尾' },
  { id: 16, term: '整合行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '跨媒策略' },
  { id: 17, term: '內容行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '創意溝通' },
  { id: 18, term: '策略行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '高階決策' },
  { id: 19, term: '國際行銷', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '全球視野' },
  { id: 20, term: '消費者行為', clusterId: 'discipline', clusterLabel: '行銷專業學科領域字', intentStage: '市場洞察' },

  // Group 3: Admissions (21-30)
  { id: 21, term: '行銷碩士', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '學位目標' },
  { id: 22, term: '行銷研究所', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '品類主字' },
  { id: 23, term: '行銷研究所推薦', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '口碑比較' },
  { id: 24, term: '行銷碩士班', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '學制確認' },
  { id: 25, term: '研究所推薦', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '泛升學比較' },
  { id: 26, term: '碩士班招生', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '報名意圖' },
  { id: 27, term: '研究所考試', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '備考族群' },
  { id: 28, term: '碩士進修', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '進修動機' },
  { id: 29, term: '碩士學位', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '學歷認證' },
  { id: 30, term: '在職進修', clusterId: 'admissions', clusterLabel: '升學意圖與學位轉換字', intentStage: '上班族進修' },

  // Group 4: Career (31-40)
  { id: 31, term: '行銷企劃', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '核心職務' },
  { id: 32, term: '品牌經理', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '高階目標' },
  { id: 33, term: '數位行銷人才', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '人才規格' },
  { id: 34, term: '行銷企劃人才', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '職能對標' },
  { id: 35, term: '市場分析', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '分析能力' },
  { id: 36, term: '行銷職涯', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '職涯規劃' },
  { id: 37, term: '行銷工作', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '就業關聯' },
  { id: 38, term: '行銷專業能力', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '能力養成' },
  { id: 39, term: '企業管理', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '商管基石' },
  { id: 40, term: '職涯發展', clusterId: 'career', clusterLabel: '職涯發展與目標職務字', intentStage: '長期價值' },

  // Group 5: MarTech & Broad Business (41-50)
  { id: 41, term: 'AI行銷', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '前瞻趨勢' },
  { id: 42, term: '大數據行銷', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '數據賦能' },
  { id: 43, term: '數據分析', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '量化技能' },
  { id: 44, term: '電商行銷', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '通路實務' },
  { id: 45, term: '社群媒體經營', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '媒體生態' },
  { id: 46, term: '行銷科技', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: 'MarTech定位' },
  { id: 47, term: '人工智慧與行銷', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '跨界融合' },
  { id: 48, term: '數位轉型', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '產業需求' },
  { id: 49, term: '商管研究所', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '泛商管流量' },
  { id: 50, term: '管理碩士', clusterId: 'martech', clusterLabel: '前瞻科技與跨領域商管字', intentStage: '廣義學位' },
];

export const HEADLINES: HeadlineItem[] = [
  {
    id: 1,
    text: '逢甲大學行銷碩士班',
    angle: 'brand',
    angleLabel: '品牌主標識別',
    strategySummary: '精準校系名稱錨定',
    rationale: '作為廣告第一順位品牌錨點，直接對應搜尋字組，能在 0.5 秒內建立官方權威感與最高關鍵字關聯度（Quality Score）。',
  },
  {
    id: 2,
    text: '逢甲行銷研究所招生中',
    angle: 'recruitment',
    angleLabel: '即時招生狀態',
    strategySummary: '明確時效與招生訊號',
    rationale: '加入「招生中」的動態狀態詞，為瀏覽搜尋結果的準考生提供明確行動窗口，過濾無效流量並提升高意圖點擊率。',
  },
  {
    id: 3,
    text: '想學行銷就選逢甲',
    angle: 'brand',
    angleLabel: '品牌主標識別',
    strategySummary: '口語化直接心智占領',
    rationale: '以直白、具記憶點的口語句式建立品牌首選心智，特別適合在最高成效廣告活動（PMax）的探索與多媒體版位中快速吸睛。',
  },
  {
    id: 4,
    text: '培養你的行銷競爭力',
    angle: 'capability',
    angleLabel: '能力價值承諾',
    strategySummary: '聚焦個人競爭護城河',
    rationale: '直擊應屆生與上班族對職場淘汰的焦慮，將「讀碩士」轉化為具體可感知的「競爭力投資」，強化點擊動機。',
  },
  {
    id: 5,
    text: '掌握數位行銷新趨勢',
    angle: 'trend',
    angleLabel: '數位數據趨勢',
    strategySummary: '對齊產業前端脈動',
    rationale: '回應「數位行銷」、「數位轉型」關鍵字群，傳達逢甲課程不流於純理論、而是緊貼當代數位產業實務的現代化形象。',
  },
  {
    id: 6,
    text: '開啟你的行銷新未來',
    angle: 'career',
    angleLabel: '職涯升級願景',
    strategySummary: '正面未來願景投射',
    rationale: '運用願景型動詞「開啟」，激發對未來職涯抱有憧憬的潛在申請者產生情感共鳴，適合與專業理性的標題形成組合互補。',
  },
  {
    id: 7,
    text: '讓專業成為你的優勢',
    angle: 'capability',
    angleLabel: '能力價值承諾',
    strategySummary: '專業賦能個人品牌',
    rationale: '從「非本科或想深造者」的角度切入，強調系統化行銷訓練能將個人興趣轉化為無可取代的職場籌碼。',
  },
  {
    id: 8,
    text: '從行銷知識到實務應用',
    angle: 'capability',
    angleLabel: '能力價值承諾',
    strategySummary: '消弭學用落差疑慮',
    rationale: '針對市場對研究所「重理論輕實務」的常見疑慮提出正面解答，突顯產學接軌與個案研討的辦學特色。',
  },
  {
    id: 9,
    text: '打造全方位行銷人才',
    angle: 'capability',
    angleLabel: '能力價值承諾',
    strategySummary: '完整 T 型人才培育定位',
    rationale: '呼應「整合行銷」、「數位行銷人才」等關鍵字，向雇主與學生雙方傳達本碩士班兼具策略廣度與執行深度的培養目標。',
  },
  {
    id: 10,
    text: '提升專業開創職涯新局',
    angle: 'career',
    angleLabel: '職涯升級願景',
    strategySummary: '鎖定在職與轉職突破',
    rationale: '「開創職涯新局」精準命中面臨升遷卡關或想跨領域轉職的 25–35 歲在職族群，賦予進修明確的回報預期。',
  },
  {
    id: 11,
    text: '行銷碩士進修首選',
    angle: 'brand',
    angleLabel: '品牌主標識別',
    strategySummary: '品類權威與比較優勢',
    rationale: '對應「行銷研究所推薦」、「碩士進修」等比較型搜尋字，以「首選」定調品牌自信，縮短受眾在多校之間的猶豫期。',
  },
  {
    id: 12,
    text: '用創意與策略改變市場',
    angle: 'trend',
    angleLabel: '數位數據趨勢',
    strategySummary: '兼具感性創意與理性策略',
    rationale: '行銷的本質在於創意與策略並重，此標題能吸引對品牌企劃、內容行銷有熱忱的創造型人才，豐富素材庫的多樣性。',
  },
  {
    id: 13,
    text: '培養數據分析與行銷力',
    angle: 'trend',
    angleLabel: '數位數據趨勢',
    strategySummary: '量化思維與 MarTech 融合',
    rationale: '明確結合「數據分析」與「行銷力」，精準承接「AI行銷」、「大數據行銷」組群流量，展現跨領域量化研究實力。',
  },
  {
    id: 14,
    text: '逢甲行銷助你職涯升級',
    angle: 'career',
    angleLabel: '職涯升級願景',
    strategySummary: '品牌背書結合職涯成果',
    rationale: '將「逢甲行銷」品牌與「職涯升級」結果綁定在單一短句中，即便獨立輪播露出也能完整傳達「誰＋為你帶來什麼好處」。',
  },
  {
    id: 15,
    text: '現在就開啟你的碩士之路',
    angle: 'recruitment',
    angleLabel: '即時招生狀態',
    strategySummary: '強效行動呼籲 (CTA)',
    rationale: '以時間副詞「現在就」製造即時行動推力，扮演 15 組標題中的臨門一腳角色，促進點擊前往招生簡章頁面。',
  },
];

export const DESCRIPTIONS: DescriptionItem[] = [
  {
    id: 1,
    text: '想提升行銷專業能力？選擇逢甲大學行銷碩士班，開啟專業進修新篇章！',
    rhetoricType: '痛點提問 ＋ 品牌解答 ＋ 價值行動',
    targetPersona: '全體潛在申請者（通用主力說明）',
    rationale:
      '採用經典的「問句開場」策略，在搜尋結果頁中迅速與使用者的內在需求產生對話感；中段立即給出「逢甲大學行銷碩士班」完整解方，最後以正面展望收尾，確保在任何標題組合下都具備高轉換力。',
  },
  {
    id: 2,
    text: '把握進修機會，拓展行銷專業視野！立即了解逢甲行銷研究所招生資訊。',
    rhetoricType: '行動急迫感 ＋ 視野價值 ＋ 明確 CTA',
    targetPersona: '已進入比較評估階段的準考生',
    rationale:
      '聚焦「招生資訊」與「立即了解」的轉換導向文案。透過「把握進修機會」提示招生時程的稀缺性，並將目標導引至報名簡章或說明會頁面，有效承接高意圖搜尋流量。',
  },
  {
    id: 3,
    text: '對行銷充滿熱情嗎？從專業學習出發，累積實力，讓你的未來擁有更多可能！',
    rhetoricType: '情感共鳴 ＋ 學習路徑 ＋ 未來賦能',
    targetPersona: '應屆畢業生與跨領域轉職者',
    rationale:
      '不同於前兩則的理性訴求，此則刻意從「熱情」切入，降低跨領域學生或剛起步者對研究所門檻的心理距離，傳達「從學習出發、逐步累積實力」的包容與成長氛圍。',
  },
  {
    id: 4,
    text: '提升行銷專業素養，掌握市場趨勢，培養競爭優勢，為職涯發展創造更多機會！',
    rhetoricType: '四段遞進式價值主張（素養 → 趨勢 → 優勢 → 職涯）',
    targetPersona: '在職進修人士與目標管理職族群',
    rationale:
      '運用緊湊的四字格節奏（專業素養、市場趨勢、競爭優勢、職涯發展），在有限的 70 個半形字元內堆疊出最高資訊密度，精準回應在職人士最關心的「投資報酬率」與職場競爭力提升。',
  },
];

export function buildPlainTextReport(): string {
  const lines: string[] = [];
  lines.push('【逢甲大學行銷碩士班 Google Ads 廣告投放策略與成效結案報告】');
  lines.push(`廣告活動名稱：${CAMPAIGN_META.campaignName}（${CAMPAIGN_META.campaignType}）`);
  lines.push(`活動 ID：${CAMPAIGN_META.campaignId}｜觀測區間：${CAMPAIGN_META.dataRange}`);
  lines.push(
    `實測成效：曝光 ${CAMPAIGN_META.metrics.impressions.toLocaleString()} 次｜點擊 ${CAMPAIGN_META.metrics.clicks} 次｜點閱率 ${CAMPAIGN_META.metrics.ctr}｜總費用 ${CAMPAIGN_META.metrics.cost}｜平均單次點擊出價 ${CAMPAIGN_META.metrics.avgCpc}`
  );
  lines.push('');
  lines.push('一、目標客群與 50 組關鍵字選用由來');
  lines.push('（一）目標客群設定由來');
  AUDIENCE_SEGMENTS.forEach((seg) => {
    lines.push(`${seg.index}. ${seg.name}（${seg.ageRange}）：${seg.originRationale}`);
  });
  lines.push('');
  lines.push('（二）50 組關鍵字分層佈局由來');
  KEYWORD_CLUSTERS.forEach((cluster) => {
    const terms = KEYWORDS.filter((k) => k.clusterId === cluster.id)
      .map((k) => k.term)
      .join('、');
    lines.push(`${cluster.index}. ${cluster.title}（${cluster.count}組）— ${cluster.funnelRole}`);
    lines.push(`   選用由來：${cluster.rationale}`);
    lines.push(`   關鍵字列表：${terms}`);
  });
  lines.push('');
  lines.push('二、15 則廣告標題檢核與撰寫由來（上限 30 半形字元）');
  HEADLINES.forEach((h) => {
    const len = getHalfWidthLength(h.text);
    lines.push(`${String(h.id).padStart(2, '0')}. ${h.text}（${len}/30 半形字）[${h.angleLabel}]`);
    lines.push(`    撰寫由來：${h.rationale}`);
  });
  lines.push('');
  lines.push('三、4 項廣告說明檢核與撰寫由來（上限 90 半形字元）');
  DESCRIPTIONS.forEach((d) => {
    const len = getHalfWidthLength(d.text);
    lines.push(`${String(d.id).padStart(2, '0')}. ${d.text}（${len}/90 半形字）[${d.rhetoricType}]`);
    lines.push(`    撰寫由來：${d.rationale}`);
  });
  return lines.join('\n');
}
