"use client";

import { useEffect, useState } from "react";
import { localizedHref, type Lang } from "../_data/languages";
import { DOWNLOAD_URL } from "../_data/releases";

const copy = {
  en: { label: "A welcome gift for new accounts", before: "", after: " days of PRO, free", detail: "Verify your email to start. No card required. No automatic charge.", action: "Register for free" },
  zh: { label: "新用户注册礼遇", before: "注册即享 ", after: " 天 PRO", detail: "验证邮箱即可领取。无需银行卡，到期不自动扣款。", action: "免费注册，领取体验" },
  ja: { label: "新規登録特典", before: "PRO を ", after: " 日間無料体験", detail: "メール確認で開始。カード不要、自動課金なし。", action: "無料で登録する" },
  ko: { label: "신규 가입 혜택", before: "PRO ", after: "일 무료 체험", detail: "이메일 인증 후 시작하세요. 카드 등록과 자동 결제는 없습니다.", action: "무료로 가입하기" },
  fr: { label: "Un cadeau de bienvenue", before: "", after: " jours de PRO offerts", detail: "Vérifiez votre e-mail pour commencer. Sans carte ni prélèvement automatique.", action: "S’inscrire gratuitement" },
  es: { label: "Un regalo de bienvenida", before: "", after: " días de PRO gratis", detail: "Verifica tu correo para empezar. Sin tarjeta ni cobros automáticos.", action: "Registrarse gratis" },
};

export default function RegistrationOffer({ lang }: { lang: Lang }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    fetch("/api/account/registration-benefit", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then((offer: unknown) => {
        if (controller.signal.aborted || !offer || typeof offer !== "object") return;
        const data = offer as {enabled?: unknown; days?: unknown};
        if (data.enabled === true && typeof data.days === "number" && Number.isInteger(data.days) && data.days >= 1 && data.days <= 365)
          setDays(data.days);
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);
  if (days === null) return null;
  const t = copy[lang];
  const download = {en:"Download for Windows",zh:"下载 Windows 版",ja:"Windows 版をダウンロード",ko:"Windows 버전 다운로드",fr:"Télécharger pour Windows",es:"Descargar para Windows"}[lang];
  return <aside className="registrationOffer wrap" aria-labelledby="registrationOfferTitle">
    <div className="registrationOfferCopy">
      <p className="registrationOfferLabel">{t.label}</p>
      <h2 id="registrationOfferTitle">{t.before}<strong>{days}</strong>{t.after}</h2>
      <p className="registrationOfferDetail">{t.detail}</p>
    </div>
    <div className="registrationOfferActions">
      <a className="registrationOfferAction" href={localizedHref("/account?mode=register", lang)}>{t.action}</a>
      <a className="registrationOfferAction registrationOfferDownload" href={DOWNLOAD_URL}>{download}</a>
    </div>
  </aside>;
}
