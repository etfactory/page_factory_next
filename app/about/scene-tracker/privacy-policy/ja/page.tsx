import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import sceneStyles from "../../scene-tracker.module.css";
import styles from "../privacy-policy.module.css";
import { sceneTrackerAlternates } from "@/lib/scene-tracker-locale";
import { SceneTrackerLocaleSwitch } from "../../locale-switch";

export const metadata: Metadata = {
  title: "プライバシーポリシー | Scene Tracker",
  description:
    "Scene Trackerが処理する個人情報の項目、処理の目的、保有期間、および利用者の権利の行使方法についてご案内します。",
  alternates: sceneTrackerAlternates("privacyPolicy", "ja"),
};

const sections = [
  ["overview", "1. 概要"],
  ["collection", "2. 処理の目的・項目・保有期間"],
  ["location", "3. 旅行情報と位置情報"],
  ["children", "4. 14歳未満の児童"],
  ["third-party", "5. 第三者提供"],
  ["outsourcing", "6. 処理委託と国外移転"],
  ["deletion", "7. 破棄"],
  ["security", "8. 安全管理措置"],
  ["rights", "9. 利用者の権利"],
  ["contact", "10. 個人情報保護窓口"],
  ["changes", "11. 本ポリシーの変更"],
] as const;

const processingRows = [
  [
    "会員アカウント",
    "メールアドレス、パスワードハッシュ",
    "会員の識別およびログイン",
    "退会時まで",
  ],
  [
    "同意記録",
    "利用規約およびプライバシーポリシーのバージョン、同意日時、14歳以上であることの確認",
    "同意の証明",
    "退会時まで",
  ],
  [
    "認証セッション",
    "リフレッシュトークンのハッシュ、直前のリフレッシュトークンのハッシュおよびローテーション日時、セッションの有効期限・絶対有効期限・失効・MFA確認の各日時",
    "ログイン状態の維持およびセキュリティ（トークン再利用の検知を含む）",
    "ログイン中は保管（ログインから最長180日、30日間利用がない場合は失効）。有効期限切れ後1時間以内、またはログアウト・失効後2時間以内に1時間ごとの定期削除処理により削除し、退会時は直ちに削除",
  ],
  [
    "認証処理",
    "確認コード・再設定コードのHMACハッシュ、目的、失敗回数、有効期限および使用日時",
    "メールアドレスの所有確認およびアカウントの復旧",
    "有効期限切れ後1時間以内に定期削除",
  ],
  [
    "管理者MFA",
    "暗号化されたTOTPシークレット、リカバリーコードのHMACハッシュ、最終使用カウンター",
    "管理者アカウントの保護",
    "退会時またはMFA再登録時まで",
  ],
  [
    "セキュリティ処理",
    "HMACで導出したリクエスト識別子およびリクエスト回数",
    "総当たり攻撃および過剰なリクエストの防止",
    "レート制限の時間枠終了後1時間以内に定期削除",
  ],
  [
    "サーバー上の訪問記録",
    "場所ID・場所名、地域、訪問日、利用者が入力した任意のメモ",
    "旅行履歴の提供",
    "記録の削除または退会後、直ちに閲覧対象から除外し、30日以内に完全削除",
  ],
  [
    "ロケ地の情報提供",
    "作品名、場所、地域、シーンの説明、公開されている根拠URL",
    "審査および公開",
    "取り下げまたは退会後、直ちに閲覧対象から除外し、30日以内に完全削除",
  ],
  [
    "端末内での位置情報処理",
    "アプリ使用中の緯度・経度・精度および自動訪問判定",
    "コース上の場所への接近確認",
    "現在の端末内でのみ処理",
  ],
  [
    "任意の改善データ共有",
    "端末内で生成したランダム識別子をHMACで仮名化した値、集計日、イベントの種類と回数、作品検索成功時の正規作品ID",
    "機能の利用状況・アクティブ端末・再利用の分析",
    "共有の撤回時まで、または作成から180日",
  ],
] as const;

