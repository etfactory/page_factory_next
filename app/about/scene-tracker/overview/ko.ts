import type { OverviewCopy } from "./types";

export const ko: OverviewCopy = {
  metadata: {
    title: "Scene Tracker | pageFactory",
    description:
      "좋아하는 작품의 촬영지를 실제 여행으로 연결하는 Scene Tracker 프로젝트 소개",
  },
  header: {
    homeAriaLabel: "pageFactory 홈으로",
    navAriaLabel: "Scene Tracker 페이지 탐색",
    localeSwitchLabel: "페이지 언어 선택",
    download: "앱 다운로드",
  },
  hero: {
    titleLead: "장면을 따라,",
    titleEmphasis: "여행이 시작됩니다.",
    explore: "프로젝트 살펴보기",
  },
  statement: {
    titleLead: "촬영지는 흩어져 있고,",
    titleBefore: "여행에는 ",
    titleHighlight: "맥락",
    titleAfter: "이 필요합니다.",
    body: [
      "작품 소개, 블로그, SNS에 흩어진 촬영지 정보는 정확한 위치와 주변 여행정보가 부족합니다.",
      "Scene Tracker는 장소의 근거를 확인하고 데이터를 결합해 “오늘 실제로 다녀올 수 있는가?”에 답합니다.",
    ],
  },
  features: {
    title: ["장면을 발견하는 순간부터", "길을 나서는 순간까지."],
    items: [
      {
        title: "작품에서 시작하는 탐색",
        description:
          "드라마·영화·예능 작품명을 검색하고 자동완성으로 저장된 작품을 찾습니다. 공개 근거가 연결된 촬영지 후보를 확인할 수 있습니다.",
      },
      {
        title: "여행에 필요한 맥락",
        description:
          "촬영지 좌표를 기준으로 날씨와 반경 3km의 관광지·문화시설·음식점을 한 번에 살펴봅니다.",
      },
      {
        title: "내 조건에 맞춘 준비",
        description:
          "동행, 이동수단, 보행 편의, 관심사를 저장해 장소 상세에서 필요한 방문 정보를 안내합니다.",
      },
      {
        title: "직접 만드는 여행 코스",
        description:
          "저장한 장소를 골라 순서를 직접 정하거나 Gemini AI가 제안한 순서를 확인 후 적용합니다. 첫 방문지를 유지한 직선거리 기반 참고용이며, 실제 이동 경로나 최단 경로를 보장하지 않습니다. 길찾기는 외부 지도 앱으로 연결합니다.",
      },
      {
        title: "여행이 쌓이는 방문 기록",
        description:
          "방문 기록과 코스 진행률, 방문 장소 수에 따른 스탬프를 확인합니다. 수동 기록은 로그인 시 서버에 동기화하고, 동의한 자동 방문 기록은 앱 사용 중에만 판정해 기기에 보관합니다.",
      },
      {
        title: "함께 채우는 촬영지",
        description:
          "회원이 촬영지와 근거를 제보하면 운영자가 보완·승인·병합 과정을 거쳐 검수된 장소로 발행합니다.",
      },
    ],
  },
  flow: {
    title: ["정보를 모으는 앱이 아니라,", "신뢰를 연결하는 흐름."],
    steps: [
      "좋아하는 작품을 검색합니다.",
      "출처가 연결된 촬영지 후보를 확인합니다.",
      "장소를 저장하고 방문 순서를 직접 정합니다.",
      "지도와 구간별 길찾기를 따라 이동합니다.",
      "방문을 기록하고 코스 진행률을 확인합니다.",
    ],
  },
  system: {
    title: ["AI는 찾고,", "근거와 경계가 확인합니다."],
    body: "미등록 작품은 공개 근거를 바탕으로 촬영지 후보를 조사합니다. 결과는 확정 사실과 분리해 저장하고, 좌표를 추측하거나 외부에서 제공하는 장소 정보에 억지로 연결하지 않습니다. 현장 확인에 쓰는 현재 위치는 단말기 안에서만 처리합니다.",
    checks: [
      "동일 작품 결과 DB 재사용으로 중복 호출 방지",
      "원문 URL·게시자·근거 문장·조사 시각 저장",
      "현재 좌표·정확도·자동 방문 판정의 서버 전송 차단",
      "이메일·위치·자유 검색어 없는 최소 운영 지표",
    ],
    nodes: [
      { title: "작품 검색", detail: "DB 우선 조회" },
      { title: "근거 기반 조사", detail: "Gemini Grounding" },
      { title: "주변 여행정보", detail: "반경 3km 실시간 조회" },
      { title: "관리자 검수·발행", detail: "AI 후보 · 회원 제보" },
    ],
  },
  status: {
    title: ["검색부터 방문 기록까지,", "출시 후에도 개선하는 여행 앱."],
    body: "앱 화면은 한국어·영어·일본어·중국어 간체·중국어 번체의 5개 언어를 지원합니다. 장소·날씨·촬영지 정보는 한국관광공사 다국어 API와 기계 번역으로 선택한 언어에 맞춰 보여 줍니다. 여행정보 연결, 작품 검색 자동완성, 방문 기록 기반 스탬프를 제공합니다. 1.0.4에서는 AI 방문 순서 추천을 추가했습니다. 1.1.0에서는 동명 작품 검색과 iPhone Duo 화면 배치를 개선하고, 방문 기록과 화면 이동을 다듬었습니다. 자료 제공처는 장소 상세 화면에서 확인할 수 있습니다. 개인화 순위 추천과 실제 이동 경로 최적화는 향후 검토 범위이며, 설치 가능한 버전은 App Store에서 확인할 수 있습니다.",
    implemented: {
      summary: "5개 언어 지원: 한국어·영어·일본어·중국어 간체·번체",
      detail: "다국어 장소·날씨·촬영지 정보 · 검색 자동완성 · 코스 · 지도 연결 · 방문 기록 · 스탬프",
    },
    planned: {
      summary: "향후 검토할 기능",
      detail: "개인화 순위 추천 · 실제 이동 경로 최적화",
    },
    stack: {
      travelData: "여행정보 · 촬영지 정보 · 기상청 날씨",
      research: "Gemini Grounding · 근거 저장 · 관리자 검수",
      trust: "이메일 확인 · 관리자 TOTP MFA · 요청 제한",
      operations: "AWS Lightsail 서울 · PostgreSQL · 최소수집 지표",
      delivery: "EAS Build · TestFlight 실기기 검증 · 스토어 서명",
    },
  },
  cta: {
    titleLead: "좋아했던 장면을,",
    titleHighlight: "당신의 여행으로.",
    appStoreAlt: "App Store에서 Scene Tracker 다운로드",
    backHome: "pageFactory로 돌아가기",
    privacy: "개인정보 처리방침",
    updates: "업데이트 내역",
  },
};
