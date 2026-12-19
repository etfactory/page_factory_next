import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import sceneStyles from "../../scene-tracker.module.css";
import styles from "../privacy-policy.module.css";
import { sceneTrackerAlternates } from "@/lib/scene-tracker-locale";
import { SceneTrackerLocaleSwitch } from "../../locale-switch";

export const metadata: Metadata = {
  title: "隱私權政策 | Scene Tracker",
  description:
    "說明 Scene Tracker 處理哪些個人資料、處理目的、保存期間，以及您如何行使相關權利。",
  alternates: sceneTrackerAlternates("privacyPolicy", "zh-tw"),
};

const sections = [
  ["overview", "1. 概述"],
  ["collection", "2. 處理目的、項目與期間"],
  ["location", "3. 旅遊資料與位置資訊"],
  ["children", "4. 未滿14歲兒童"],
  ["third-party", "5. 向第三方提供"],
  ["outsourcing", "6. 委託處理與境外傳輸"],
  ["deletion", "7. 刪除"],
  ["security", "8. 安全措施"],
  ["rights", "9. 您的權利"],
  ["contact", "10. 個人資料保護聯絡窗口"],
  ["changes", "11. 本政策的變更"],
] as const;

const processingRows = [
  [
    "會員帳號",
    "電子郵件地址、密碼雜湊值",
    "會員識別與登入",
    "至刪除帳號為止",
  ],
  [
    "同意紀錄",
    "服務條款與隱私權政策版本、同意時間、年滿14歲的確認",
    "同意證明",
    "至刪除帳號為止",
  ],
  [
    "驗證工作階段",
    "更新權杖雜湊值；前一個更新權杖雜湊值及輪替時間；工作階段到期、絕對到期、撤銷及 MFA 驗證時間",
    "維持登入狀態與安全（包括偵測權杖重複使用）",
    "於登入期間保存，自登入起最長180天（連續30天未使用即到期）；由每小時執行的定期清除作業於到期後1小時內、或登出或撤銷後2小時內刪除，刪除帳號時立即刪除",
  ],
  [
    "驗證作業",
    "電子郵件驗證碼或密碼重設碼的 HMAC 雜湊值、用途、失敗次數、到期及使用時間",
    "確認電子郵件所有權與帳號復原",
    "到期後1小時內定期刪除",
  ],
  [
    "管理員多重要素驗證",
    "加密的 TOTP 密鑰、復原碼的 HMAC 雜湊值、最後使用計數器",
    "保護管理員帳號",
    "至刪除帳號或重新註冊 MFA 為止",
  ],
  [
    "安全處理",
    "由請求識別碼衍生的 HMAC 值及請求次數",
    "防止暴力破解與過量請求",
    "請求限制時間窗結束後1小時內定期刪除",
  ],
  [
    "伺服器端打卡紀錄",
    "使用者自行輸入的地點 ID／名稱、地區、造訪日期、選填備註",
    "提供旅遊紀錄",
    "刪除紀錄或刪除帳號後立即排除，並於30天內永久刪除",
  ],
  [
    "拍攝地點投稿",
    "作品、地點、地區、場景說明、公開佐證 URL",
    "審核與發布",
    "撤回投稿或刪除帳號後立即排除，並於30天內永久刪除",
  ],
  [
    "僅於裝置上處理的位置資訊",
    "App 使用期間的緯度、經度、精確度及自動造訪判定",
    "確認是否接近路線地點",
    "僅於目前裝置上處理",
  ],
  [
    "選擇性的改善資料分享",
    "裝置上產生之隨機識別碼經 HMAC 處理的假名值；日期、事件類型與次數；作品搜尋成功時的標準作品 ID",
    "分析功能使用狀況、活躍裝置與回訪情形",
    "至撤回分享為止，或自產生起180天",
  ],
] as const;