export default function SceneTrackerPrivacyPolicyJapanesePage() {
  return (
    <div className={`${sceneStyles.page} ${styles.policyPage}`} lang="ja">
      <header className={styles.header}>
        <Link
          href="/about/scene-tracker/ja"
          className={styles.brand}
          aria-label="Scene Tracker プロジェクトページ"
        >
          <Image
            src="/logo/page factory black.svg"
            alt="pageFactory"
            width={1064}
            height={159}
            sizes="120px"
          />
          <span aria-hidden="true" />
          <b>SCENE TRACKER</b>
        </Link>
        <div className={styles.headerActions}>
          <SceneTrackerLocaleSwitch
            page="privacyPolicy"
            current="ja"
            ariaLabel="文書の言語"
          />
          <Link href="/about/scene-tracker/ja" className={styles.backLink}>
            プロジェクトに戻る <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="policy-title">
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            PRIVACY POLICY · VERSION 2026-12-26.1
          </p>
          <h1 id="policy-title">プライバシーポリシー</h1>
          <p className={styles.heroCopy}>
            本ポリシーは、Scene
            Trackerがどのような情報を処理するのか、なぜその情報が必要なのか、どのくらいの期間保管するのか、そして利用者がどのように権利を行使できるのかをご説明するものです。
          </p>
          <dl className={styles.policyMeta}>
            <div>
              <dt>運営者</dt>
              <dd>etfactory.dev · 個人による無償運営</dd>
            </div>
            <div>
              <dt>公示日</dt>
              <dd>2026年12月26日</dd>
            </div>
            <div>
              <dt>施行日</dt>
              <dd>2026年12月26日</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className={styles.policyShell}>
        <aside className={styles.sidebar} aria-label="プライバシーポリシーの目次">
          <p>CONTENTS</p>
          <nav>
            {sections.map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </nav>
        </aside>

        <article className={styles.document}>
          <div
            className={styles.principles}
            aria-label="個人情報処理の基本原則"
          >
            <div>
              <span>01</span>
              <b>必要な情報のみ</b>
              <p>
                会員登録には、メールアドレスによる認証に必要な最小限の情報のみを使用します。
              </p>
            </div>
            <div>
              <span>02</span>
              <b>位置情報は端末内で処理</b>
              <p>
                現在地の座標と自動訪問の判定結果を運営者のサーバーに送信することはありません。
              </p>
            </div>
            <div>
              <span>03</span>
              <b>分析は任意</b>
              <p>
                改善データの共有は初期設定でオフになっており、いつでも撤回できます。
              </p>
            </div>
          </div>

          <section id="overview" className={styles.policySection}>
            <h2>1. 概要</h2>
            <p>
              この日本語の文書は、利用者の便宜のために韓国語のプライバシーポリシーを翻訳したものです。解釈に相違がある場合は、適用法令で認められる範囲において韓国語版が優先します。
            </p>
            <p>
              Scene
              Trackerの運営者は、大韓民国「個人情報保護法」に基づき本プライバシーポリシーを定めます。Scene
              Trackerは、事業者登録をしていない個人開発者が
              <strong>etfactory.dev</strong>
              というサービス名で、無償かつ非営利で運営しています。個人情報に関するお問い合わせは
              <a href="mailto:factory@etfactory.dev">factory@etfactory.dev</a>
              または<a href="https://etfactory.dev">etfactory.dev</a>
              で受け付けます。etfactory.devは、現時点では登録された商号または法人名ではありません。
            </p>
            <p>
              アプリケーションサーバーと自社運用のPostgreSQLデータベースは、Amazon
              Web Services Korea LLCのAWS Lightsailソウル（ap-northeast-2）リージョンでホスティングしています。
            </p>
          </section>

          <section id="collection" className={styles.policySection}>
            <h2>2. 処理の目的・項目・保有期間</h2>
            <p>任意参加の海外ロケ地情報ベータでは、参加設定とアカウントごとの上限管理のために、アカウントID、参加の有無、累計検索回数、設定・回数の更新日時を保存し、退会後30日以内に削除します。ベータをオフにしても回数はリセットされません。検索語はアカウントの履歴として保存しません。海外ロケ地の調査では、海外記事などの公開されている根拠や訪問案内を調べるために、作品名、作品の種類、公開日・放送日をGoogle GeminiおよびGoogle Searchに送信します。Wikimedia APIの照会では、公開されている場所名、Wikidataの識別子、選択した言語を送信します。いずれの処理でも、メールアドレス、アカウントID、現在地、認証トークンは送信しません。公開されている作品・場所の説明、撮影の根拠、訪問案内および確認日時は、アカウントごとの検索履歴ではなく共有の場所情報としてサーバーのデータベースに保存します。作品ごとの調査結果は30日間再利用することがあります。共有情報はサービスの提供に必要な期間保持し、誤りや権利侵害が確認された場合は修正または削除します。</p>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  個人情報の処理目的、項目および保有期間
                </caption>
                <thead>
                  <tr>
                    <th scope="col">区分</th>
                    <th scope="col">処理する項目</th>
                    <th scope="col">目的</th>
                    <th scope="col">保有期間</th>
                  </tr>
                </thead>
                <tbody>
                  {processingRows.map(
                    ([category, items, purpose, retention]) => (
                      <tr key={category}>
                        <th scope="row">{category}</th>
                        <td>{items}</td>
                        <td>{purpose}</td>
                        <td>{retention}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
            <p>
              Scene
              Trackerは、会員登録のために氏名、電話番号、生年月日、住民登録番号、性別、住所、決済情報または健康情報を収集しません。
            </p>
            <p>
              会員登録の際には、利用目的、収集する項目、保有期間、同意を拒否する権利、および拒否した場合にメールアカウントの機能が利用できなくなることを個別にご案内します。
            </p>
          </section>

          <section id="location" className={styles.policySection}>
            <h2>3. 旅行情報と位置情報の処理</h2>
            <h3>端末内にのみ保存される情報</h3>
            <p>
              保存した場所、お気に入りの作品、利用者が作成したコース、旅行の好みの設定は、現在の端末内にのみ保存します。ログイン中の会員が手動で入力した訪問記録のみ、端末間での復元のために会員アカウントのデータベースに保存します。ログイン前に作成した手動の訪問記録は端末内に一時保存し、ログイン後に統合します。
            </p>
            <h3>現在地と自動訪問記録</h3>
            <p>
              自動訪問記録をオンにすると、Scene
              Trackerはアプリが起動している間、緯度、経度および精度を確認します。端末内で保存したコース上の場所との距離を計算し、精度が100メートル以内で、かつ場所から半径100メートル以内にいると判定された場合に、端末内のみの訪問記録を作成します。
            </p>
            <p>
              現在地の座標、精度、移動経路、自動で判定した訪問記録は、運営者のサーバーに送信せず、ログイン、バックアップまたはアカウント同期の対象にも含めません。アプリが非アクティブになると位置情報の確認を停止し、バックグラウンドでの位置情報の権限は要求しません。位置情報の権限がなくても、検索、保存した場所、コースおよび手動の訪問記録は引き続きご利用いただけます。
            </p>
            <h3>外部情報の照会と任意の分析</h3>
            <p>
              周辺の観光地や天気の照会には、ロケ地または観光地として保存されている座標のみを使用します。端末の現在地の座標は、運営者のサーバーやコンテンツ提供者へのリクエストに含めません。作品名の検索語と旅行条件は、結果の生成に必要な範囲でのみ処理します。メールアドレス、会員ID、認証トークンは、Gemini、旅行情報の提供者、韓国気象庁、その他のコンテンツ提供者に送信しません。
            </p>
            <p>
              サービス改善データの共有は初期設定でオフになっており、サービス利用の条件ではありません。利用者がオンにした場合に限り、アプリの起動、作品検索の成功、場所の保存、コースの作成の各イベントを送信します。アプリはアカウントとは無関係のランダムな識別子を生成し、サーバーはこれを目的別に分離したHMACで変換して、日ごとの機能の利用状況、アクティブ端末数および再利用を算出します。
            </p>
            <p>
              作品検索が成功した場合、Scene
              Trackerは検索語そのものではなく正規の作品IDを使用します。観光地の検索語、メールアドレス、現在地、保存した場所の名前、コース名は分析データに保存しません。共有をオフにすると、その端末の仮名化された集計の削除を要求します。オフラインの場合は、次回サーバーに接続した際に再試行します。
            </p>
            <h3>ロケ地の情報提供</h3>
            <p>
              会員からのロケ地の情報提供は、審査のためにアカウントと紐づけます。住居として指定された情報提供については、詳細な住所と座標をサーバーに保存せず、訪問可能な場所として公開しません。根拠URLには、情報提供者本人または他人の非公開の個人情報を含めないでください。
            </p>
          </section>

          <section id="children" className={styles.policySection}>
            <h2>4. 14歳未満の児童</h2>
            <p>
              Scene
              Trackerは、法定代理人による同意および確認の手続きを提供していないため、14歳未満の児童の会員登録を受け付けていません。生年月日は収集せず、14歳以上であることの確認のみを求めます。
            </p>
          </section>

          <section id="third-party" className={styles.policySection}>
            <h2>5. 第三者への提供</h2>
            <p>
              運営者は、原則として個人情報を第三者に提供しません。提供が必要となった場合は、法的根拠を確認したうえで、提供先、提供の目的、提供する項目、保有期間、拒否する権利および拒否した場合の影響を個別にご案内します。
            </p>
            <p>
              運営者は、処理の委託先およびサービス提供者が、本ポリシーおよび関係法令で求められる水準と同等以上の個人情報保護措置を講じるよう、契約条件と保護措置を確認します。
            </p>
          </section>

          <section id="outsourcing" className={styles.policySection}>
            <h2>6. 処理委託と国外移転</h2>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  処理の委託先と処理内容
                </caption>
                <thead>
                  <tr>
                    <th scope="col">委託先</th>
                    <th scope="col">委託業務</th>
                    <th scope="col">処理する項目</th>
                    <th scope="col">保有期間</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Amazon Web Services Korea LLC</th>
                    <td>
                      AWS
                      Lightsailによるアプリケーションおよび自社運用PostgreSQLのホスティング
                    </td>
                    <td>
                      アカウント、認証、手動の訪問記録、情報提供およびAPI運用のデータ
                    </td>
                    <td>
                      各サービスの保有期間。論理バックアップは最長30日、自動スナップショットは直近7件
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Vercel Inc.</th>
                    <td>
                      公開プライバシーポリシーおよびアカウント削除ページのホスティング
                    </td>
                    <td>
                      IPアドレス、リクエストURL、ブラウザ・端末情報、リクエスト日時、応答ステータス
                    </td>
                    <td>
                      運営者が閲覧できるHobbyのランタイムログは1時間。その他はサービス提供・セキュリティ目的の達成時まで、または法令で定める期間
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Plus Five Five, Inc. (Resend)</th>
                    <td>アカウント用トランザクションメールの送信</td>
                    <td>
                      メールアドレス、メールのメタデータ、本文および配信ログ
                    </td>
                    <td>
                      契約期間中、および契約終了後の顧客データ削除まで最長90日
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Amazon Web Services, Inc.</th>
                    <td>Resendのホスティングおよびメール配信の再委託</td>
                    <td>当該ホスティングおよび配信に必要な情報</td>
                    <td>
                      Resendの再委託契約および関係法令に基づく期間
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              運用データベースは、同じLightsailソウルインスタンス上の非公開のDockerネットワーク内で稼働しており、外部に公開されたデータベースポートはありません。アクセスが制限された論理バックアップは30日経過後に削除し、Lightsailの自動スナップショットは直近7件を保持します。復元時には削除待ちの状態と保有期間を再適用し、バックアップは障害復旧の目的にのみ使用します。
            </p>
            <p>
              公開のプライバシーポリシーおよびアカウント削除ページは、Vercel
              Hobbyで提供しています。すべての/about/scene-trackerのパスでVercel
              AnalyticsとSpeed Insightsを無効にしており、Log
              Drainは使用していません。削除フォームに入力した認証情報は、ブラウザからLightsailソウルのAPIへ直接送信され、Vercelのアプリケーションサーバーを経由しません。
            </p>
            <div className={styles.transferCard}>
              <h3>Resendへの国外移転</h3>
              <dl>
                <div>
                  <dt>移転先</dt>
                  <dd>Plus Five Five, Inc. (Resend) · privacy@resend.com</dd>
                </div>
                <div>
                  <dt>移転先の国</dt>
                  <dd>米国および日本</dd>
                </div>
                <div>
                  <dt>移転する項目</dt>
                  <dd>
                    受信者のメールアドレス、送信者・受信者・件名・送信日時・配信状況のメタデータ、確認コード・再設定コードまたはセキュリティ通知を含むメール本文
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>
                    アカウント確認、パスワード再設定およびアカウントのセキュリティ通知の送信と配信状況の確認
                  </dd>
                </div>
                <div>
                  <dt>時期と方法</dt>
                  <dd>
                    確認、再設定またはセキュリティ通知が要求されるたびに、暗号化されたHTTPS APIで送信
                  </dd>
                </div>
                <div>
                  <dt>処理場所</dt>
                  <dd>
                    日本の東京（ap-northeast-1）でルーティングと配信を行い、米国でメールのメタデータ、ログおよびAPI記録を保管
                  </dd>
                </div>
                <div>
                  <dt>保有期間</dt>
                  <dd>
                    Resendとの契約期間中、および契約終了後の削除まで最長90日。ただし、法令でより長い期間が求められる場合はその期間
                  </dd>
                </div>
                <div>
                  <dt>法的根拠</dt>
                  <dd>
                    大韓民国「個人情報保護法」第28条の8第1項第3号に基づく、会員契約の締結および履行に必要な国外での処理・保管、ならびに本ポリシーによる公開
                  </dd>
                </div>
                <div>
                  <dt>拒否の方法と影響</dt>
                  <dd>
                    会員登録やメールによる復旧を行わないこと、または処理の停止や退会を要求することができます。この場合、メールを利用する機能は使用できませんが、公開されている閲覧機能は引き続きご利用いただけます。
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.transferCard}>
              <h3>Vercelによる公開ページの国外処理</h3>
              <dl>
                <div>
                  <dt>移転先</dt>
                  <dd>Vercel Inc. · privacy@vercel.com</dd>
                </div>
                <div>
                  <dt>移転先の国</dt>
                  <dd>
                    米国およびVercelの再委託先が所在する国。韓国からのリクエストはソウルのエッジで処理される場合があります
                  </dd>
                </div>
                <div>
                  <dt>移転する項目</dt>
                  <dd>
                    IPアドレス、リクエストURL、ブラウザ・端末情報、リクエスト日時、応答ステータスおよびリクエスト識別子
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>
                    プライバシーポリシーおよびアカウント削除ページの提供、通信の安全確保および障害対応
                  </dd>
                </div>
                <div>
                  <dt>時期と方法</dt>
                  <dd>
                    利用者が公開ページにアクセスするたびに、暗号化されたHTTPSで処理
                  </dd>
                </div>
                <div>
                  <dt>保有期間</dt>
                  <dd>
                    運営者が閲覧できるHobbyのランタイムログは1時間。その他はサービス提供・セキュリティ目的の達成時まで、または法令で定める期間
                  </dd>
                </div>
                <div>
                  <dt>法的根拠</dt>
                  <dd>
                    大韓民国「個人情報保護法」第28条の8第1項第3号に基づく、会員契約の履行に必要な国外での処理、ならびに本ポリシーによる公開
                  </dd>
                </div>
                <div>
                  <dt>拒否の方法と影響</dt>
                  <dd>
                    公開ページを利用しないことができます。この場合も、アプリ内でアカウントを削除するか、factory@etfactory.devにお問い合わせいただけます。
                  </dd>
                </div>
              </dl>
            </div>
            <p>
              アカウントのセキュリティに関するメールでは、開封およびクリックの追跡を無効にしています。添付ファイル、会員ID、旅行条件、現在地、保存した場所、コースはメール本文に含めません。Resendの最新の再委託先一覧は
              <a href="https://resend.com/legal/subprocessors">
                resend.com/legal/subprocessors
              </a>
              でご確認いただけます。
            </p>
            <p>
              Geminiには、作品名・ロケ地の調査リクエスト、またはAIによるコース順序の提案のための番号と直線距離の表を送信します。利用者が要求した場合に限り、当社のサーバーが選択した場所のIDと公開されている場所の座標を一時的に処理し、これらの入力はリクエスト終了後に別途保存しません。Geminiには、場所ID、場所名、座標、コース名、現在地、会員ID、メールアドレス、トークンを送信しません。アカウントの不正利用を防ぐため、HMAC識別子とリクエスト回数をレート制限の時間枠の間処理します。AIによる提案を利用しなくても、コースを手動で作成できます。
            </p>
          </section>

          <section id="deletion" className={styles.policySection}>
            <h2>7. 破棄</h2>
            <p>
              保有期間が終了した場合または処理の目的を達成した場合、電子的な情報は復元できない方法で削除します。退会の要求があった場合、メールアドレス、パスワードハッシュおよびMFA情報は直ちに削除するか復元不可能なランダムな値に置き換え、セッション、認証処理および同意記録は直ちに削除します。ログアウト、失効または有効期限切れとなった認証セッションは、1時間ごとの定期削除処理により削除します。
            </p>
            <p>
              アカウント、サーバー上の訪問記録、情報提供の原本、根拠および審査履歴は、直ちに通常の閲覧対象から除外し、30日以内に完全に削除します。削除待ちのアカウントは、復元することもログインに使用することもできません。法令により保存義務がある情報は、他の情報と分離して法定期間保管した後に削除します。
            </p>
            <p>
              審査の過程で独立して確認されたロケ地の事実は、情報提供者、原本およびアカウントとの紐づけを取り除いたうえで、サービスが作成した情報としてのみ残る場合があります。任意の分析データの集計は180日経過後に削除し、共有を撤回した場合は、該当する端末のHMAC集計を期間満了前に削除します。
            </p>
          </section>

          <section id="security" className={styles.policySection}>
            <h2>8. 安全管理措置</h2>
            <ul className={styles.checkList}>
              <li>scryptによるパスワードの一方向ハッシュ化</li>
              <li>
                有効期間の短い署名付きアクセストークンとローテーションされるリフレッシュトークン
              </li>
              <li>
                リフレッシュトークンのハッシュをサーバーに保存し、ログアウト時に無効化
              </li>
              <li>
                リフレッシュトークンの再利用時のセッション失効と、ログインから180日のセッション絶対有効期限
              </li>
              <li>有効期限切れまたは失効したセッションの1時間ごとの削除</li>
              <li>SecureStoreへの認証トークンの保存</li>
              <li>ロールに基づく管理者のアクセス制御</li>
              <li>HTTPSと本番環境用シークレットの分離</li>
              <li>ログイン失敗および過剰なリクエストの制限</li>
              <li>1回限り有効なメールコードをHMACハッシュとして保存</li>
              <li>管理者のTOTP、リカバリーコードおよびリプレイ攻撃の防止</li>
              <li>PostgreSQLを用いたHMACによるレート制限</li>
              <li>任意の端末識別子に対する目的別に分離したHMAC処理</li>
              <li>未提出の下書きへの管理者アクセスの禁止</li>
              <li>住居に関する情報提供の詳細な住所・座標を保存しないこと</li>
            </ul>
          </section>

          <section id="rights" className={styles.policySection}>
            <h2>9. 利用者の権利とその行使方法</h2>
            <p>
              会員は「アカウント管理」でアカウント情報の確認、ログアウトまたは退会を行うことができ、「訪問履歴」で訪問日とメモの編集または削除を行うことができます。アプリにアクセスできない場合は、登録したメールアドレスと現在のパスワードを確認したうえで、
              <Link href="/about/scene-tracker/account-deletion/ja">
                公開アカウント削除ページ
              </Link>
              から削除を要求できます。
            </p>
            <p>
              閲覧、訂正、削除、処理の停止、同意の撤回または異議の申し立ては、下記の個人情報保護窓口に要求することができ、会員登録よりも困難な手続きにはしません。任意の改善データの共有は、アプリの「設定」でオン・オフを切り替えられます。
            </p>
          </section>

          <section id="contact" className={styles.policySection}>
            <h2>10. 個人情報保護窓口</h2>
            <dl className={styles.contactList}>
              <div>
                <dt>運営形態</dt>
                <dd>
                  事業者登録をしていない個人による無償・非営利のサービス運営
                </dd>
              </div>
              <div>
                <dt>サービス名</dt>
                <dd>etfactory.dev</dd>
              </div>
              <div>
                <dt>個人情報保護担当</dt>
                <dd>Scene Tracker 個人情報保護担当</dd>
              </div>
              <div>
                <dt>個人情報に関するお問い合わせ</dt>
                <dd>
                  <a href="mailto:factory@etfactory.dev">
                    factory@etfactory.dev
                  </a>
                </dd>
              </div>
              <div>
                <dt>ウェブサイト</dt>
                <dd>
                  <a href="https://etfactory.dev">https://etfactory.dev</a>
                </dd>
              </div>
            </dl>
            <p>
              現時点では、登録された商号、登録番号または事業所の所在地はありません。今後、収益化と事業者登録を行う場合は、実際の事業者情報を掲載し、変更の施行前に利用者にお知らせします。
            </p>
          </section>

          <section id="changes" className={styles.policySection}>
            <h2>11. 本ポリシーの変更</h2>
            <p>
              本ポリシーは2026年12月26日から施行します。重要な変更は、施行前にアプリ内のお知らせその他の適切な方法でご案内し、以前のバージョンと改定履歴を確認できるよう管理します。
            </p>
            <h3>改定履歴</h3>
            <ul className={styles.historyList}>
              <li>
                <time dateTime="2026-12-26">2026.12.26</time>
                <span>
                  認証セッションの保管項目と保有期間（ログインから最長180日）を明記し、日本語版および中国語版の翻訳を提供しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-09-15">2026.09.15</time>
                <span>
                  任意参加の海外ロケ地情報ベータの参加設定、累計上限、Geminiによる海外調査、共有の場所情報の保存、公開APIへの送信範囲、およびAIによるコース順序の提案における一時的な処理と距離表の送信範囲を追加しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-09-03">2026.09.03</time>
                <span>
                  App Storeでのリリース版を確定し、同一内容の英語版翻訳を提供しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-26">2026.08.26</time>
                <span>
                  AWS Lightsailソウルでの自社運用PostgreSQLデータベースとバックアップ方針、およびVercel
                  Hobbyによる公開ページの処理を反映しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-24">2026.08.24</time>
                <span>
                  Resendへの処理委託と国外移転、個人による非営利運営、公開ページからのアカウント削除、30日以内の完全削除について明記しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-13">2026.08.13</time>
                <span>
                  ロケ地の情報提供、住居に関する保護措置、認証のセキュリティ、任意の仮名化分析および保有期間のルールを明記しました。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-08">2026.08.08</time>
                <span>
                  位置情報の端末内処理と、サーバーへの送信およびアカウント同期の禁止を明記しました。
                </span>
              </li>
            </ul>
          </section>

          <section className={`${styles.policySection} ${styles.references}`}>
            <h2>参考資料</h2>
            <ul>
              <li>
                <a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%B3%B4%ED%98%B8%EB%B2%95">
                  大韓民国「個人情報保護法」
                </a>
              </li>
              <li>
                <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029334953">
                  大韓民国「個人情報保護法」第28条の8（個人情報の国外移転）
                </a>
              </li>
              <li>
                <a href="https://resend.com/legal/dpa">
                  Resend Data Processing Addendum
                </a>
              </li>
              <li>
                <a href="https://vercel.com/legal/privacy-notice">
                  Vercel Privacy Notice
                </a>
              </li>
              <li>
                <a href="https://developer.apple.com/support/offering-account-deletion-in-your-app/">
                  Appleのアプリ内アカウント削除に関する要件
                </a>
              </li>
            </ul>
            <p className={styles.legalFootnote}>
              本ポリシーは、現在確認されている運営体制とデータの流れに基づいて適用されます。適用法令またはサービスの構成が変更された場合は、見直しと改定を行います。位置情報に関する届出および利用規約の要否は、実際に運用している構成に基づいて判断する必要があります。
            </p>
          </section>
        </article>
      </div>

      <footer className={styles.policyFooter}>
        <div>
          <p>SCENE TRACKER · PRIVACY POLICY</p>
          <span>お問い合わせ factory@etfactory.dev</span>
        </div>
        <Link href="/about/scene-tracker/ja">プロジェクトページを見る</Link>
      </footer>
    </div>
  );
}
