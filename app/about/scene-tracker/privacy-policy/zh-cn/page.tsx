import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import sceneStyles from "../../scene-tracker.module.css";
import styles from "../privacy-policy.module.css";
import { sceneTrackerAlternates } from "@/lib/scene-tracker-locale";
import { SceneTrackerLocaleSwitch } from "../../locale-switch";

export const metadata: Metadata = {
  title: "隐私政策 | Scene Tracker",
  description:
    "了解 Scene Tracker 处理哪些个人信息、处理目的、保存期限以及如何行使您的权利。",
  alternates: sceneTrackerAlternates("privacyPolicy", "zh-cn"),
};

const sections = [
  ["overview", "1. 概述"],
  ["collection", "2. 处理目的、信息与保存期限"],
  ["location", "3. 旅行信息与位置信息"],
  ["children", "4. 未满14周岁的儿童"],
  ["third-party", "5. 向第三方提供"],
  ["outsourcing", "6. 受托处理者与境外传输"],
  ["deletion", "7. 删除"],
  ["security", "8. 安全措施"],
  ["rights", "9. 您的权利"],
  ["contact", "10. 个人信息保护联系方式"],
  ["changes", "11. 本政策的变更"],
] as const;

const processingRows = [
  [
    "会员账号",
    "电子邮箱地址、密码哈希值",
    "身份识别与登录",
    "至注销账号时止",
  ],
  [
    "同意记录",
    "服务条款及隐私政策版本、同意时间、会员已年满14周岁的确认",
    "同意证明",
    "至注销账号时止",
  ],
  [
    "认证会话",
    "刷新令牌哈希值；上一个刷新令牌哈希值及轮换时间；会话到期、绝对到期、撤销及 MFA 验证时间",
    "维持登录状态与安全（包括检测令牌重复使用）",
    "在保持登录期间保存，自登录起最长180天（连续30天未使用即到期）；到期后1小时内、退出登录或撤销后2小时内由每小时运行的定期清理任务删除，注销账号时立即删除",
  ],
  [
    "认证操作",
    "验证码/重置码的 HMAC 哈希值、用途、失败次数、到期及使用时间",
    "电子邮箱所有权验证与账号恢复",
    "到期后1小时内由定期清理任务删除",
  ],
  [
    "管理员 MFA",
    "加密的 TOTP 密钥、恢复码的 HMAC 哈希值、最后使用计数器",
    "管理员账号保护",
    "至注销账号或重新注册 MFA 时止",
  ],
  [
    "安全处理",
    "由 HMAC 派生的请求标识符及请求次数",
    "防止暴力破解和过量请求",
    "频率限制时间窗口结束后1小时内由定期清理任务删除",
  ],
  [
    "服务器端打卡记录",
    "用户输入的地点 ID/名称、地区、打卡日期、可选备注",
    "提供旅行历史",
    "删除记录或注销账号后立即排除在一般查询之外，并在30天内永久删除",
  ],
  [
    "取景地投稿",
    "作品、地点、地区、场景描述、公开依据 URL",
    "审核与发布",
    "撤回投稿或注销账号后立即排除在一般查询之外，并在30天内永久删除",
  ],
  [
    "设备端位置处理",
    "使用应用期间的纬度、经度、精度及自动打卡判定",
    "检测是否接近路线地点",
    "仅在当前设备上处理",
  ],
  [
    "可选改进数据分享",
    "设备端随机标识符经 HMAC 假名化后的值；日期、事件类型及次数；作品搜索成功时的标准作品 ID",
    "服务使用情况、活跃设备及回访分析",
    "至撤回分享时或自生成之日起180天",
  ],
] as const;

