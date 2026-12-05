export const releaseNotes = [
  {
    version: "1.1.0",
    date: null,
    ko: {
      title: "원하는 작품을 찾고, 장면을 따라",
      summary: "작품 검색과 iPhone Duo 화면 배치를 개선하고, 방문 기록과 화면 이동을 다듬었습니다.",
      changes: [
        "같은 제목의 영화나 드라마를 공개 연도, 작품 유형, 제작 국가로 구분할 수 있도록 개선했습니다.",
        "공개 연도나 배우 이름을 단서로 추가해 작품을 다시 검색할 수 있습니다.",
        "작품 후보가 검색창 바로 아래에 표시됩니다. iPhone에서는 화면의 작품 검색 버튼을 누르면 키보드가 닫힙니다. 검색에 실패하면 알림으로 안내합니다.",
        "iPhone Duo의 화면 너비에 맞춰 주요 화면의 배치를 조정했습니다. 넓은 화면에서는 검색창과 결과, 코스 지도와 방문 순서를 각각 나란히 볼 수 있습니다.",
        "계정을 바꿨을 때 이전 계정의 방문 기록이 남아 보이던 문제를 수정했습니다.",
        "방문 기록과 여행 코스를 편집할 때 저장과 뒤로 가기 동작을 개선했습니다.",
        "홈, 내 여행, 코스 화면의 반복 표기를 줄이고, 자료 제공처는 장소 상세 화면에서 확인할 수 있도록 정리했습니다.",
        "오늘은 커피 향이 좋습니다.",
      ],
    },
    en: {
      title: "Find the right title and follow the scene",
      summary: "Improved title search, iPhone Duo layouts, visit history, and navigation.",
      changes: [
        "Movies and series with the same title are now easier to tell apart by release year, format, and country of production.",
        "Added the option to search again using a detail such as the release year or a cast member.",
        "Title matches now appear below the search field. On iPhone, the on-screen search button dismisses the keyboard. An alert appears if a search fails.",
        "Adjusted layouts for iPhone Duo. Wider screens can show search and results side by side, or a route map alongside its stops in visit order.",
        "Fixed an issue where visit history from a previous account could remain visible after switching accounts.",
        "Improved saving and back navigation when editing visit records and trip routes.",
        "Simplified travel data credits on Home, My Trip, and trip route screens. Data providers are listed on place detail screens.",
        "The coffee smells good today.",
      ],
    },
  },
  {
    version: "1.0.4",
    date: "2026-09-16",
    ko: {
      title: "철저하고, 계획적인 여행",
      summary: "여행 계획을 더 편리하게 세울 수 있도록 개선했습니다.",
      changes: [
        "AI가 여행 코스의 방문 순서를 추천하는 기능을 추가했습니다.",
        "각종 버그를 수정하고 사용성을 개선했습니다.",
        "개발자는 여전히 카페인이 부족합니다.",
      ],
    },
    en: {
      title: "Thorough and planned Travel",
      summary: "Made it easier to create Travel plans.",
      changes: [
        "Added AI-powered stop order suggestions for travel itineraries.",
        "Fixed various bugs and improved usability.",
        "The developer is still running low on caffeine.",
      ],
    },
  },
  {
    version: "1.0.3",
    date: "2026-09-12",
    ko: {
      title: "찾고, 기록하고, 다시 떠나는 여행",
      summary: "작품 검색과 여행 기록을 더 편리하게 다듬었습니다.",
      changes: [
        "저장된 작품을 더 빠르게 찾을 수 있도록 검색 자동완성을 추가했습니다.",
        "방문 기록에 따라 여행 스탬프를 모을 수 있도록 했습니다.",
        "작품 정보와 촬영지를 찾는 검색 과정을 개선했습니다.",
        "화면 표시와 사용 흐름에서 발견된 여러 버그를 수정했습니다.",
        "개발자의 카페인이 부족해 충전이 필요합니다.",
      ],
    },
    en: {
      title: "Find scenes. Keep memories. Travel again.",
      summary: "A smoother way to search titles and keep track of your travels.",
      changes: [
        "Added search autocomplete to help you find saved titles faster.",
        "You can now collect travel stamps as your visit history grows.",
        "Improved how the app searches for title details and filming locations.",
        "Fixed various bugs affecting screen display and navigation.",
        "The developer is running low on caffeine and needs a refill.",
      ],
    },
  },
  {
    version: "1.0.2",
    date: "2026-08-26",
    ko: {
      title: "출시 화면과 기기 사용성 정돈",
      summary: "첫 공개를 준비하며 실제 기기에서 보이는 화면을 안정화했습니다.",
      changes: [
        "iPhone의 상단 안전 영역과 하단 탭 주변 배치를 개선했습니다.",
        "Liquid Glass 탭 아래 콘텐츠까지 스크롤할 수 있도록 여백을 조정했습니다.",
        "시작 화면과 앱 아이콘에 Scene Tracker 브랜드를 적용했습니다.",
      ],
    },
    en: {
      title: "A more polished launch experience",
      summary: "Refined the app on real devices ahead of its first release.",
      changes: [
        "Improved safe-area spacing and bottom-tab layouts on iPhone.",
        "Adjusted scrolling so content remains reachable beneath Liquid Glass tabs.",
        "Applied Scene Tracker branding to the launch screen and app icon.",
      ],
    },
  },
  {
    version: "1.0.1",
    date: null,
    ko: {
      title: "첫 출시 준비를 위한 안정화",
      summary: "초기 버전의 화면·계정·여행 흐름을 점검하고 다듬었습니다.",
      changes: [
        "여러 화면의 스크롤과 안전 영역을 조정했습니다.",
        "앱 실행과 화면 전환 과정의 표시 문제를 개선했습니다.",
      ],
    },
    en: {
      title: "Stability improvements for launch",
      summary: "Refined the initial app experience before release.",
      changes: [
        "Adjusted scrolling and safe-area handling across screens.",
        "Improved presentation during launch and screen transitions.",
      ],
    },
  },
  {
    version: "1.0",
    date: null,
    ko: {
      title: "Scene Tracker의 시작",
      summary: "좋아하는 작품의 촬영지를 실제 여행으로 연결하는 첫 버전입니다.",
      changes: [
        "드라마·영화 작품과 촬영지, 주변 관광정보를 탐색합니다.",
        "장소를 저장하고 나만의 여행 코스를 만듭니다.",
        "방문 기록과 여행 조건을 관리합니다.",
        "회원 계정과 촬영지 제보 기능을 제공합니다.",
      ],
    },
    en: {
      title: "Introducing Scene Tracker",
      summary: "The first step from favorite on-screen scenes to real journeys.",
      changes: [
        "Explore film and drama locations alongside nearby tourism information.",
        "Save places and create personal travel courses.",
        "Manage visit history and travel preferences.",
        "Use an account and submit filming-location suggestions.",
      ],
    },
  },
] as const;

export const releaseVersionRange = {
  oldest: (releaseNotes.at(-1) ?? releaseNotes[0]).version,
  latest: releaseNotes[0].version,
} as const;