export default function SceneTrackerPrivacyPolicyTraditionalChinesePage() {
  return (
    <div className={`${sceneStyles.page} ${styles.policyPage}`} lang="zh-Hant">
      <header className={styles.header}>
        <Link
          href="/about/scene-tracker/zh-tw"
          className={styles.brand}
          aria-label="Scene Tracker 專案頁面"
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
            current="zh-tw"
            ariaLabel="文件語言"
          />
          <Link href="/about/scene-tracker/zh-tw" className={styles.backLink}>
            返回專案 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="policy-title">
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            PRIVACY POLICY · VERSION 2026-12-26.1
          </p>
          <h1 id="policy-title">隱私權政策</h1>
          <p className={styles.heroCopy}>
            本政策說明 Scene Tracker 處理哪些資訊、為何需要這些資訊、保存多久，以及您可以如何行使自己的權利。
          </p>
          <dl className={styles.policyMeta}>
            <div>
              <dt>營運者</dt>
              <dd>etfactory.dev · 個人免費營運</dd>
            </div>
            <div>
              <dt>公告日</dt>
              <dd>2026年12月26日</dd>
            </div>
            <div>
              <dt>生效日</dt>
              <dd>2026年12月26日</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className={styles.policyShell}>
        <aside className={styles.sidebar} aria-label="隱私權政策目錄">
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
            aria-label="個人資料處理核心原則"
          >
            <div>
              <span>01</span>
              <b>只蒐集必要的資料</b>
              <p>註冊時僅使用以電子郵件進行驗證所需的最少資訊。</p>
            </div>
            <div>
              <span>02</span>
              <b>位置資訊留在裝置上</b>
              <p>目前座標與自動造訪判定絕不會傳送至營運者的伺服器。</p>
            </div>
            <div>
              <span>03</span>
              <b>選擇性的分析</b>
              <p>改善資料分享預設為關閉，且可隨時撤回。</p>
            </div>
          </div>

          <section id="overview" className={styles.policySection}>
            <h2>1. 概述</h2>
            <p>
              本文為方便使用者而翻譯自韓文版隱私權政策。如解釋上有所歧異，在適用法律允許的範圍內，以韓文版為準。
            </p>
            <p>
              Scene Tracker 的營運者依據韓國《個人資料保護法》提供本隱私權政策。Scene Tracker 由未辦理營業登記的個人開發者以{" "}
              <strong>etfactory.dev</strong>{" "}
              作為服務名稱，免費且以非商業方式營運。個人資料相關洽詢可透過{" "}
              <a href="mailto:factory@etfactory.dev">factory@etfactory.dev</a>{" "}
              或 <a href="https://etfactory.dev">etfactory.dev</a>{" "}
              提出。etfactory.dev 目前並非已登記的商號或法人名稱。
            </p>
            <p>
              應用程式伺服器及自行營運的 PostgreSQL 資料庫，託管於 Amazon Web Services Korea LLC 的 AWS Lightsail 首爾區域。
            </p>
          </section>

          <section id="collection" className={styles.policySection}>
            <h2>2. 處理目的、資料項目與保存期間</h2>
            <p>選擇性的海外地點資訊 Beta 版會為了參與設定與各帳號的額度管理，儲存帳號 ID、參與狀態、累計搜尋次數，以及設定／次數的更新時間，並於刪除帳號後30天內刪除。即使關閉 Beta 參與，次數也不會重設。搜尋詞不會儲存為帳號紀錄。進行海外拍攝地點調查時，會將作品名稱、作品類型及上映／播出日期傳送給 Google Gemini 及 Google Search，以調查海外報導等公開來源與造訪資訊。查詢 Wikimedia 公開 API 時，會傳送公開地點名稱、Wikidata 識別碼及所選語言。上述兩項處理均不會傳送電子郵件地址、帳號 ID、目前位置或驗證權杖。公開的作品／地點說明、拍攝佐證、造訪資訊及確認時間，會作為共用地點資訊（而非各帳號的搜尋紀錄）儲存於伺服器資料庫，各作品的調查結果可重複使用30天。共用資訊於提供服務所需期間內保存，如發現錯誤或侵害權利等情形，將予以修正或刪除。</p>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  個人資料的處理目的、項目與保存期間
                </caption>
                <thead>
                  <tr>
                    <th scope="col">類別</th>
                    <th scope="col">處理的資料</th>
                    <th scope="col">目的</th>
                    <th scope="col">保存期間</th>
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
              Scene Tracker 不會為了註冊帳號而蒐集真實姓名、電話號碼、完整出生日期、韓國居民登錄號碼、性別、地址、付款資訊或健康資訊。
            </p>
            <p>
              註冊時，Scene Tracker 會另行告知蒐集與利用目的、必要的資料項目、保存期間、拒絕同意的權利，以及拒絕時無法使用電子郵件帳號功能的限制。
            </p>
          </section>

          <section id="location" className={styles.policySection}>
            <h2>3. 旅遊資料與位置資訊的處理</h2>
            <h3>僅儲存於裝置上的資料</h3>
            <p>
              已儲存的地點、收藏的作品、使用者建立的路線及旅遊偏好設定，僅儲存於目前的裝置上。只有已登入會員自行輸入的手動打卡紀錄，會為了在不同裝置間還原而儲存於會員帳號資料庫。登入前建立的手動紀錄會暫存於裝置上，並於登入後合併。
            </p>
            <h3>目前位置與自動造訪</h3>
            <p>
              啟用自動打卡紀錄時，Scene Tracker 會在 App 處於使用中時確認緯度、經度與精確度。裝置會計算與已儲存路線地點的距離，並在精確度為100公尺以內且位於地點半徑100公尺內時，建立僅存於裝置上的打卡紀錄。
            </p>
            <p>
              目前座標、精確度、移動路徑及自動判定的打卡紀錄，不會傳送至營運者的伺服器，也不會納入登入、備份或帳號同步的範圍。App 進入非使用中狀態時即停止確認位置，且不會要求背景位置權限。即使未授予位置權限，仍可使用搜尋、已儲存的地點、路線及手動打卡紀錄。
            </p>
            <h3>外部資訊與選擇性分析</h3>
            <p>
              查詢周邊觀光景點與天氣時，僅使用與拍攝地點或觀光景點一併儲存的座標。傳送至營運者伺服器或內容提供者的請求，不會包含裝置的目前座標。作品搜尋詞與旅遊條件僅在產生結果所需的範圍內處理。電子郵件地址、會員 ID 及驗證權杖不會傳送給 Gemini、旅遊資訊提供者、韓國氣象廳或其他內容提供者。
            </p>
            <p>
              服務改善資料分享預設為關閉，且並非使用服務的條件。只有在使用者啟用後，App 才會傳送開啟 App、作品搜尋成功、儲存地點及建立路線等事件。App 會產生與帳號無關的隨機識別碼，伺服器再以用途區隔的 HMAC 加以轉換，用於計算每日功能使用狀況、活躍裝置與回訪情形。
            </p>
            <p>
              作品搜尋成功時，Scene Tracker 會使用標準作品 ID，而非原始搜尋文字。觀光地搜尋詞、電子郵件地址、目前位置、已儲存地點名稱及路線名稱不會儲存於分析資料中。關閉分享時，會要求刪除該裝置的假名統計；如處於離線狀態，App 會在下次連線至伺服器時重試。
            </p>
            <h3>拍攝地點投稿</h3>
            <p>
              會員的投稿會與其帳號連結以進行審核。標示為住宅的投稿，詳細地址與座標不會儲存於伺服器，該地點也不會公開為可造訪的地點。佐證 URL 不得包含投稿者本人或他人的非公開個人資料。
            </p>
          </section>

          <section id="children" className={styles.policySection}>
            <h2>4. 未滿14歲兒童</h2>
            <p>
              由於目前未提供法定代理人同意及確認程序，Scene Tracker 不接受未滿14歲兒童註冊。本服務不蒐集出生日期，僅請使用者確認已年滿14歲。
            </p>
          </section>

          <section id="third-party" className={styles.policySection}>
            <h2>5. 向第三方提供個人資料</h2>
            <p>
              營運者原則上不向第三方提供個人資料。如有提供之必要，營運者將確認法律依據，並另行告知受領者、目的、資料項目、保存期間、拒絕的權利及拒絕的影響。
            </p>
            <p>
              營運者會確認契約條款與保護措施，使受託處理者及服務提供者採取與本政策及相關法令要求同等或更高的個人資料保護措施。
            </p>
          </section>

          <section id="outsourcing" className={styles.policySection}>
            <h2>6. 委託處理與境外傳輸</h2>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  受託處理者與處理內容
                </caption>
                <thead>
                  <tr>
                    <th scope="col">受託處理者</th>
                    <th scope="col">委託業務</th>
                    <th scope="col">資料</th>
                    <th scope="col">保存期間</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Amazon Web Services Korea LLC</th>
                    <td>
                      AWS Lightsail 應用程式及自行營運的 PostgreSQL 託管
                    </td>
                    <td>
                      帳號、驗證、手動打卡、投稿及 API 營運資料
                    </td>
                    <td>
                      依各項服務的保存期間；邏輯備份最長30天；保留最近7份自動快照
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Vercel Inc.</th>
                    <td>
                      公開的隱私權政策與帳號刪除頁面託管
                    </td>
                    <td>
                      IP 位址、請求 URL、瀏覽器／裝置資訊、請求時間及回應狀態
                    </td>
                    <td>
                      Hobby 方案中營運者可查閱的執行階段記錄保留1小時；其他資訊保存至服務／安全目的達成為止，或依法令規定的期間
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Plus Five Five, Inc. (Resend)</th>
                    <td>帳號交易型電子郵件的寄送</td>
                    <td>
                      電子郵件地址、電子郵件中繼資料、郵件內文及傳送記錄
                    </td>
                    <td>
                      契約期間，以及契約終止後為刪除客戶資料所需的最長90天
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Amazon Web Services, Inc.</th>
                    <td>Resend 的託管與電子郵件寄送複委託</td>
                    <td>該託管與寄送所需的資料</td>
                    <td>
                      依 Resend 的複委託契約及相關法令
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              AWS Lightsail 應用程式伺服器部署於韓國首爾（ap-northeast-2）區域。營運資料庫在同一個 Lightsail 首爾執行個體上的私有 Docker 網路中運作，未開放對外的資料庫連接埠。存取受限的邏輯備份於30天後刪除，並保留最近7份 Lightsail 自動快照。還原後會重新套用待刪除狀態與保存期間，備份僅用於災難復原。
            </p>
            <p>
              公開的隱私權政策與帳號刪除頁面透過 Vercel Hobby 提供。所有 /about/scene-tracker 路徑均停用 Vercel Analytics 與 Speed Insights，且不使用 Log Drain。於刪除表單輸入的帳密資訊會由瀏覽器直接傳送至 Lightsail 首爾 API，不會經由 Vercel 應用程式伺服器。
            </p>
            <div className={styles.transferCard}>
              <h3>Resend 境外傳輸</h3>
              <dl>
                <div>
                  <dt>受領者</dt>
                  <dd>Plus Five Five, Inc. (Resend) · privacy@resend.com</dd>
                </div>
                <div>
                  <dt>傳輸國家</dt>
                  <dd>美國、日本</dd>
                </div>
                <div>
                  <dt>資料</dt>
                  <dd>
                    收件人電子郵件地址；寄件人、收件人、主旨、寄送時間、傳送狀態等中繼資料；含有驗證碼／重設碼或安全通知的郵件內文
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>
                    帳號驗證、密碼重設及帳號安全通知的寄送與傳送狀態確認
                  </dd>
                </div>
                <div>
                  <dt>時間與方式</dt>
                  <dd>
                    每當要求驗證、重設或產生安全通知時，以加密的 HTTPS API 傳輸
                  </dd>
                </div>
                <div>
                  <dt>處理地點</dt>
                  <dd>
                    於日本東京（ap-northeast-1）進行郵件路由與寄送；於美國保存電子郵件中繼資料、記錄及 API 紀錄
                  </dd>
                </div>
                <div>
                  <dt>保存期間</dt>
                  <dd>
                    Resend 契約期間，以及契約終止後為刪除資料所需的最長90天；法令要求更長期間者，從其規定
                  </dd>
                </div>
                <div>
                  <dt>法律依據</dt>
                  <dd>
                    韓國《個人資料保護法》第28條之8第1項第3款所定，為締結或履行會員契約所必要的境外處理與保存，並於本政策中公開
                  </dd>
                </div>
                <div>
                  <dt>拒絕方式與影響</dt>
                  <dd>
                    不註冊或不要求以電子郵件復原帳號，或要求停止處理／刪除帳號。將無法使用以電子郵件為基礎的功能，但仍可瀏覽公開內容。
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.transferCard}>
              <h3>Vercel 公開頁面的境外處理</h3>
              <dl>
                <div>
                  <dt>受領者</dt>
                  <dd>Vercel Inc. · privacy@vercel.com</dd>
                </div>
                <div>
                  <dt>傳輸國家</dt>
                  <dd>
                    美國及 Vercel 複委託處理者營運所在的國家；來自韓國的請求可能由首爾邊緣節點提供服務
                  </dd>
                </div>
                <div>
                  <dt>資料</dt>
                  <dd>
                    IP 位址、請求 URL、瀏覽器／裝置資訊、請求時間、回應狀態及請求識別碼
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>
                    隱私權政策與帳號刪除頁面的提供、傳輸安全及故障排除
                  </dd>
                </div>
                <div>
                  <dt>時間與方式</dt>
                  <dd>
                    每當使用者存取公開頁面時，以加密的 HTTPS 處理
                  </dd>
                </div>
                <div>
                  <dt>保存期間</dt>
                  <dd>
                    Hobby 方案中營運者可查閱的執行階段記錄保留1小時；其他資訊保存至服務／安全目的達成為止，或依法令規定的期間
                  </dd>
                </div>
                <div>
                  <dt>法律依據</dt>
                  <dd>
                    依韓國《個人資料保護法》第28條之8第1項第3款，為履行會員契約所必要的境外處理，並於本政策中公開
                  </dd>
                </div>
                <div>
                  <dt>拒絕方式與影響</dt>
                  <dd>
                    不使用公開頁面。仍可於 App 內刪除帳號，或透過 factory@etfactory.dev 洽詢。
                  </dd>
                </div>
              </dl>
            </div>
            <p>
              帳號安全電子郵件已停用開信與點擊追蹤。電子郵件中不包含附件、會員 ID、旅遊條件、目前位置、已儲存的地點及路線。Resend 最新的複委託處理者清單請參閱{" "}
              <a href="https://resend.com/legal/subprocessors">
                resend.com/legal/subprocessors
              </a>
              。
            </p>
            <p>
              Gemini 會收到作品／拍攝地點的調查請求，或用於 AI 路線順序建議的編號與地點間直線距離表。僅在使用者提出要求時，本服務伺服器才會暫時處理所選地點的 ID 與公開地點座標，請求結束後不另行儲存。Gemini 不會收到地點 ID、名稱、座標、路線名稱、目前位置、會員 ID、電子郵件地址或權杖。為防止帳號濫用，HMAC 識別碼與請求次數會在請求限制時間窗內處理。即使不使用 AI 建議，仍可自行建立路線。
            </p>
          </section>

          <section id="deletion" className={styles.policySection}>
            <h2>7. 刪除</h2>
            <p>
              保存期間屆滿或處理目的達成時，電子資料將以難以復原的方式刪除。收到刪除帳號的要求時，電子郵件地址、密碼雜湊值及 MFA 資訊會立即刪除或替換為無法復原的隨機值，工作階段、驗證作業及同意紀錄會立即刪除。已登出、已撤銷或已到期的驗證工作階段，會由每小時執行的定期清除作業刪除。
            </p>
            <p>
              帳號、伺服器端打卡紀錄、投稿原件、佐證及審核紀錄會立即排除於一般查閱之外，並於30天內永久刪除。待刪除的帳號無法還原，也無法用於登入。依法令須保存的資料會與其他個人資料分開，於法定期間內保存後刪除。
            </p>
            <p>
              經獨立查證的拍攝地點事實，在移除投稿者、投稿原件及帳號關聯後，可能僅作為本服務自行撰寫的資訊保留。選擇性分析統計於180天後刪除；撤回分享時，對應裝置的 HMAC 統計會提前刪除。
            </p>
          </section>

          <section id="security" className={styles.policySection}>
            <h2>8. 安全措施</h2>
            <ul className={styles.checkList}>
              <li>使用 scrypt 進行密碼單向雜湊</li>
              <li>
                短效期的簽章存取權杖與輪替式更新權杖
              </li>
              <li>
                更新權杖雜湊值儲存於伺服器，並於登出時失效
              </li>
              <li>
                偵測到更新權杖重複使用時撤銷工作階段，並設定自登入起180天的工作階段絕對效期
              </li>
              <li>每小時刪除已到期或已撤銷的工作階段</li>
              <li>驗證權杖儲存於 SecureStore</li>
              <li>以角色為基礎的管理員存取控制</li>
              <li>HTTPS 及獨立的正式環境密鑰</li>
              <li>限制登入失敗與過量請求</li>
              <li>單次使用的電子郵件驗證碼以 HMAC 雜湊值儲存</li>
              <li>管理員 TOTP、復原碼及防止重放</li>
              <li>以 PostgreSQL 為基礎的 HMAC 請求限制</li>
              <li>
                對選擇性裝置識別碼進行用途區隔的 HMAC 處理
              </li>
              <li>管理員無法查閱未提交的草稿</li>
              <li>
                不儲存住宅投稿的詳細地址或座標
              </li>
            </ul>
          </section>

          <section id="rights" className={styles.policySection}>
            <h2>9. 您的權利及行使方式</h2>
            <p>
              會員可在「管理帳號」中查看帳號資訊、登出或刪除帳號，並可在「打卡紀錄」中修改或刪除造訪日期與備註。無法存取 App 的使用者，可在{" "}
              <Link href="/about/scene-tracker/account-deletion/zh-tw">
                公開的帳號刪除頁面
              </Link>{" "}
              確認註冊時的電子郵件地址與目前密碼後，要求刪除帳號。
            </p>
            <p>
              查閱、更正、刪除、停止處理、撤回同意或提出異議等要求，可透過下方的個人資料保護聯絡窗口提出，處理程序不會比註冊帳號更困難。選擇性的改善資料分享可於 App 的「設定」中啟用或停用。
            </p>
          </section>

          <section id="contact" className={styles.policySection}>
            <h2>10. 個人資料保護聯絡窗口</h2>
            <dl className={styles.contactList}>
              <div>
                <dt>營運型態</dt>
                <dd>
                  由未辦理營業登記的個人免費、非商業營運
                </dd>
              </div>
              <div>
                <dt>服務名稱</dt>
                <dd>etfactory.dev</dd>
              </div>
              <div>
                <dt>個人資料保護負責單位</dt>
                <dd>Scene Tracker 個人資料保護窗口</dd>
              </div>
              <div>
                <dt>個人資料洽詢信箱</dt>
                <dd>
                  <a href="mailto:factory@etfactory.dev">
                    factory@etfactory.dev
                  </a>
                </dd>
              </div>
              <div>
                <dt>網站</dt>
                <dd>
                  <a href="https://etfactory.dev">https://etfactory.dev</a>
                </dd>
              </div>
            </dl>
            <p>
              目前並無已登記的商號、登記號碼或營業地址。日後如導入營利功能並辦理營業登記，營運者將公布實際的營業資訊，並於變更生效前通知使用者。
            </p>
          </section>

          <section id="changes" className={styles.policySection}>
            <h2>11. 本政策的變更</h2>
            <p>
              本政策自2026年12月26日起生效。重大變更將於生效前透過 App 公告或其他適當方式通知，並保留先前版本與修訂紀錄。
            </p>
            <h3>修訂紀錄</h3>
            <ul className={styles.historyList}>
              <li>
                <time dateTime="2026-12-26">2026.12.26</time>
                <span>
                  明定驗證工作階段的保存項目與期間（自登入起最長180天），並提供日文及中文譯本。
                </span>
              </li>
              <li><time dateTime="2026-09-15">2026.09.15</time><span>新增選擇性海外地點資訊 Beta 版的參與設定、累計額度、Gemini 海外調查、共用地點資訊儲存、公開 API 的傳送範圍，以及 AI 路線順序建議的暫時處理與距離表傳送範圍。</span></li>
              <li>
                <time dateTime="2026-09-03">2026.09.03</time>
                <span>
                  確定 App Store 上架版本，並提供內容相同的英文譯本。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-26">2026.08.26</time>
                <span>
                  反映 AWS Lightsail 首爾自行營運的 PostgreSQL 資料庫與備份政策，以及 Vercel Hobby 公開頁面的處理。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-24">2026.08.24</time>
                <span>
                  公開 Resend 委託處理與境外傳輸、非商業的個人營運、公開的帳號刪除，以及30天內永久刪除。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-13">2026.08.13</time>
                <span>
                  公開投稿、住宅保護措施、驗證安全、選擇性的假名分析及保存規則。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-08">2026.08.08</time>
                <span>
                  公開僅於裝置上處理位置資訊，並禁止傳送至伺服器及帳號同步。
                </span>
              </li>
            </ul>
          </section>

          <section className={`${styles.policySection} ${styles.references}`}>
            <h2>參考資料</h2>
            <ul>
              <li>
                <a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%B3%B4%ED%98%B8%EB%B2%95">
                  韓國《個人資料保護法》
                </a>
              </li>
              <li>
                <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029334953">
                  韓國《個人資料保護法》第28條之8：個人資料的境外傳輸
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
                  Apple App 內帳號刪除規定
                </a>
              </li>
            </ul>
            <p className={styles.legalFootnote}>
              本政策適用於目前已確認的營運架構與資料流程。如相關法令或服務架構有所變更，將進行檢討與修訂。位置資訊相關的申報及條款要求，須依實際部署的架構進行評估。
            </p>
          </section>
        </article>
      </div>

      <footer className={styles.policyFooter}>
        <div>
          <p>SCENE TRACKER · PRIVACY POLICY</p>
          <span>聯絡信箱 factory@etfactory.dev</span>
        </div>
        <Link href="/about/scene-tracker/zh-tw">查看專案頁面</Link>
      </footer>
    </div>
  );
}
