import React from "react";
import { Link } from "wouter";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";

const SUPPORT_EMAIL = "xiandao456@gmail.com";
const WHATSAPP_URL = "https://wa.me/60106519843?text=您好，我想咨询鹿联AI的数据隐私或账户数据删除";
const LAST_UPDATED = "2026年9月1日";

type Section = {
  title: string;
  paragraphs?: React.ReactNode[];
  bullets?: React.ReactNode[];
};

function LegalLayout({
  eyebrow,
  title,
  summary,
  sections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sections: Section[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 no-underline text-foreground">
            <span className="w-9 h-9 rounded-xl bg-primary text-primary-foreground grid place-items-center font-bold text-xl">鹿</span>
            <span className="font-bold text-lg sm:text-xl">鹿联AI · LULIAN AI</span>
          </Link>
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">返回官网</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <section className="rounded-3xl border bg-card p-6 sm:p-10 shadow-sm mb-8">
          <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-4">
            <ShieldCheck className="w-5 h-5" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5">{title}</h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-8 max-w-3xl">{summary}</p>
          <p className="text-sm text-muted-foreground mt-6">最后更新 / Last updated：{LAST_UPDATED}</p>
        </section>

        <div className="space-y-5">
          {sections.map((section, index) => (
            <section key={`${index}-${section.title}`} className="rounded-2xl border bg-card p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">{section.title}</h2>
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="text-muted-foreground leading-7 mb-3 last:mb-0">{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-7">
                  {section.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border bg-primary/5 p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-3">隐私与数据问题联系我们</h2>
          <p className="text-muted-foreground leading-7 mb-5">请勿通过邮件或 WhatsApp 发送密码、Access Token、App Secret、银行卡资料或其他登录凭据。</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border bg-background px-4 font-semibold hover:bg-muted transition-colors" href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail className="w-4 h-4" /> {SUPPORT_EMAIL}
            </a>
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-white font-semibold hover:opacity-90 transition-opacity" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4" /> WhatsApp 联系我们
            </a>
          </div>
        </section>

        <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:text-foreground">隐私政策</Link>
          <Link href="/terms" className="hover:text-foreground">服务条款</Link>
          <Link href="/data-deletion" className="hover:text-foreground">用户数据删除</Link>
        </nav>
      </main>
    </div>
  );
}

export function PrivacyPolicy() {
  const sections: Section[] = [
    {
      title: "1. 我们是谁",
      paragraphs: [
        <>LULIAN AI（鹿联AI）提供面向本地商家的营销、内容、广告管理和增长工具。本隐私政策适用于 xiandaoai.com 以及通过该网站连接的鹿联AI产品与服务。</>,
        <>当您通过 Meta/Facebook 登录或授权连接 Facebook Page、Instagram Professional Account、广告账户或其他企业资产时，我们仅在您授权且为提供对应功能所必需的范围内处理数据。</>,
      ],
    },
    {
      title: "2. 我们可能收集的数据",
      bullets: [
        <>您主动提交的商家资料，例如门店名称、项目、营业信息、联系信息、营销目标和您上传或选择的素材。</>,
        <>账号与授权信息，例如内部用户ID、工作区ID、角色、授权状态以及用于维持会话的必要技术信息。</>,
        <>经您授权从 Meta 获得的企业资产信息，例如 Facebook Page/Instagram/广告账户的标识符、名称、连接状态及与您请求功能相关的内容或统计数据。</>,
        <>为执行社媒发布或广告管理所需的内容、排期、状态、远端任务编号和结果链接等操作记录。</>,
        <>安全、审计和错误诊断所需的有限日志。我们不会要求您把 Meta 密码或 App Secret 提供给鹿联AI。</>,
      ],
    },
    {
      title: "3. 我们如何使用数据",
      bullets: [
        <>完成您主动发起的账号连接、主页/Instagram/广告账户选择与授权。</>,
        <>生成、审核、排期和发布您批准的内容，并向您显示真实执行状态。</>,
        <>读取您授权的广告与营销数据，用于报告、诊断、优化建议以及您明确批准的广告管理操作。</>,
        <>提供客户支持、排查故障、防止滥用、保护账户安全并保留必要审计记录。</>,
        <>遵守适用法律、平台政策及监管要求。</>,
      ],
    },
    {
      title: "4. Meta/Facebook 数据的特别说明",
      paragraphs: [
        <>鹿联AI仅请求产品功能实际需要的 Meta 权限。不同功能可能需要读取主页列表、主页互动信息、Instagram 专业账号、发布内容、读取或管理广告等权限。具体授权范围会显示在 Meta 授权界面中，并由您决定是否批准。</>,
        <>如果某项权限、账号连接或平台能力尚未完成，我们会显示“尚未连接/需要授权/无法使用”，不会把模拟结果标记为真实平台成功。</>,
      ],
    },
    {
      title: "5. 数据共享与出售",
      paragraphs: [
        <>我们不会向数据经纪商出售您的个人数据，也不会为了第三方自己的独立广告目的出售您通过 Meta 授权给鹿联AI的数据。</>,
        <>为提供服务，我们可能使用托管、数据库、分析、消息、广告或社媒平台等必要服务商。这些服务商仅在履行服务所需范围内处理数据，并受相应合同、平台规则或法律义务约束。</>,
      ],
    },
    {
      title: "6. 数据保存与安全",
      paragraphs: [
        <>我们采取访问控制、最小权限、服务端凭据管理、传输加密、审计和隔离等措施保护数据。第三方 Access Token、API Key 和 App Secret 不应出现在公开网页或客户端代码中。</>,
        <>数据仅在提供服务、处理争议、安全审计或法律要求所需期限内保存。授权失效、账号解除连接或用户提出有效删除请求后，我们会删除或匿名化不再需要的数据。</>,
      ],
    },
    {
      title: "7. 您的权利与选择",
      bullets: [
        <>您可以停止使用服务、撤销第三方平台授权或解除连接。</>,
        <>您可以要求访问、更正或删除我们保存的与您相关的数据，具体以适用法律为准。</>,
        <>有关删除流程，请访问 /data-deletion 页面。</>,
      ],
    },
    {
      title: "8. 跨境处理与第三方服务",
      paragraphs: [
        <>鹿联AI服务可能使用位于不同国家或地区的云服务。我们会在适用法律允许的范围内采取合理措施保护跨境处理的数据。</>,
        <>Meta、Google、WhatsApp 等第三方服务拥有各自独立的隐私政策与条款；您在这些平台上的使用同时受其规则约束。</>,
      ],
    },
    {
      title: "9. 儿童隐私",
      paragraphs: [<>鹿联AI面向企业与商家，不面向儿童提供服务，也不会有意收集儿童个人数据。</>],
    },
    {
      title: "10. 政策更新",
      paragraphs: [<>我们可能根据产品、法律或平台政策变化更新本政策。重大变化会在本页面更新日期并在合理情况下提供额外通知。</>],
    },
  ];

  return <LegalLayout eyebrow="Privacy Policy" title="隐私政策" summary="本政策说明鹿联AI在您使用网站、连接 Meta/Facebook/Instagram/广告账户及使用营销服务时如何收集、使用、保存和删除数据。" sections={sections} />;
}

export function TermsOfService() {
  const sections: Section[] = [
    {
      title: "1. 服务范围",
      paragraphs: [
        <>鹿联AI提供营销内容、账号连接、社媒发布、广告管理、数据分析、线索与增长相关的软件或人工辅助服务。具体功能、额度、价格和服务边界以您购买的套餐、订单或双方书面约定为准。</>,
      ],
    },
    {
      title: "2. 账号与授权",
      bullets: [
        <>您应确保自己有权连接和管理所选择的 Facebook Page、Instagram、广告账户及其他第三方资产。</>,
        <>您不得向鹿联AI提交您无权使用的账号、素材、商标、客户数据或第三方内容。</>,
        <>您负责保护自己的登录凭据；鹿联AI不会要求您通过聊天发送 Meta 密码、App Secret 或 Access Token。</>,
      ],
    },
    {
      title: "3. 内容、广告与客户确认",
      paragraphs: [
        <>涉及公开发布、广告创建/修改或其他可能产生外部影响的动作，应以产品中显示的确认流程和实际平台能力为准。草稿、建议、排期中和“待核验”等状态不等于第三方平台已成功发布。</>,
        <>您应在提交或批准前核对价格、优惠、资质声明、图片/视频使用权、肖像授权及其他业务事实。</>,
      ],
    },
    {
      title: "4. 第三方平台",
      paragraphs: [
        <>鹿联AI可能依赖 Meta、Facebook、Instagram、Google、WhatsApp 或其他第三方平台。第三方可能调整 API、权限、审核规则、账户限制或服务可用性，这些变化可能影响部分功能。</>,
        <>我们不会保证第三方平台永久提供某项接口或保证账号不会受到第三方依据其政策采取的限制。</>,
      ],
    },
    {
      title: "5. 广告预算与效果",
      paragraphs: [
        <>除非订单明确写明，第三方广告媒体预算与鹿联AI的软件/服务费用相互独立。广告预算由您或经您授权的一方控制。</>,
        <>我们会基于可获得的数据提供优化能力，但不保证具体曝光量、咨询量、成交量、收入、ROI 或排名。营销效果会受到行业、地区、价格、竞争、素材、预算、门店承接能力及平台变化等因素影响。</>,
      ],
    },
    {
      title: "6. 禁止用途",
      bullets: [
        <>违法、欺诈、侵犯隐私、骚扰、歧视或规避平台政策的用途。</>,
        <>冒用他人企业资产、未经授权处理个人数据或上传无权使用的素材。</>,
        <>试图绕过访问控制、获取他人工作区数据、逆向攻击系统或滥用自动化功能。</>,
      ],
    },
    {
      title: "7. 费用、暂停与终止",
      paragraphs: [
        <>套餐、积分、退款或续费规则以购买页面、订单或双方书面约定为准。逾期、违规、安全风险、第三方授权失效或平台限制可能导致相关功能暂停。</>,
        <>您可以停止使用服务并撤销第三方授权。终止服务不会自动取消已经在第三方平台产生且无法撤回的动作；我们会按实际能力协助处理。</>,
      ],
    },
    {
      title: "8. 知识产权",
      paragraphs: [
        <>您保留对自己原有品牌、资料和依法拥有的素材的权利。鹿联AI及其软件、界面、算法、流程、商标和通用模板中的知识产权归相应权利人所有。</>,
      ],
    },
    {
      title: "9. 责任限制",
      paragraphs: [
        <>在适用法律允许的最大范围内，鹿联AI不对第三方平台中断、账号处罚、网络故障或您提供的不准确/未经授权资料所直接导致的损失承担超出法律要求的责任。</>,
        <>如您与鹿联AI签署了单独的订单、主服务协议或其他书面合同，冲突部分以该书面合同为准。</>,
      ],
    },
    {
      title: "10. 适用规则与更新",
      paragraphs: [
        <>具体签约主体、适用法律和争议处理方式以您的订单或服务协议中列明的签约实体为准。我们可能因产品、法律或平台规则变化更新本条款，并在本页标注更新时间。</>,
      ],
    },
  ];

  return <LegalLayout eyebrow="Terms of Service" title="服务条款" summary="使用鹿联AI网站、软件或营销服务即表示您同意遵守本条款，以及您使用的第三方平台所适用的政策与规则。" sections={sections} />;
}

export function DataDeletion() {
  const sections: Section[] = [
    {
      title: "1. 直接向鹿联AI提交删除请求",
      paragraphs: [
        <>您可以通过本页底部的邮箱或 WhatsApp 联系我们，并明确写明“删除我的鹿联AI数据”。为防止他人冒充，我们可能要求您提供能够证明您有权管理相关商家/工作区的有限信息。</>,
        <>请不要发送密码、Access Token、App Secret、验证码或银行卡资料。</>,
      ],
    },
    {
      title: "2. 撤销 Meta/Facebook 授权",
      bullets: [
        <>登录您用于授权鹿联AI的 Facebook/Meta 账号。</>,
        <>进入 Facebook/Meta 的设置与隐私设置，找到“Business Integrations（商业集成）”或“Apps and Websites（应用和网站）”。Meta 的界面名称可能因地区和版本不同而变化。</>,
        <>找到“LULIAN AI Store Growth”并选择移除/撤销访问。</>,
        <>撤销后，鹿联AI将无法继续使用已失效的 Meta 授权访问对应资产。若您还希望删除鹿联AI系统内保存的历史业务记录，请继续完成第1步的删除请求。</>,
      ],
    },
    {
      title: "3. 我们会删除什么",
      bullets: [
        <>与您的鹿联AI账号/工作区关联、且不再为提供服务所需要的个人数据。</>,
        <>与已解除连接的 Meta/Facebook/Instagram 资产关联、且没有合法保留理由的授权派生数据。</>,
        <>可合理删除的账号配置、历史操作记录、上传资料或其他业务数据。</>,
      ],
    },
    {
      title: "4. 可能需要保留的有限数据",
      paragraphs: [
        <>若法律、税务、争议处理、安全、反欺诈或审计义务要求，我们可能在必要期限内保留最少量记录。保存期结束后会删除或匿名化。</>,
      ],
    },
    {
      title: "5. 处理时间与确认",
      paragraphs: [
        <>我们通常会在收到可验证的删除请求后尽快处理，并在不晚于适用法律要求的期限内完成。一般目标是在30天内完成或告知您需要额外时间的原因。</>,
        <>处理完成后，我们会通过您请求时使用的联系方式确认结果。第三方平台自身保存的数据需按照该第三方的删除机制处理。</>,
      ],
    },
  ];

  return <LegalLayout eyebrow="User Data Deletion" title="用户数据删除说明" summary="您可以随时撤销鹿联AI对第三方平台的授权，并要求删除鹿联AI系统中与您相关且不再需要的数据。" sections={sections} />;
}
