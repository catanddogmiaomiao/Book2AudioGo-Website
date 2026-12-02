import type { Metadata } from "next";
import StoreLinks from "./StoreLinks";
import { MarketingLanguages } from "./MarketingNavigation";
import { localeAlternates, localizedHref, type Lang, type StorePath } from "../_data/languages";
import { PRO_LICENSE_PLANS } from "../_data/pro-price";
import { DOWNLOAD_URL } from "../_data/releases";
import { policies, SUPPORT_EMAIL } from "../_data/store-copy";

const pricing = {
  en: {
    plansTitle: "Choose your Pro license",
    plansIntro: "All four plans include the same Pro features. Choose the license duration that suits you.",
    planNames: ["3 months", "6 months", "1 year", "Perpetual"],
    planDescriptions: ["3 months of Pro access", "6 months of Pro access", "1 year of Pro access", "Keep using your purchased feature scope permanently"],
    billing: "One-time payment · No automatic renewal",
    taxNote: "Prices are in USD. The final amount and applicable taxes will be shown at checkout.",
    perpetualNote: "Perpetual licenses include maintenance and fixes for your purchased feature scope. Future separately priced features may require an optional upgrade.",
    availability: "Online checkout is being prepared. Existing redemption codes can still be redeemed in your account.",
    title: "Pricing",
    intro: "Convert ebooks to audiobooks on Windows. Use the free tools for individual chapters or choose Pro for batch conversion and reading plans.",
    free: "Free",
    freePrice: "US$0",
    freeFeatures: ["Import EPUB, PDF, TXT and DOCX", "Convert chapters manually", "Export MP3 or WAV"],
    download: "Download for Windows",
    proFeatures: ["Everything in Free", "Batch ebook conversion", "Annual reading plan"],
    redeem: "Redeem a code in your account",
    home: "Home",
    contact: "Contact support",
  },
  zh: {
    plansTitle: "选择适合你的 Pro 授权",
    plansIntro: "四档均包含相同的 Pro 功能，只需选择适合自己的使用期限。",
    planNames: ["3 个月", "6 个月", "1 年", "永久授权"],
    planDescriptions: ["享用 3 个月 Pro 功能", "享用 6 个月 Pro 功能", "享用 1 年 Pro 功能", "已购功能范围永久使用"],
    billing: "一次性付款 · 不自动续费",
    taxNote: "所有价格均以美元计价。最终金额及适用税费以结账页面为准。",
    perpetualNote: "永久授权包含已购功能范围的维护与修复；未来单独收费的新功能可按需升级购买。",
    availability: "在线购买正在准备中。已有兑换码仍可前往账号页兑换。",
    title: "定价",
    intro: "在 Windows 上把电子书转换成有声书。免费版可手动按章转换，Pro 提供批量转换和阅读计划。",
    free: "免费版",
    freePrice: "免费",
    freeFeatures: ["导入 EPUB、PDF、TXT 和 DOCX", "手动按章转换", "导出 MP3 或 WAV"],
    download: "下载 Windows 版",
    proFeatures: ["包含免费版的全部功能", "批量转换电子书", "年度阅读计划"],
    redeem: "前往账号页兑换",
    home: "首页",
    contact: "联系支持",
  },
  ja: {
    plansTitle: "Pro ライセンスを選ぶ",
    plansIntro: "どのプランも Pro の機能は同じです。利用期間をお選びください。",
    planNames: ["3か月", "6か月", "1年", "永続ライセンス"],
    planDescriptions: ["Pro を3か月利用", "Pro を6か月利用", "Pro を1年間利用", "購入した機能を期間の制限なく利用"],
    billing: "1回のお支払い · 自動更新なし",
    taxNote: "価格はすべて米ドルです。最終金額と適用される税額は決済画面に表示されます。",
    perpetualNote: "永続ライセンスには購入した機能の保守と修正が含まれます。将来、別料金の新機能には任意のアップグレードが必要になる場合があります。",
    availability: "オンライン購入は準備中です。お持ちのコードは引き続きアカウントで引き換えられます。",
    title: "料金",
    intro: "Windows で電子書籍をオーディオブックに。章別変換は無料で使えます。Pro では一括変換と読書計画が利用できます。",
    free: "無料版",
    freePrice: "無料",
    freeFeatures: ["EPUB、PDF、TXT、DOCX の読み込み","章ごとの手動変換","MP3 または WAV に書き出し"],
    download: "Windows 版をダウンロード",
    proFeatures: ["無料版の全機能","電子書籍の一括変換","年間読書計画"],
    redeem: "アカウントでコードを引き換える",
    home: "ホーム",
    contact: "サポートに連絡",
  },
  ko: {
    plansTitle: "Pro 이용권 선택",
    plansIntro: "모든 요금제는 동일한 Pro 기능을 제공합니다. 원하는 이용 기간을 선택하세요.",
    planNames: ["3개월", "6개월", "1년", "영구 이용권"],
    planDescriptions: ["Pro 기능 3개월 이용", "Pro 기능 6개월 이용", "Pro 기능 1년 이용", "구매한 기능 범위를 영구 이용"],
    billing: "일회성 결제 · 자동 갱신 없음",
    taxNote: "모든 가격은 미국 달러 기준입니다. 최종 금액과 적용 세금은 결제 화면에 표시됩니다.",
    perpetualNote: "영구 이용권에는 구매한 기능의 유지보수와 수정이 포함됩니다. 향후 별도 유료 신기능은 선택적으로 업그레이드할 수 있습니다.",
    availability: "온라인 구매를 준비 중입니다. 기존 교환 코드는 계정에서 계속 사용할 수 있습니다.",
    title: "가격",
    intro: "Windows에서 전자책을 오디오북으로 변환하세요. 장별 변환은 무료이며 Pro에는 일괄 변환과 독서 계획이 포함됩니다.",
    free: "무료 버전",
    freePrice: "무료",
    freeFeatures: ["EPUB, PDF, TXT, DOCX 가져오기","장별 수동 변환","MP3 또는 WAV로 저장"],
    download: "Windows 버전 다운로드",
    proFeatures: ["무료 버전의 모든 기능","전자책 일괄 변환","연간 독서 계획"],
    redeem: "계정에서 코드 교환",
    home: "홈",
    contact: "지원팀에 문의",
  },
  fr: {
    plansTitle: "Choisissez votre licence Pro",
    plansIntro: "Les quatre formules comprennent les mêmes fonctions Pro. Choisissez votre durée d’utilisation.",
    planNames: ["3 mois", "6 mois", "1 an", "Licence perpétuelle"],
    planDescriptions: ["Accès à Pro pendant 3 mois", "Accès à Pro pendant 6 mois", "Accès à Pro pendant 1 an", "Utilisation permanente des fonctions achetées"],
    billing: "Paiement unique · Sans renouvellement automatique",
    taxNote: "Tous les prix sont en dollars américains. Le montant final et les taxes applicables seront affichés lors du paiement.",
    perpetualNote: "La licence perpétuelle comprend la maintenance et les correctifs des fonctions achetées. De futures fonctions payantes pourront faire l’objet d’une mise à niveau facultative.",
    availability: "Le paiement en ligne est en préparation. Vous pouvez toujours utiliser vos codes existants dans votre compte.",
    title: "Tarifs",
    intro: "Convertissez vos livres numériques en livres audio sur Windows. La conversion par chapitre est gratuite. Pro comprend la conversion par lots et le programme de lecture.",
    free: "Gratuit",
    freePrice: "Gratuit",
    freeFeatures: ["Importer des fichiers EPUB, PDF, TXT et DOCX","Convertir les chapitres manuellement","Exporter en MP3 ou WAV"],
    download: "Télécharger pour Windows",
    proFeatures: ["Toutes les fonctions gratuites","Conversion de livres par lots","Programme de lecture annuel"],
    redeem: "Utiliser un code dans votre compte",
    home: "Accueil",
    contact: "Contacter l’assistance",
  },
  es: {
    plansTitle: "Elige tu licencia Pro",
    plansIntro: "Las cuatro opciones incluyen las mismas funciones Pro. Elige el período que prefieras.",
    planNames: ["3 meses", "6 meses", "1 año", "Licencia perpetua"],
    planDescriptions: ["Acceso a Pro durante 3 meses", "Acceso a Pro durante 6 meses", "Acceso a Pro durante 1 año", "Uso permanente de las funciones adquiridas"],
    billing: "Pago único · Sin renovación automática",
    taxNote: "Todos los precios están en dólares estadounidenses. El importe final y los impuestos aplicables se mostrarán al pagar.",
    perpetualNote: "La licencia perpetua incluye mantenimiento y correcciones de las funciones adquiridas. Las futuras funciones de pago podrán adquirirse mediante una actualización opcional.",
    availability: "El pago en línea está en preparación. Puedes seguir canjeando tus códigos existentes en tu cuenta.",
    title: "Precios",
    intro: "Convierte libros electrónicos en audiolibros en Windows. La conversión por capítulos es gratuita. Pro incluye conversión por lotes y un plan de lectura.",
    free: "Gratis",
    freePrice: "Gratis",
    freeFeatures: ["Importar archivos EPUB, PDF, TXT y DOCX","Convertir capítulos manualmente","Exportar a MP3 o WAV"],
    download: "Descargar para Windows",
    proFeatures: ["Todas las funciones gratuitas","Conversión de libros por lotes","Plan de lectura anual"],
    redeem: "Canjear un código en tu cuenta",
    home: "Inicio",
    contact: "Contactar con soporte",
  },
} as const;

