import type { AccountDeletionCopy } from "./types";

export const ko: AccountDeletionCopy = {
  metadata: {
    title: "계정 삭제 요청 | Scene Tracker",
    description:
      "Scene Tracker 앱에 접근할 수 없는 회원을 위한 계정과 연결 데이터 삭제 요청 페이지입니다.",
  },
  header: {
    projectAriaLabel: "Scene Tracker 프로젝트 페이지로",
    localeSwitchLabel: "페이지 언어 선택",
    privacy: "개인정보 처리방침",
  },
  hero: {
    title: "계정 삭제 요청",
    intro:
      "앱을 삭제했거나 로그인할 수 없는 경우에도 이 페이지에서 Scene Tracker 계정과 연결 데이터 삭제를 요청할 수 있습니다.",
  },
  guide: {
    deletedTitle: "삭제되는 정보",
    deletedItems: [
      "이메일·비밀번호 해시·인증 세션·동의 이력",
      "서버에 저장된 방문 기록과 선택 메모",
      "촬영지 제보 원본·근거 URL·계정 연결 검수 이력",
    ],
    timingTitle: "처리 시점",
    timing:
      "계정 접근은 요청 즉시 차단되고 이메일과 인증정보는 즉시 삭제·비식별 처리됩니다. 삭제 대기 데이터는 일반 조회에서 즉시 제외되며 30일 이내 영구 삭제됩니다.",
    deviceTitle: "별도 삭제가 필요한 기기 정보",
    device:
      "저장 장소, 관심 작품, 여행 코스, 여행 조건과 기기 전용 자동 방문 기록은 서버 계정에 저장되지 않습니다. 해당 기기에서 앱 데이터 또는 앱을 직접 삭제해야 합니다.",
  },
  formCard: {
    title: "등록 정보 확인",
    intro:
      "타인의 계정 삭제를 막기 위해 가입 이메일과 현재 비밀번호를 다시 확인합니다.",
    supportQuestion: "비밀번호를 잊었거나 요청이 처리되지 않나요?",
    supportBefore: "",
    supportAfter: "로 문의하기",
    supportSubject: "[Scene Tracker] 계정 삭제 문의",
  },
  footerBack: "프로젝트 페이지로 돌아가기",
  form: {
    notConfigured:
      "웹 계정 삭제 연결을 준비하고 있습니다. 아래 문의 이메일을 이용해주세요.",
    confirmRequired: "삭제 내용을 확인하고 동의해주세요.",
    rejected: "계정 정보가 올바르지 않거나 이미 삭제되었습니다.",
    failed: "계정 삭제 요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.",
    successTitle: "계정 삭제 요청을 완료했습니다",
    successBody:
      "이메일과 인증정보는 즉시 삭제·비식별 처리되었습니다. 서버 방문 기록과 촬영지 제보 원본은 일반 조회에서 즉시 제외되며 30일 이내 영구 삭제됩니다.",
    emailLabel: "가입 이메일",
    emailPlaceholder: "가입한 이메일 주소",
    passwordLabel: "현재 비밀번호",
    passwordPlaceholder: "현재 비밀번호",
    confirmation:
      "계정은 복구할 수 없으며 기기에만 저장된 장소·코스·여행 설정은 앱을 직접 삭제하거나 초기화해야 한다는 내용을 확인했습니다.",
    submitting: "삭제 처리 중",
    submit: "계정 영구 삭제 요청",
    securityBefore: "입력한 비밀번호 원문은 저장하지 않습니다. 반드시 주소창의 ",
    securityAfter: "와 HTTPS 연결을 확인해주세요.",
  },
};