export default function SceneTrackerPrivacyPolicySimplifiedChinesePage() {
  return (
    <div className={`${sceneStyles.page} ${styles.policyPage}`} lang="zh-Hans">
      <header className={styles.header}>
        <Link
          href="/about/scene-tracker/zh-cn"
          className={styles.brand}
          aria-label="Scene Tracker 项目页面"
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
            current="zh-cn"
            ariaLabel="文档语言"
          />
          <Link href="/about/scene-tracker/zh-cn" className={styles.backLink}>
            返回项目 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="policy-title">
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            PRIVACY POLICY · VERSION 2026-12-26.1
          </p>
          <h1 id="policy-title">隐私政策</h1>
          <p className={styles.heroCopy}>
            本政策说明 Scene Tracker
            处理哪些信息、为何需要这些信息、保存多久，以及您如何行使自己的权利。
          </p>
          <dl className={styles.policyMeta}>
            <div>
              <dt>运营者</dt>
              <dd>etfactory.dev · 个人免费运营</dd>
            </div>
            <div>
              <dt>公布日期</dt>
              <dd>2026年12月26日</dd>
            </div>
            <div>
              <dt>生效日期</dt>
              <dd>2026年12月26日</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className={styles.policyShell}>
        <aside className={styles.sidebar} aria-label="隐私政策目录">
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
          <div className={styles.principles} aria-label="隐私保护核心原则">
            <div>
              <span>01</span>
              <b>仅收集必要信息</b>
              <p>注册时仅使用基于电子邮箱认证所需的最少信息。</p>
            </div>
            <div>
              <span>02</span>
              <b>位置信息留在设备上</b>
              <p>当前坐标和自动打卡判定绝不会发送到运营者服务器。</p>
            </div>
            <div>
              <span>03</span>
              <b>分析数据分享可选</b>
              <p>改进数据分享默认关闭，并可随时撤回。</p>
            </div>
          </div>

          <section id="overview" className={styles.policySection}>
            <h2>1. 概述</h2>
            <p>
              本中文文本是为方便用户而提供的韩文隐私政策译本。如解释存在差异，在适用法律允许的范围内以韩文版本为准。
            </p>
            <p>
              Scene Tracker
              的运营者依据韩国《个人信息保护法》提供本隐私政策。Scene Tracker
              由一名未进行营业登记的个人开发者以{" "}
              <strong>etfactory.dev</strong>{" "}
              作为服务名称免费、非商业运营。个人信息相关咨询可通过{" "}
              <a href="mailto:factory@etfactory.dev">factory@etfactory.dev</a>{" "}
              或 <a href="https://etfactory.dev">etfactory.dev</a>{" "}
              提交。etfactory.dev 目前并非已登记的商号或法人名称。
            </p>
            <p>
              应用服务器和自行运营的 PostgreSQL 数据库托管于 Amazon Web
              Services Korea LLC 的 AWS Lightsail 首尔区域。
            </p>
          </section>

          <section id="collection" className={styles.policySection}>
            <h2>2. 处理目的、信息类别与保存期限</h2>
            <p>
              可选的海外地点信息测试版会为参与设置及配额管理保存账号
              ID、参与状态、累计搜索次数以及设置/次数更新时间，并在注销账号后30天内删除。关闭测试版不会重置次数。搜索词不会作为账号历史保存。海外取景地调查会将作品名称、作品类型和上映/播出日期发送至
              Google Gemini 和 Google Search，以调查海外报道等公开依据及参观信息。Wikimedia
              API 查询会发送公开地点名称、Wikidata
              标识符和所选语言。上述两项处理均不会发送电子邮箱地址、账号
              ID、当前位置或认证令牌。公开的作品/地点说明、拍摄依据、参观信息及核实时间作为共享地点信息（而非按账号的搜索历史）存储在服务器数据库中。作品调查结果可重复使用30天。共享信息在提供服务所需期间内保留，如发现错误或侵权等情况，将予以更正或删除。
            </p>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  个人信息处理目的、类别及保存期限
                </caption>
                <thead>
                  <tr>
                    <th scope="col">类别</th>
                    <th scope="col">处理的信息</th>
                    <th scope="col">目的</th>
                    <th scope="col">保存期限</th>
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
              Scene Tracker
              不会为注册账号而收集真实姓名、电话号码、完整出生日期、居民登记号码、性别、邮寄地址、支付信息或健康信息。
            </p>
            <p>
              注册时，Scene Tracker
              会单独告知处理目的、必需的信息、保存期限、拒绝同意的权利，以及拒绝后对电子邮箱账号功能的限制。
            </p>
          </section>

          <section id="location" className={styles.policySection}>
            <h2>3. 旅行信息与位置信息处理</h2>
            <h3>仅存储在设备上的信息</h3>
            <p>
              已保存的地点、收藏的作品、用户创建的路线和旅行偏好仅存储在当前设备上。只有已登录会员手动输入的打卡记录会为在不同设备间恢复而存储在会员账号数据库中。登录前创建的手动打卡记录会临时存储在设备上，并在登录后合并。
            </p>
            <h3>当前位置与自动打卡</h3>
            <p>
              开启自动打卡记录后，Scene Tracker
              会在应用处于活动状态时检查纬度、经度和精度。设备会计算与已保存路线地点之间的距离，并在精度在100米以内且设备位于地点半径100米范围内时，生成仅保存在设备上的打卡记录。
            </p>
            <p>
              当前坐标、精度、移动路线以及自动检测到的打卡记录不会传输到运营者服务器，也不包含在登录、备份或账号同步中。应用变为非活动状态时将停止位置检查，且应用不会请求后台位置权限。未授予位置权限时，仍可使用搜索、已保存的地点、路线和手动打卡记录。
            </p>
            <h3>外部信息与可选分析</h3>
            <p>
              附近旅游景点和天气查询仅使用与取景地或旅游景点一同存储的坐标。设备的当前坐标不会包含在发送至运营者服务器或内容提供方的请求中。作品搜索词和旅行条件仅在生成结果所需的范围内处理。电子邮箱地址、会员
              ID 和认证令牌不会发送给
              Gemini、旅行信息提供方、韩国气象厅或其他内容提供方。
            </p>
            <p>
              服务改进数据分享默认关闭，且不是使用服务的条件。仅在用户开启后，应用才会传输应用启动、作品搜索成功、地点保存和路线创建事件。应用会创建一个与账号无关的随机标识符，服务器使用按用途区分的
              HMAC 对其进行转换，以计算每日功能使用情况、活跃设备和回访情况。
            </p>
            <p>
              作品搜索成功时，Scene Tracker 使用标准作品
              ID，而非原始搜索文本。旅游搜索词、电子邮箱地址、当前位置、已保存地点名称和路线名称不会存储在分析数据中。关闭分享即请求删除该设备的假名统计数据；如处于离线状态，应用会在下次连接服务器时重试。
            </p>
            <h3>取景地投稿</h3>
            <p>
              会员的投稿会与其账号关联以便审核。对于标记为住宅的投稿，详细地址和坐标不会存储在服务器上，该地点也不会作为可参观地点发布。依据
              URL 不得包含投稿者本人或他人的非公开个人信息。
            </p>
          </section>

          <section id="children" className={styles.policySection}>
            <h2>4. 未满14周岁的儿童</h2>
            <p>
              Scene Tracker
              未提供法定代理人同意及验证程序，因此不接受未满14周岁儿童注册。本服务不收集出生日期，仅要求用户确认已年满14周岁。
            </p>
          </section>

          <section id="third-party" className={styles.policySection}>
            <h2>5. 向第三方提供</h2>
            <p>
              运营者原则上不向第三方提供个人信息。如需提供，运营者将确认法律依据，并单独告知接收方、目的、信息类别、保存期限、拒绝的权利以及拒绝的后果。
            </p>
            <p>
              运营者会审查合同条款及保护措施，确保受托处理者和服务提供方采取与本政策及适用法律要求同等或更高水平的个人信息保护措施。
            </p>
          </section>

          <section id="outsourcing" className={styles.policySection}>
            <h2>6. 受托处理者与境外传输</h2>
            <div className={styles.tableWrap} tabIndex={0}>
              <table>
                <caption className={styles.srOnly}>
                  受托处理者及处理详情
                </caption>
                <thead>
                  <tr>
                    <th scope="col">受托处理者</th>
                    <th scope="col">服务</th>
                    <th scope="col">信息</th>
                    <th scope="col">保存期限</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Amazon Web Services Korea LLC</th>
                    <td>
                      AWS Lightsail 应用服务器及自行运营的 PostgreSQL 托管
                    </td>
                    <td>账号、认证、手动打卡、投稿及 API 运营数据</td>
                    <td>
                      按各项服务的保存期限；逻辑备份最长30天；保留最近7个自动快照
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Vercel Inc.</th>
                    <td>公开隐私政策及账号注销页面托管</td>
                    <td>
                      IP 地址、请求 URL、浏览器/设备信息、请求时间及响应状态
                    </td>
                    <td>
                      运营者可查看的 Hobby
                      运行时日志保留1小时；其他信息保存至服务/安全目的实现时或法律要求的期限
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Plus Five Five, Inc. (Resend)</th>
                    <td>账号事务性电子邮件发送</td>
                    <td>电子邮箱地址、邮件元数据、邮件正文及投递日志</td>
                    <td>合同期内，以及合同终止后为删除客户数据最长90天</td>
                  </tr>
                  <tr>
                    <th scope="row">Amazon Web Services, Inc.</th>
                    <td>Resend 托管及邮件发送的再委托处理</td>
                    <td>该托管和发送所需的信息</td>
                    <td>依据 Resend 的再委托协议及适用法律</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              运营数据库运行在同一 Lightsail 首尔实例的私有 Docker
              网络中，不开放公共数据库端口。访问受限的逻辑备份在30天后删除，并保留最近7个
              Lightsail
              自动快照。恢复后将重新适用待删除状态和保存期限，备份仅用于灾难恢复。
            </p>
            <p>
              公开的隐私政策和账号注销页面通过 Vercel Hobby 提供。所有
              /about/scene-tracker 路径均已停用 Vercel Analytics 和 Speed
              Insights，且不使用 Log
              Drain。在注销表单中输入的凭据会直接从浏览器发送至 Lightsail 首尔
              API，不经过 Vercel 应用服务器。
            </p>
            <div className={styles.transferCard}>
              <h3>Resend 境外传输</h3>
              <dl>
                <div>
                  <dt>接收方</dt>
                  <dd>Plus Five Five, Inc. (Resend) · privacy@resend.com</dd>
                </div>
                <div>
                  <dt>传输国家</dt>
                  <dd>美国、日本</dd>
                </div>
                <div>
                  <dt>传输信息</dt>
                  <dd>
                    收件人电子邮箱地址；发件人、收件人、主题、发送时间、投递状态等元数据；包含验证码/重置码或安全通知的邮件正文
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>账号验证、密码重置及账号安全通知的发送与投递状态确认</dd>
                </div>
                <div>
                  <dt>时间与方式</dt>
                  <dd>
                    每当请求验证、重置或安全通知时，通过加密的 HTTPS API 传输
                  </dd>
                </div>
                <div>
                  <dt>处理地点</dt>
                  <dd>
                    在日本东京（ap-northeast-1）进行路由和投递；在美国存储邮件元数据、日志及
                    API 记录
                  </dd>
                </div>
                <div>
                  <dt>保存期限</dt>
                  <dd>
                    Resend
                    合同期内，以及合同终止后为删除数据最长90天；法律要求更长期限的除外
                  </dd>
                </div>
                <div>
                  <dt>法律依据</dt>
                  <dd>
                    依据韩国《个人信息保护法》第28条之8第1款第3项，为订立或履行会员合同所必需的境外处理及存储，并已在本政策中公开
                  </dd>
                </div>
                <div>
                  <dt>拒绝方式及后果</dt>
                  <dd>
                    不注册或不申请电子邮箱找回，或请求暂停处理/注销账号。届时将无法使用基于电子邮箱的功能，但仍可使用公开浏览功能。
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.transferCard}>
              <h3>Vercel 公开页面境外处理</h3>
              <dl>
                <div>
                  <dt>接收方</dt>
                  <dd>Vercel Inc. · privacy@vercel.com</dd>
                </div>
                <div>
                  <dt>传输国家</dt>
                  <dd>
                    美国及 Vercel
                    分处理者运营所在的国家；来自韩国的请求可能由首尔边缘节点处理
                  </dd>
                </div>
                <div>
                  <dt>传输信息</dt>
                  <dd>
                    IP 地址、请求 URL、浏览器/设备信息、请求时间、响应状态及请求标识符
                  </dd>
                </div>
                <div>
                  <dt>目的</dt>
                  <dd>隐私政策和账号注销页面的提供、传输安全及故障排查</dd>
                </div>
                <div>
                  <dt>时间与方式</dt>
                  <dd>每当用户访问公开页面时，进行加密的 HTTPS 处理</dd>
                </div>
                <div>
                  <dt>保存期限</dt>
                  <dd>
                    运营者可查看的 Hobby
                    运行时日志保留1小时；其他信息保存至服务/安全目的实现时或法律要求的期限
                  </dd>
                </div>
                <div>
                  <dt>法律依据</dt>
                  <dd>
                    依据韩国《个人信息保护法》第28条之8第1款第3项，为履行会员合同所必需的境外处理，并已在本政策中公开
                  </dd>
                </div>
                <div>
                  <dt>拒绝方式及后果</dt>
                  <dd>
                    不使用公开页面。仍可在应用内注销账号，也可发送邮件至
                    factory@etfactory.dev 咨询。
                  </dd>
                </div>
              </dl>
            </div>
            <p>
              账号安全邮件已停用打开和点击追踪。邮件中不包含附件、会员
              ID、旅行条件、当前位置、已保存的地点和路线。Resend
              当前的分处理者列表可在{" "}
              <a href="https://resend.com/legal/subprocessors">
                resend.com/legal/subprocessors
              </a>{" "}
              查看。
            </p>
            <p>
              Gemini 会接收作品/取景地调查请求，或用于 AI
              路线顺序建议的序号及直线距离矩阵。仅在用户请求时，我们的服务器才会临时处理所选地点的
              ID 和公开地点坐标；请求结束后不会单独存储这些输入。Gemini
              不会接收地点 ID、名称、坐标、路线名称、当前位置、会员
              ID、电子邮箱地址或令牌。为防止账号滥用，HMAC
              标识符和请求次数会在频率限制时间窗口内处理。即使不使用 AI
              建议，也可以手动创建路线。
            </p>
          </section>

          <section id="deletion" className={styles.policySection}>
            <h2>7. 删除</h2>
            <p>
              保存期限届满或处理目的实现后，将以难以恢复的方式删除电子信息。收到注销账号请求时，电子邮箱地址、密码哈希值和
              MFA
              信息将被立即删除或替换为不可逆的随机值，会话、认证操作和同意记录将被立即删除。已退出登录、已撤销或已到期的认证会话由每小时运行的定期清理任务删除。
            </p>
            <p>
              账号、服务器端打卡记录、原始投稿、依据及审核历史将立即排除在一般查询之外，并在30天内永久删除。处于待删除状态的账号无法恢复，也无法用于登录。依法须保存的信息将与其他信息分开，在法定期限内保存后删除。
            </p>
            <p>
              经独立核实的取景地事实，在移除投稿者、原始投稿及账号关联后，仅可作为服务自行撰写的信息保留。可选分析统计数据在180天后删除；撤回分享后，相应设备的
              HMAC 统计数据将提前删除。
            </p>
          </section>

          <section id="security" className={styles.policySection}>
            <h2>8. 安全措施</h2>
            <ul className={styles.checkList}>
              <li>使用 scrypt 进行单向密码哈希</li>
              <li>短期有效的签名访问令牌与轮换式刷新令牌</li>
              <li>在服务器上存储刷新令牌哈希值，并在退出登录时使其失效</li>
              <li>
                检测到刷新令牌重复使用时撤销会话，会话自登录起绝对有效期为180天
              </li>
              <li>每小时删除已到期或已撤销的会话</li>
              <li>认证令牌存储于 SecureStore</li>
              <li>基于角色的管理员访问控制</li>
              <li>HTTPS 及独立的生产环境密钥</li>
              <li>限制登录失败次数和过量请求</li>
              <li>一次性电子邮件验证码以 HMAC 哈希值存储</li>
              <li>管理员 TOTP、恢复码及防重放措施</li>
              <li>基于 PostgreSQL 的 HMAC 频率限制</li>
              <li>对可选设备标识符进行按用途区分的 HMAC 处理</li>
              <li>管理员无法访问未提交的草稿</li>
              <li>住宅类投稿不存储详细地址或坐标</li>
            </ul>
          </section>

          <section id="rights" className={styles.policySection}>
            <h2>9. 您的权利及行使方式</h2>
            <p>
              会员可在“管理账号”中查看账号信息、退出登录或注销账号，并可在“打卡记录”中编辑或删除打卡日期和备注。无法访问应用的用户，可在{" "}
              <Link href="/about/scene-tracker/account-deletion/zh-cn">
                公开账号注销页面
              </Link>{" "}
              通过确认注册电子邮箱地址和当前密码申请注销账号。
            </p>
            <p>
              查阅、更正、删除、暂停处理、撤回同意或提出异议的请求可发送至下方的个人信息保护联系方式，其难度不会高于注册账号的流程。可在应用“设置”中开启或关闭可选的改进数据分享。
            </p>
          </section>

          <section id="contact" className={styles.policySection}>
            <h2>10. 个人信息保护联系方式</h2>
            <dl className={styles.contactList}>
              <div>
                <dt>运营形态</dt>
                <dd>由未进行营业登记的个人免费、非商业运营的服务</dd>
              </div>
              <div>
                <dt>服务名称</dt>
                <dd>etfactory.dev</dd>
              </div>
              <div>
                <dt>个人信息保护负责人</dt>
                <dd>Scene Tracker 个人信息保护负责人</dd>
              </div>
              <div>
                <dt>个人信息咨询邮箱</dt>
                <dd>
                  <a href="mailto:factory@etfactory.dev">
                    factory@etfactory.dev
                  </a>
                </dd>
              </div>
              <div>
                <dt>网站</dt>
                <dd>
                  <a href="https://etfactory.dev">https://etfactory.dev</a>
                </dd>
              </div>
            </dl>
            <p>
              目前没有已登记的商号、登记号码或营业地址。如今后引入盈利功能并进行营业登记，运营者将公布实际的经营者信息，并在变更生效前通知用户。
            </p>
          </section>

          <section id="changes" className={styles.policySection}>
            <h2>11. 本政策的变更</h2>
            <p>
              本政策自2026年12月26日起生效。重大变更将在生效前通过应用内公告或其他适当方式告知，并保留以往版本和修订历史。
            </p>
            <h3>修订历史</h3>
            <ul className={styles.historyList}>
              <li>
                <time dateTime="2026-12-26">2026.12.26</time>
                <span>
                  明确了认证会话的保存信息项目及保存期限（自登录起最长180天），并提供日文和中文译本。
                </span>
              </li>
              <li>
                <time dateTime="2026-09-15">2026.09.15</time>
                <span>
                  新增了可选海外地点信息测试版的参与设置、累计限额、Gemini
                  海外调查、共享地点信息存储、公开 API 传输范围，以及 AI
                  路线顺序建议的临时处理和距离矩阵传输范围。
                </span>
              </li>
              <li>
                <time dateTime="2026-09-03">2026.09.03</time>
                <span>
                  确定了 App Store 发布版本，并提供了内容相同的英文译本。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-26">2026.08.26</time>
                <span>
                  反映了在 AWS Lightsail 首尔自行运营 PostgreSQL
                  数据库及备份政策，以及 Vercel Hobby 公开页面处理。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-24">2026.08.24</time>
                <span>
                  公开了 Resend
                  处理委托及境外传输、个人非商业运营、公开账号注销以及30天内永久删除。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-13">2026.08.13</time>
                <span>
                  公开了投稿、住宅类保护措施、认证安全、可选假名化分析及保存规则。
                </span>
              </li>
              <li>
                <time dateTime="2026-08-08">2026.08.08</time>
                <span>
                  公开了设备端位置处理，并禁止向服务器传输及账号同步。
                </span>
              </li>
            </ul>
          </section>

          <section className={`${styles.policySection} ${styles.references}`}>
            <h2>参考资料</h2>
            <ul>
              <li>
                <a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%B3%B4%ED%98%B8%EB%B2%95">
                  韩国《个人信息保护法》
                </a>
              </li>
              <li>
                <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029334953">
                  韩国《个人信息保护法》第28条之8：个人信息的境外传输
                </a>
              </li>
              <li>
                <a href="https://resend.com/legal/dpa">Resend 数据处理附录</a>
              </li>
              <li>
                <a href="https://vercel.com/legal/privacy-notice">
                  Vercel 隐私声明
                </a>
              </li>
              <li>
                <a href="https://developer.apple.com/support/offering-account-deletion-in-your-app/">
                  Apple 应用内账号删除要求
                </a>
              </li>
            </ul>
            <p className={styles.legalFootnote}>
              本政策适用于目前已确认的运营方式和数据流。如适用法律或服务架构发生变化，将进行审查和修订。是否需要进行位置信息相关申报以及制定相应条款，须根据实际部署的架构进行评估。
            </p>
          </section>
        </article>
      </div>

      <footer className={styles.policyFooter}>
        <div>
          <p>SCENE TRACKER · PRIVACY POLICY</p>
          <span>联系方式 factory@etfactory.dev</span>
        </div>
        <Link href="/about/scene-tracker/zh-cn">查看项目页面</Link>
      </footer>
    </div>
  );
}