export function storeMetadata(path: StorePath, lang: Lang): Metadata {
  const { title, intro } = path === "/pricing" ? pricing[lang] : policies[lang][path];
  const alternates = localeAlternates(path, lang);
  return {
    title: title + " | Book2Audio GO",
    description: intro,
    alternates,
    openGraph: { title, description: intro, url: alternates.canonical, siteName: "Book2Audio GO", type: "website" },
    twitter: { card: "summary", title, description: intro },
  };
}

function PricingDetails({ lang }: { lang: keyof typeof pricing }) {
  const copy = pricing[lang];
  return <>
    <section className="licenseOverview" aria-labelledby="license-heading">
      <h2 id="license-heading">{copy.plansTitle}</h2>
      <p>{copy.plansIntro}</p>
      <div className="licensePlans">
        {PRO_LICENSE_PLANS.map((plan, index) => <section className={`licensePlan${plan.id === "perpetual" ? " perpetualPlan" : ""}`} key={plan.id}>
          <h3>{copy.planNames[index]}</h3>
          <p className="storePrice">{plan.price}</p>
          <p className="licenseDescription">{copy.planDescriptions[index]}</p>
          <p className="licenseBilling">{copy.billing}</p>
        </section>)}
      </div>
      <p className="licenseNote">{copy.taxNote}</p>
      <p className="licenseNote">{copy.perpetualNote}</p>
    </section>
    <div className="storePlans">
      <section>
        <h2>{copy.free}</h2>
        <p className="storePrice">{copy.freePrice}</p>
        <ul>{copy.freeFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <a className="primary" href={DOWNLOAD_URL}>{copy.download}</a>
      </section>
      <section>
        <h2>Book2Audio GO Pro</h2>
        <ul>{copy.proFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <p>{copy.availability}</p>
        <a className="guideLink" href={localizedHref("/account", lang)}>{copy.redeem}</a>
      </section>
    </div>
  </>;
}

export default function StorePage({ path, lang }: { path: StorePath; lang: Lang }) {
  const copy = pricing[lang];
  const policy = path === "/pricing" ? null : policies[lang][path];
  return <main>
    <nav className="nav wrap">
      <a className="brand" href={localizedHref("/", lang)}><span className="brandmark">B<span>▶</span></span><strong>Book2Audio <i>GO</i></strong></a>
      <MarketingLanguages lang={lang} path={path} />
    </nav>
    <article className={`guidePage wrap storePage${path === "/pricing" ? " pricingPage" : ""}`}>
      <h1>{policy?.title ?? copy.title}</h1>
      <p className="lead">{policy?.intro ?? copy.intro}</p>
      {policy ? policy.sections.map(({ title, text, links }) =>
        <section className="storeSection" key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
          {links?.map(link => <a className="guideLink storeReference" key={link.href} href={link.href}>{link.label}</a>)}
        </section>
      ) : <PricingDetails lang={lang} />}
      <p><a className="guideLink" href={`mailto:${SUPPORT_EMAIL}`}>{copy.contact}</a></p>
    </article>
    <footer className="wrap storeFooter">
      <a href={localizedHref("/", lang)}>{copy.home}</a>
      <StoreLinks lang={lang} current={path} />
    </footer>
  </main>;
}
