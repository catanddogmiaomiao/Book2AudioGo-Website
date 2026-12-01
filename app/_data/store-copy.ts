import type { Lang, StorePath } from "./languages";

export const SUPPORT_EMAIL = "book2audiogo@hotmail.com";

type TextLink = { href: string; label: string };
type Section = { title: string; text: string; links?: TextLink[] };
type Policy = { title: string; intro: string; sections: Section[] };


export const policies: Record<Lang, Record<Exclude<StorePath, "/pricing">, Policy>> = {
  en: {
    "/terms": {
      title: "Terms of Service",
      intro: "Book2Audio GO is developed and operated by GUO XINYU, an independent developer, under the Book2Audio GO brand. These terms apply to the Book2Audio GO website and Windows app.",
      sections: [
        { title: "Using the app", text: "Book2Audio GO grants you a limited license to use the software. Convert only books and documents you are authorized to use and respect any rights or restrictions that apply to the source material and resulting audio. Do not bypass copy protection or share audio without the necessary permissions." },
        { title: "Free and Pro licenses", text: "The free version supports manual chapter conversion. Pro features are listed before purchase. A one-time license has no automatic renewal; its release scope and device allowance are shown before payment. Redemption-code duration and conditions follow the original listing. Existing purchased rights are not reduced by a change of payment provider." },
        { title: "Purchases and support", text: "Redemption codes are currently sold through Xianyu. Online checkout is being prepared and is not yet available for live purchases. When enabled, the payment provider and applicable purchase terms will be shown before payment. For product or license assistance, contact us using the details on this page." },
        { title: "Third-party services and consumer rights", text: "Online speech synthesis depends on the availability of the selected provider. Some formats require extractable text. Applicable consumer guarantees and statutory rights continue to apply." },
      ],
    },
    "/privacy": {
      title: "Privacy Policy",
      intro: "This policy explains how Book2Audio GO handles data through its website, account service and Windows app. GUO XINYU, the independent developer operating under the Book2Audio GO brand, is responsible for the personal data processing described below.",
      sections: [
        { title: "Books, text and audio", text: "The app parses books and saves exported audio on your device. With a local TTS model, speech synthesis runs on your device. With online speech synthesis, the text needed for conversion is sent to the selected online speech service for processing. The Microsoft online voices receive the selected text and voice settings through Edge TTS." },
        { title: "Accounts and licenses", text: "We process account information such as username and email, verification records, device activation details and purchase or redemption records to sign you in, manage Pro access and help resolve support requests. Resend delivers verification and password reset emails." },
        { title: "Feedback and usage information", text: "We store the message you submit and any email address or rating you choose to provide so we can review and respond. We use network information to limit abuse. Website statistics may include approximate region, page visits and downloads. Optional desktop analytics are off by default. If enabled in the app settings, they record an installation identifier and events such as imports, conversions and activation, without book contents or file paths. These events are kept for 90 days." },
        { title: "Payments and service providers", text: "Cloudflare provides website and account-service infrastructure. Xianyu handles orders placed on its platform. When online checkout is enabled, the identified payment provider processes payment and billing information under the privacy notice shown at checkout. We receive transaction identifiers, payment status and the information needed to deliver the license; our account service does not store full card details." },
        { title: "Retention and privacy requests", text: "We keep information as needed to provide the service, administer licenses, respond to requests, prevent abuse and comply with applicable obligations. You can ask about access, correction or deletion using the Feedback button on this site. Include a reply email so we can follow up." },
      ],
    },
    "/refunds": {
      title: "Refund Policy",
      intro: "Use the channel through which you purchased Book2Audio GO Pro to request a refund.",
      sections: [
        { title: "Xianyu redemption codes", text: "Open the original Xianyu order and use its after-sales or refund option, or contact the seller through that order. Include the order number and describe the problem. Eligibility follows the order terms, platform rules and applicable consumer law." },
        { title: "Online purchases", text: "Request a refund through the original receipt or contact our support with your order reference. The terms displayed before purchase and applicable consumer rights determine eligibility. Contact us about duplicate charges, non-delivery or software defects. A change of payment provider does not remove rights associated with an existing order." },
        { title: "License and activation help", text: "For trouble redeeming a code or activating Pro, use the Feedback button on this site. If a purchase is refunded, access under the refunded license may be revoked." },
      ],
    },
  },
  zh: {
    "/terms": {
      title: "服务条款",
      intro: "Book2Audio GO 由独立开发者 GUO XINYU 以 Book2Audio GO 品牌开发和运营。本条款适用于 Book2Audio GO 官网和 Windows 应用。",
      sections: [
        { title: "软件使用许可", text: "Book2Audio GO 授予你使用本软件的有限许可。请仅转换你有权使用的书籍和文档，并遵守原始内容及生成音频适用的权利和限制。请勿绕过版权保护，或在未获必要授权的情况下分享音频。" },
        { title: "免费版与 Pro 授权", text: "免费版支持手动章节转换。Pro 功能以购买前展示的说明为准。一次性授权不自动续费，适用的发行范围和设备额度会在付款前列明。兑换码的期限和条件以原商品说明为准。更换支付服务商不会缩减已经购买的约定权益。" },
        { title: "购买与支持", text: "目前可通过闲鱼购买兑换码。在线结账正在准备中，尚未开放正式付款；开放后将在付款前展示实际支付服务商及适用交易条款。产品或授权问题请通过本页联系方式联系我们。" },
        { title: "第三方服务与消费者权益", text: "在线语音合成依赖所选服务商的可用性，部分格式需要文件中含有可提取的文本。适用法律赋予的消费者权利和保障继续有效。" },
      ],
    },
    "/privacy": {
      title: "隐私政策",
      intro: "本政策说明 Book2Audio GO 官网、账号服务和 Windows 应用如何处理数据。以 Book2Audio GO 品牌运营的独立开发者 GUO XINYU 是本政策所述个人信息的处理者。",
      sections: [
        { title: "书籍、文本与音频", text: "应用在你的设备上解析书籍和保存导出的音频。使用本地语音模型时，合成在你的设备上完成。使用在线语音合成时，转换所需的文本会发送给所选服务商处理。微软在线语音通过 Edge TTS 接收所选文本和语音参数。" },
        { title: "账号与授权", text: "我们处理用户名、邮箱、验证记录、设备激活信息和购买或兑换记录，用于登录、管理 Pro 授权和处理支持请求。验证码和密码重置邮件通过 Resend 发送。" },
        { title: "反馈与使用统计", text: "我们会保存你提交的留言及选填的邮箱、评分，用于处理和回复反馈，并使用网络信息限制滥用。网站统计可能包括大致地区、页面访问和下载记录。桌面端使用分析默认关闭，可在设置中开启。开启后会记录安装标识以及导入、转换和激活等事件，不包含书籍正文或文件路径。使用分析事件保存 90 天。" },
        { title: "支付与服务提供商", text: "Cloudflare 为网站和账号服务提供基础设施。闲鱼处理其平台内的订单。在线结账开放后，实际支付服务商将按结账时展示的隐私说明处理付款及账单信息。我们接收交易编号、付款状态和交付授权所需的信息；账号服务不保存完整银行卡资料。" },
        { title: "保存期限与隐私请求", text: "我们按提供服务、管理授权、响应请求、防止滥用及履行适用义务所需的期限保存信息。如需查询、更正或删除个人资料，请使用本站的「留言与反馈」按钮，并留下回复邮箱。" },
      ],
    },
    "/refunds": {
      title: "退款政策",
      intro: "请通过你购买 Book2Audio GO Pro 的渠道申请退款。",
      sections: [
        { title: "闲鱼兑换码", text: "打开闲鱼原订单，使用订单售后或退款入口，或通过该订单联系卖家。请提供订单号并说明问题。退款资格按订单约定、平台规则和适用的消费者保护法律处理。" },
        { title: "在线购买订单", text: "请通过原订单收据中的入口申请退款，或提供订单编号联系我们。退款资格以购买前展示的规则及适用的消费者权利为准。重复扣款、未交付和软件缺陷等问题可联系售后核实。更换支付服务商不会免除原订单对应的售后责任。" },
        { title: "兑换与激活帮助", text: "如果遇到兑换或激活问题，请使用本站的「留言与反馈」按钮。订单退款后，对应的付费授权可能被撤销。" },
      ],
    },
  },
  ja: {
    "/terms": {
      title: "利用規約",
      intro: "Book2Audio GO は、独立開発者 GUO XINYU が Book2Audio GO ブランドで開発・運営しています。本規約は Book2Audio GO のウェブサイトと Windows アプリに適用されます。",
      sections: [
        { title: "ライセンスとコンテンツ", text: "本ソフトウェアは定められた範囲で利用できます。利用する権利のある書籍や文書のみを変換し、原本および生成した音声に適用される権利を守ってください。コピー保護の回避や無断共有はできません。" },
        { title: "無料版と Pro", text: "無料版では章ごとの手動変換ができます。Pro の機能は購入前の説明をご確認ください。買い切りライセンスは自動更新されず、対象リリースと端末数は支払い前に表示されます。引き換えコードの期間と条件は元の商品説明に従います。決済事業者の変更によって購入済みの権利が縮小されることはありません。" },
        { title: "購入とサポート", text: "現在、引き換えコードは閑魚（Xianyu）で販売しています。オンライン決済は準備中で、本番の支払いはまだ受け付けていません。開始時には決済事業者と購入条件を支払い前に表示します。製品やライセンスについては、このページの連絡先をご利用ください。" },
        { title: "外部サービスと消費者の権利", text: "オンライン音声合成は選択したサービスの稼働状況に依存します。一部のファイル形式では抽出可能なテキストが必要です。法令で認められる消費者の権利は引き続き適用されます。" },
      ],
    },
    "/privacy": {
      title: "プライバシーポリシー",
      intro: "Book2Audio GO ブランドで運営する独立開発者 GUO XINYU が、ウェブサイト、アカウントサービス、Windows アプリにおける以下の個人データの取り扱いに責任を負います。",
      sections: [
        { title: "書籍、テキスト、音声", text: "書籍の解析と音声の保存は端末で行います。ローカルモデルでは端末内で音声を合成します。オンライン合成では選択したサービスに必要なテキストを送信します。Microsoft のオンライン音声は Edge TTS を通じて選択したテキストと音声設定を受け取ります。" },
        { title: "アカウントとライセンス", text: "ユーザー名、メールアドレス、認証記録、端末の有効化情報、購入や引き換えの記録を、ログイン、Pro の管理、サポートに使用します。認証メールとパスワード再設定メールは Resend が配信します。" },
        { title: "フィードバックと利用統計", text: "お問い合わせの内容と任意で入力されたメールアドレスや評価を保存します。不正防止にネットワーク情報を使います。サイトではおおよその地域、訪問やダウンロードを集計する場合があります。デスクトップ版の任意の分析は初期設定で無効です。有効にするとインストール識別子、インポート、変換、有効化などのイベントを90日間保存します。書籍本文やファイルパスは含みません。" },
        { title: "決済とサービス提供元", text: "Cloudflare はサイトとアカウントサービスの基盤を提供します。閑魚内の注文は同プラットフォームが扱います。オンライン決済の開始後は、表示された決済事業者が決済画面のプライバシー通知に従って支払い・請求情報を処理します。当方は取引番号、支払い状況、ライセンス交付に必要な情報を受領し、カード情報全体は保存しません。" },
        { title: "保存とプライバシーに関する請求", text: "サービス提供、不正防止、サポートや法的義務に必要な期間、情報を保持します。開示、訂正、削除はこのページの連絡先からご請求いただけます。" },
      ],
    },
    "/refunds": {
      title: "返金ポリシー",
      intro: "Book2Audio GO Pro の返金は購入した窓口から申請してください。",
      sections: [
        { title: "閑魚の引き換えコード", text: "閑魚の元の注文から返金・アフターサービスを申請するか、出品者にご連絡ください。注文番号と問題の内容をご用意ください。注文時の条件、プラットフォームの規則、適用法に従います。" },
        { title: "オンライン購入", text: "元の領収書の窓口から返金を申請するか、注文番号を添えてサポートにお問い合わせください。購入前に表示された条件と適用される消費者の権利に基づき対応します。重複請求、未交付、ソフトウェアの不具合もご相談ください。決済事業者の変更によって既存注文のサポート責任がなくなることはありません。" },
        { title: "有効化に関するサポート", text: "コードや有効化に問題がある場合はフィードバック機能をご利用ください。返金された注文に対応するライセンスは取り消されることがあります。" },
      ],
    },
  },
  ko: {
    "/terms": {
      title: "이용약관",
      intro: "Book2Audio GO는 독립 개발자 GUO XINYU가 Book2Audio GO 브랜드로 개발하고 운영합니다. 본 약관은 Book2Audio GO 웹사이트와 Windows 앱에 적용됩니다.",
      sections: [
        { title: "소프트웨어 사용권", text: "이 소프트웨어는 정해진 범위에서 사용할 수 있습니다. 사용할 권한이 있는 도서와 문서만 변환하고 원본과 생성된 오디오에 적용되는 권리를 존중해 주세요. 복제 방지를 우회하거나 허가 없이 오디오를 공유하지 마세요." },
        { title: "무료 버전과 Pro", text: "무료 버전은 챕터별 수동 변환을 지원합니다. Pro 기능은 구매 전 안내를 확인해 주세요. 일회성 라이선스는 자동 갱신되지 않으며 적용 릴리스와 기기 수는 결제 전에 표시됩니다. 교환 코드의 기간과 조건은 원래 상품 설명을 따릅니다. 결제 제공업체 변경으로 이미 구매한 권리가 축소되지는 않습니다." },
        { title: "구매 및 지원", text: "현재 교환 코드는 셴위(Xianyu)에서 판매합니다. 온라인 결제는 준비 중이며 실제 결제는 아직 제공하지 않습니다. 개시 시 결제 전에 제공업체와 적용 구매 조건을 안내합니다. 제품 및 라이선스 문의는 이 페이지의 연락처를 이용해 주세요." },
        { title: "외부 서비스 및 소비자 권리", text: "온라인 음성 합성은 선택한 서비스의 운영 상태에 따라 달라집니다. 일부 형식은 추출 가능한 텍스트가 필요합니다. 관련 법에 따른 소비자 권리는 계속 적용됩니다." },
      ],
    },
    "/privacy": {
      title: "개인정보 처리방침",
      intro: "Book2Audio GO 브랜드로 운영하는 독립 개발자 GUO XINYU는 웹사이트, 계정 서비스 및 Windows 앱에서 아래에 설명된 개인정보 처리의 책임자입니다.",
      sections: [
        { title: "도서, 텍스트 및 오디오", text: "도서 분석과 오디오 저장은 기기에서 이루어집니다. 로컬 모델은 기기에서 음성을 합성합니다. 온라인 합성을 선택하면 변환에 필요한 텍스트가 해당 서비스로 전송됩니다. Microsoft 온라인 음성에는 Edge TTS를 통해 선택한 텍스트와 음성 설정이 전송됩니다." },
        { title: "계정 및 사용권", text: "사용자 이름, 이메일, 인증 기록, 기기 활성화 정보, 구매 및 교환 기록을 로그인, Pro 관리와 지원에 사용합니다. 인증과 비밀번호 재설정 이메일은 Resend가 발송합니다." },
        { title: "피드백 및 사용 통계", text: "피드백과 선택 입력한 이메일 및 평점을 저장하며, 악용 방지를 위해 네트워크 정보를 사용합니다. 웹사이트 통계에는 대략적인 지역, 방문 및 다운로드가 포함될 수 있습니다. 데스크톱의 선택적 분석은 기본적으로 꺼져 있습니다. 켜면 설치 식별자와 가져오기, 변환, 활성화 등의 이벤트를 90일간 저장합니다. 도서 본문이나 파일 경로는 포함되지 않습니다." },
        { title: "결제 및 서비스 제공업체", text: "Cloudflare는 사이트와 계정 서비스의 인프라를 제공합니다. 셴위 주문은 해당 플랫폼에서 처리합니다. 온라인 결제 개시 후에는 표시된 결제 제공업체가 결제 화면의 개인정보 안내에 따라 결제와 청구 정보를 처리합니다. 당사는 거래 번호, 결제 상태와 라이선스 제공에 필요한 정보를 수신하며 전체 카드 정보는 저장하지 않습니다." },
        { title: "보관 및 개인정보 요청", text: "서비스 운영, 지원, 악용 방지 및 법적 의무 이행에 필요한 기간 동안 정보를 보관합니다. 열람, 수정 또는 삭제는 이 페이지의 연락처로 요청할 수 있습니다." },
      ],
    },
    "/refunds": {
      title: "환불 정책",
      intro: "Book2Audio GO Pro를 구매한 경로에서 환불을 신청해 주세요.",
      sections: [
        { title: "셴위 교환 코드", text: "셴위의 원래 주문에서 환불이나 사후 지원을 요청하거나 해당 주문을 통해 판매자에게 연락하세요. 주문 번호와 문제를 알려 주세요. 주문 조건, 플랫폼 규정 및 관련 소비자 보호법이 적용됩니다." },
        { title: "온라인 구매", text: "원래 영수증의 안내에 따라 환불을 요청하거나 주문 번호와 함께 지원팀에 문의해 주세요. 구매 전 표시된 조건과 적용되는 소비자 권리에 따라 처리합니다. 중복 청구, 미제공, 소프트웨어 결함도 문의할 수 있습니다. 제공업체 변경은 기존 주문에 대한 지원 책임을 없애지 않습니다." },
        { title: "활성화 지원", text: "교환 또는 활성화에 문제가 있으면 사이트의 피드백 버튼을 이용하세요. 환불된 주문의 사용권은 취소될 수 있습니다." },
      ],
    },
  },
  fr: {
    "/terms": {
      title: "Conditions d’utilisation",
      intro: "Book2Audio GO est développé et exploité par GUO XINYU, développeur indépendant, sous la marque Book2Audio GO. Ces conditions s’appliquent au site et à l’application Windows Book2Audio GO.",
      sections: [
        { title: "Licence du logiciel", text: "Vous disposez d’une licence limitée d’utilisation du logiciel. Convertissez uniquement les livres et documents que vous êtes autorisé à utiliser. Respectez les droits applicables à la source et à l’audio produit. Ne contournez pas les protections et ne partagez pas l’audio sans autorisation." },
        { title: "Éditions gratuite et Pro", text: "La version gratuite permet la conversion manuelle par chapitre. Les fonctions Pro sont précisées avant l’achat. Une licence à paiement unique ne se renouvelle pas automatiquement ; les versions couvertes et le nombre d’appareils sont indiqués avant le paiement. Les codes suivent les conditions de leur annonce d’origine. Un changement de prestataire de paiement ne réduit pas les droits déjà acquis." },
        { title: "Achat et assistance", text: "Les codes sont actuellement vendus sur Xianyu. Le paiement en ligne est en préparation et n’accepte pas encore de paiements réels. Lors de son ouverture, le prestataire et les conditions applicables seront indiqués avant paiement. Pour les questions relatives au produit ou à la licence, utilisez les coordonnées de cette page." },
        { title: "Services tiers et droits des consommateurs", text: "La synthèse vocale en ligne dépend du service choisi. Certains formats exigent du texte extractible. Les garanties et droits légaux applicables restent en vigueur." },
      ],
    },
    "/privacy": {
      title: "Politique de confidentialité",
      intro: "GUO XINYU, développeur indépendant exerçant sous la marque Book2Audio GO, est responsable du traitement des données personnelles décrit ci-dessous pour le site, le service de compte et l’application Windows.",
      sections: [
        { title: "Livres, texte et audio", text: "Les livres sont analysés et l’audio exporté est enregistré sur votre appareil. Un modèle local synthétise la voix sur place. La synthèse en ligne transmet le texte nécessaire au service choisi. Les voix Microsoft en ligne reçoivent le texte sélectionné et les réglages vocaux via Edge TTS." },
        { title: "Comptes et licences", text: "Le nom d’utilisateur, l’adresse e-mail, les données de vérification, les activations et les achats ou échanges servent à gérer les connexions, les licences Pro et l’assistance. Resend achemine les e-mails de vérification et de réinitialisation du mot de passe." },
        { title: "Commentaires et statistiques", text: "Nous conservons vos messages, ainsi que l’adresse e-mail ou la note facultative. Des données réseau servent à prévenir les abus. Les statistiques du site peuvent inclure la région approximative, les visites et les téléchargements. L’analyse facultative de l’application est désactivée par défaut. Si activée, elle conserve pendant 90 jours un identifiant d’installation et des événements d’importation, de conversion et d’activation. Elle exclut le contenu des livres et les chemins de fichiers." },
        { title: "Paiements et prestataires", text: "Cloudflare fournit l’infrastructure du site et des comptes. Xianyu traite ses propres commandes. Après ouverture du paiement en ligne, le prestataire identifié traitera les données de paiement et de facturation selon la notice de confidentialité présentée au règlement. Nous recevons les références, le statut du paiement et les informations nécessaires à la délivrance de la licence, sans conserver les coordonnées complètes de carte bancaire." },
        { title: "Conservation et demandes", text: "Nous conservons les données le temps nécessaire au fonctionnement du service, à l’assistance, à la prévention des abus et au respect des obligations légales. Pour demander l’accès, la rectification ou la suppression de données, utilisez le contact sur cette page." },
      ],
    },
    "/refunds": {
      title: "Politique de remboursement",
      intro: "Demandez le remboursement de Book2Audio GO Pro auprès du canal utilisé pour votre achat.",
      sections: [
        { title: "Codes Xianyu", text: "Ouvrez la commande d’origine sur Xianyu et demandez un remboursement ou de l’assistance. Vous pouvez aussi contacter le vendeur depuis la commande. Indiquez la référence et le problème. Les conditions de la commande, les règles de la plateforme et le droit applicable déterminent votre éligibilité." },
        { title: "Achats en ligne", text: "Demandez le remboursement depuis le reçu d’origine ou contactez notre assistance avec la référence de commande. Les conditions affichées avant l’achat et les droits applicables des consommateurs déterminent votre éligibilité. Contactez-nous pour les doubles débits, la non-livraison ou les défauts du logiciel. Un changement de prestataire ne supprime pas nos responsabilités envers les commandes existantes." },
        { title: "Aide à l’activation", text: "En cas de problème avec un code ou l’activation de Pro, utilisez le bouton de commentaires du site. La licence liée à un achat remboursé peut être révoquée." },
      ],
    },
  },
  es: {
    "/terms": {
      title: "Términos del servicio",
      intro: "Book2Audio GO es desarrollado y operado por GUO XINYU, desarrollador independiente, bajo la marca Book2Audio GO. Estos términos se aplican al sitio web y la aplicación de Windows de Book2Audio GO.",
      sections: [
        { title: "Licencia de software", text: "Se concede una licencia limitada para usar el software. Convierte solo libros y documentos que tengas derecho a utilizar. Respeta los derechos del material original y del audio generado. No eludas la protección anticopia ni compartas el audio sin los permisos necesarios." },
        { title: "Versión gratuita y Pro", text: "La versión gratuita permite convertir capítulos manualmente. Las funciones Pro se indican antes de comprar. Una licencia de pago único no se renueva automáticamente; las versiones incluidas y el número de dispositivos se muestran antes del pago. Los códigos mantienen las condiciones del anuncio original. Un cambio de proveedor de pagos no reduce los derechos ya adquiridos." },
        { title: "Compras y asistencia", text: "Actualmente los códigos se venden en Xianyu. El pago en línea está en preparación y todavía no acepta pagos reales. Cuando se habilite, se mostrarán el proveedor y las condiciones aplicables antes del pago. Para consultas sobre el producto o la licencia, utiliza el contacto de esta página." },
        { title: "Servicios externos y derechos del consumidor", text: "La síntesis de voz en línea depende de la disponibilidad del servicio elegido. Algunos formatos requieren texto extraíble. Se mantienen las garantías y los derechos legales aplicables." },
      ],
    },
    "/privacy": {
      title: "Política de privacidad",
      intro: "GUO XINYU, desarrollador independiente que opera bajo la marca Book2Audio GO, es responsable del tratamiento de los datos personales descrito a continuación para el sitio, el servicio de cuentas y la aplicación de Windows.",
      sections: [
        { title: "Libros, texto y audio", text: "Los libros se analizan y el audio exportado se guarda en tu dispositivo. Con un modelo local, la voz se genera en el dispositivo. La síntesis en línea envía el texto necesario al servicio elegido. Las voces en línea de Microsoft reciben el texto seleccionado y los ajustes de voz a través de Edge TTS." },
        { title: "Cuentas y licencias", text: "Tratamos el nombre de usuario, el correo electrónico, los datos de verificación, las activaciones de dispositivos y los registros de compra o canje para gestionar el acceso, la licencia Pro y la asistencia. Resend envía los correos de verificación y de restablecimiento de contraseña." },
        { title: "Comentarios y estadísticas", text: "Guardamos tus mensajes y el correo y la valoración opcionales. Utilizamos datos de red para prevenir abusos. Las estadísticas del sitio pueden incluir la región aproximada, las visitas y las descargas. Los análisis opcionales de la aplicación están desactivados por defecto. Al activarlos, guardamos durante 90 días un identificador de instalación y eventos como importaciones, conversiones y activaciones. No incluyen el contenido de los libros ni rutas de archivos." },
        { title: "Pagos y proveedores", text: "Cloudflare proporciona la infraestructura del sitio y de las cuentas. Xianyu tramita sus propios pedidos. Cuando se habilite el pago en línea, el proveedor identificado tratará los datos de pago y facturación conforme al aviso de privacidad mostrado al pagar. Recibimos referencias, estados de pago y la información necesaria para entregar la licencia; no almacenamos los datos completos de tarjetas." },
        { title: "Conservación y solicitudes", text: "Conservamos los datos durante el tiempo necesario para prestar el servicio, atender solicitudes, evitar abusos y cumplir nuestras obligaciones. Puedes solicitar acceso, corrección o eliminación mediante el contacto de esta página." },
      ],
    },
    "/refunds": {
      title: "Política de reembolso",
      intro: "Solicita el reembolso de Book2Audio GO Pro en el canal donde lo compraste.",
      sections: [
        { title: "Códigos de Xianyu", text: "Abre el pedido original en Xianyu, solicita un reembolso o asistencia, o contacta al vendedor desde el pedido. Indica el número de pedido y el problema. Se aplican las condiciones del pedido, las normas de la plataforma y la legislación de consumo aplicable." },
        { title: "Compras en línea", text: "Solicita el reembolso desde el recibo original o contacta con nuestro soporte e indica la referencia del pedido. Se aplican las condiciones mostradas antes de comprar y los derechos del consumidor correspondientes. Contacta con nosotros por cargos duplicados, falta de entrega o defectos del software. Un cambio de proveedor no elimina las responsabilidades relativas a pedidos existentes." },
        { title: "Ayuda para activar la licencia", text: "Si tienes problemas para canjear un código o activar Pro, usa el botón de comentarios del sitio. La licencia asociada a un pedido reembolsado puede revocarse." },
      ],
    },
  },
};
