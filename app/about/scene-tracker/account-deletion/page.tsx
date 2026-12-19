/** Scene Tracker 공개 계정 삭제 요청 페이지 (한국어, 앱이 연결하는 기본 주소) */
import { AccountDeletionPage, accountDeletionMetadata } from "./account-deletion-page";

export const metadata = accountDeletionMetadata("ko");

export default function SceneTrackerAccountDeletionPage() {
  return <AccountDeletionPage locale="ko" />;
}
