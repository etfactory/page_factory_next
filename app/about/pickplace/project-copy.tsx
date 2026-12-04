import { FiBarChart2, FiCalendar, FiDownload, FiLayers, FiMapPin, FiMonitor, FiUsers } from "react-icons/fi";

const ko = {
  hero: {
    title: "이 동네에 카페를",
    emphasis: "열어도 될까?",
    intro: <>카페 후보지 두 곳을 비교하려면 인구와 점포 수, 매출 자료를 각각 찾아야 했어요. 흩어진 자료를 동네별로 모아 볼 수 있도록 <strong>AI 기반 상권 진단 서비스 PickPlace</strong>를 만들었어요.</>,
    backgroundLink: "개발 배경 보기",
    demoLink: "시연 영상 보기",
    imageAlt: "카페와 주택이 모인 동네 모형 위에 짙은 녹색 위치 핀이 떠 있는 일러스트",
  },
  details: [
    { icon: FiCalendar, label: "프로젝트 기간", value: "2026.09 — 2026.12" },
    { icon: FiUsers, label: "개발팀", value: "터잡이 · GroundBreakers" },
    { icon: FiMonitor, label: "플랫폼", value: "지도 기반 웹 서비스" },
    { icon: FiLayers, label: "분석 단위", value: "행정동 × 업종" },
  ],
  overview: {
    label: "서비스 소개",
    title: "지도에서 시작하는 상권 분석",
    intro: "행정안전부 주민등록인구와 소상공인시장진흥공단 상가정보를 행정동별로 모으고, 서울에서는 상권분석서비스의 분기별 추정매출과 점포 자료까지 연결했어요.",
    imageAlt: "카카오맵 위에서 서울시 종로구 청운효자동과 카페 업종을 선택한 실제 서비스 화면",
    caption: "청운효자동 카페 분석을 요청하는 화면",
    steps: [
      {
        icon: FiMapPin,
        title: "관심 있는 동네와 업종 선택",
        description: "카카오맵에서 위치를 찾고 행정동과 업종을 골라요. 집계 범위는 선택한 행정동 전체예요.",
      },
      {
        icon: FiBarChart2,
        title: "같은 업종의 규모와 흐름 확인",
        description: "전국 등록인구와 업소 수를 확인해요. 서울에서 매출·점포 이력이 검증된 업종은 상세 지표도 볼 수 있어요.",
      },
      {
        icon: FiDownload,
        title: "후보지별 결과를 답사에 활용",
        description: "선택해 저장한 결과는 브라우저에 최근 20건까지 남아요. 지표와 기준 시점이 담긴 PDF를 내려받아 다른 동네와 비교해요.",
      },
    ],
  },
  caseStudy: {
    label: "분석 사례",
    title: "청운효자동의 카페 상권은?",
    intro: "서울 종로구 청운효자동 주민센터 주변을 선택했어요. 9월 인구·업소 현황과 서울시 ‘커피-음료’ 업종의 분기별 매출 이력을 함께 살펴봤어요.",
    indicators: [
      { label: "등록인구", value: 10601, unit: "명", note: "2026년 9월 말 주민등록인구" },
      { label: "카페 수록 업소", value: 80, unit: "곳", note: "2026년 9월 상가정보에 수록된 카페" },
      { label: "매출 성장률 추정", value: -9.2, fractionDigits: 1, unit: "%", note: "2026년 4분기 전년 동기 대비 연구용 추정치" },
      { label: "관측 위험 지수", value: 27.5, fractionDigits: 1, unit: "/ 100", note: "2026년 2분기 매출 변화와 폐업 부담" },
    ],
    methodTitle: "점포당 주민 수는 어떻게 구했나요?",
    method: "80곳은 9월 상가정보에 ‘카페’로 수록된 업소 수예요. 점포당 주민 수를 계산할 때는 서울시 ‘커피-음료’ 점포 자료와 인구의 기준일을 6월 말로 맞췄어요.",
    calculation: <>6월 말 등록인구 <b>10,682명</b> ÷ 커피·음료 점포 <b>124곳</b></>,
    result: <>점포 한 곳당 주민 <strong>86.15명</strong></>,
    visitTitle: "답사할 때 무엇을 살펴볼까요?",
    visit: "2분기까지의 이력으로는 청운효자동 커피·음료 업종의 4분기 매출이 전년 동기보다 9.2% 낮을 것으로 추정했어요. 시연 당시에는 4분기 실적을 확인하기 전이었어요. 후보지를 답사할 때는 시간대별 방문객과 주변 카페 밀집도를 살펴보세요.",
    screenshotLink: "시연 당시 상세 분석 화면 보기",
    imageAlt: "청운효자동 커피·음료 분석 카드. 점포당 주민 수 86.15명, 점포 밀집도 1제곱킬로미터당 48.03곳이 함께 표시돼요.",
  },
  technology: {
    label: "기술 구성",
    title: "조회에서 추정까지",
    architecture: [
      ["지도에서 동네를 바꿀 때", "React · TypeScript · Vite", "다른 동네를 선택하면 이전 요청을 취소해요. 결과를 표시하기 직전에도 행정동과 업종을 대조해, 먼저 선택한 동네의 응답이 뒤늦게 지도를 바꾸는 일을 막았어요."],
      ["인구와 업소 수를 읽을 때", "NGINX · Spring Boot · MySQL", "하나의 요청에서는 같은 버전의 통계를 읽어요. 원자료에서 해당 업종의 수록 업소가 없다고 확인했을 때만 0곳으로 표시해요. 분류나 경계가 맞지 않아 합계를 낼 수 없으면 그 이유를 적어요."],
      ["상세 지표를 계산할 때", "FastAPI · Huber 회귀", "기본 현황을 조회한 뒤, 검증된 매출·점포 이력이 있는 지표만 계산해요. 특정 지표의 자료가 부족하면 그 이유와 함께 나머지 분석 결과를 보여줘요."],
    ],
    modelTitle: "모델은 어떻게 검증했나요?",
    training: "서울시 자료에서 다섯 분기 연속 매출 이력이 있는 행정동·업종을 골라 기준 분기별 학습 표본 258,926건을 만들었어요. 매출이 급변한 일부 동네가 전체 추정에 미치는 영향을 줄이기 위해 Huber 회귀를 선택했어요.",
    evaluation: "커피 전문점·분식 전문점·제과점을 대상으로 2025년 3·4분기를 기준 삼아 평가했어요. 매출이 전년 동기와 같다고 가정했을 때보다 다음 분기의 평균 오차가 6.2%p 작았어요.",
    tableCaption: "서울 3개 업종의 과거 분기 평균절대오차",
    tableHeaders: ["추정 시점", "평가 건수", "성장률 0% 가정", "Huber 회귀"],
    nextQuarter: "다음 분기",
    twoQuarters: "두 분기 뒤",
    sampleUnit: "건",
    errorUnit: "%p",
  },
};

const en: typeof ko = {
  hero: {
    title: "Should I open",
    emphasis: "a café here?",
    intro: <>To compare two café locations, a prospective owner had to look up population, shop counts and sales in separate places. We built <strong>PickPlace</strong> to bring those figures together by neighborhood and use machine learning to estimate sales trends.</>,
    backgroundLink: "Why we built it",
    demoLink: "Watch the demo",
    imageAlt: "A green map pin floats above a miniature neighborhood of cafés and homes.",
  },
  details: [
    { icon: FiCalendar, label: "Project dates", value: "Sep – Dec 2026" },
    { icon: FiUsers, label: "Team", value: "GroundBreakers" },
    { icon: FiMonitor, label: "Platform", value: "Map-based web app" },
    { icon: FiLayers, label: "Unit of analysis", value: "Neighborhood × industry" },
  ],
  overview: {
    label: "How it works",
    title: "Explore a neighborhood on the map",
    intro: "PickPlace matches resident registration figures from the Ministry of the Interior and Safety with business listings from the Small Enterprise and Market Service for each administrative neighborhood. In Seoul, it also draws on the city’s quarterly sales estimates and shop counts.",
    imageAlt: "The Korean map interface with Cheongunhyoja-dong in Jongno-gu, Seoul selected and the industry set to cafés.",
    caption: "Selecting cafés in Cheongunhyoja-dong for analysis.",
    steps: [
      {
        icon: FiMapPin,
        title: "Choose a neighborhood and an industry",
        description: "Find a location on KakaoMap, then pick an administrative neighborhood and a business category. The figures cover the whole neighborhood.",
      },
      {
        icon: FiBarChart2,
        title: "See how local businesses are doing",
        description: "Check registered population and business counts nationwide. For Seoul, additional indicators are available where we could verify historical sales and shop records.",
      },
      {
        icon: FiDownload,
        title: "Take the results on a site visit",
        description: "The browser keeps up to 20 of your most recently saved analyses. Download a PDF with the figures and their reference dates to compare locations in the field.",
      },
    ],
  },
  caseStudy: {
    label: "Case study",
    title: "Cafés in Cheongunhyoja-dong",
    intro: "We picked a spot near the Cheongunhyoja-dong community center in Jongno-gu, Seoul. We looked at September population and café listings alongside the city’s quarterly sales history for its coffee and beverage category.",
    indicators: [
      { label: "Registered population", value: 10601, unit: "", note: "Residents registered at the end of September 2026" },
      { label: "Listed cafés", value: 80, unit: "", note: "Cafés in the September 2026 business listings" },
      { label: "Estimated sales growth", value: -9.2, fractionDigits: 1, unit: "%", note: "Research estimate for Q4 2026, year over year" },
      { label: "Observed risk index", value: 27.5, fractionDigits: 1, unit: "/ 100", note: "Based on sales changes and closures in Q2 2026" },
    ],
    methodTitle: "How many residents are there per shop?",
    method: "The September listings include 80 businesses classified as cafés. To calculate residents per shop, we used a different source and matched dates. Both the population count and Seoul’s count of coffee and beverage shops are from the end of June.",
    calculation: <><b>10,682</b> registered residents ÷ <b>124</b> coffee and beverage shops</>,
    result: <><strong>86.15</strong> residents per shop</>,
    visitTitle: "What should you check on site?",
    visit: "Using data through Q2, the model estimated that Q4 sales for the neighborhood’s coffee and beverage shops would be 9.2% lower than a year earlier. Actual Q4 sales were still unavailable at the time of the demo. On a site visit, look at foot traffic at different times of day and how closely cafés cluster around the location.",
    screenshotLink: "View the analysis screen from the demo (in Korean)",
    imageAlt: "The Korean results screen for coffee and beverage shops in Cheongunhyoja-dong shows 86.15 residents per shop and 48.03 shops per square kilometer.",
  },
  technology: {
    label: "Technology",
    title: "From a map search to a sales estimate",
    architecture: [
      ["Switching neighborhoods", "React · TypeScript · Vite", "When someone selects another neighborhood, we cancel the previous request. Before displaying the result, we check the neighborhood and industry again so a late response cannot switch the map back."],
      ["Looking up residents and shops", "NGINX · Spring Boot · MySQL", "Each request reads a single version of the statistics. A count of zero means we verified that the source lists no shops in that category. When boundaries or classifications prevent a reliable count, we explain why."],
      ["Calculating local indicators", "FastAPI · Huber regression", "After retrieving the basic figures, we calculate indicators from verified sales and shop histories. When an indicator lacks the data it needs, the results explain the gap and show the other available figures."],
    ],
    modelTitle: "How did we test the model?",
    training: "We built 258,926 training samples from Seoul’s records, using neighborhood–industry pairs with five consecutive quarters of sales history. Each sample has a reference quarter. We chose Huber regression to limit the influence of a few neighborhoods with unusually large sales swings.",
    evaluation: "We tested forecasts for coffee shops, Korean snack shops and bakeries using Q3 and Q4 2025 as reference quarters. For the following quarter, the model’s mean absolute error was 6.2 percentage points lower than a baseline that assumed sales would match the previous year.",
    tableCaption: "Mean absolute error for three Seoul industries (percentage points)",
    tableHeaders: ["Forecast horizon", "Samples", "Zero growth", "Huber regression"],
    nextQuarter: "One quarter ahead",
    twoQuarters: "Two quarters ahead",
    sampleUnit: "",
    errorUnit: "",
  },
};

export const projectCopy = { ko, en };
