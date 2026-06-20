const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const yearNode = document.getElementById("year");
const langButtons = document.querySelectorAll(".lang-btn");

const translations = {
  fr: {
    pageTitle: "Lighthouse Media | Médias numériques et solutions logicielles",
    skip: "Aller au contenu",
    brandTag: "Médias numériques et logiciels",
    menuToggle: "Ouvrir le menu",
    navAbout: "À propos",
    navBrands: "Marques",
    navServices: "Services",
    navProcess: "Processus",
    navContact: "Contact",
    heroEyebrow: "Médias, technologie et croissance réunis",
    heroTitle: "Nous transformons l’édition numérique et le logiciel en une expérience de marque forte.",
    heroText: "Lighthouse Media accompagne les organisations avec des plateformes d’information, des projets web, des applications mobiles, du SEO et des solutions logicielles sur mesure pour gagner en visibilité, en rapidité et en impact.",
    heroButton: "Découvrir les services",
    highlight1: "Infrastructure de publication 24/7",
    highlight2: "Solutions web, iOS et Android",
    highlight3: "Approche orientée SEO et performance",
    metric1: "Marques éditoriales",
    metric2: "Flux d'information continu",
    metric3: "Médias + logiciel + croissance",
    aboutEyebrow: "À propos",
    aboutTitle: "Nous réunissons contenu, technologie et croissance digitale dans une même stratégie.",
    aboutText1: "Lighthouse Media est une structure média et technologique pilotée par une équipe spécialisée en publication numérique et développement produit. Nous proposons des solutions de bout en bout, de l’opération éditoriale au design produit, de l’infrastructure à l’expérience utilisateur.",
    aboutText2: "Nous n’appliquons pas des modèles figés, mais des systèmes adaptés à vos objectifs. Ainsi, les médias, le contenu, les applications et le marketing forment un écosystème digital cohérent et durable.",
    brandsEyebrow: "Marques éditoriales",
    brandsTitle: "Des plateformes média publiant dans plusieurs langues",
    brand1Lang: "Turc",
    brand1Text: "Une plateforme d’information turcophone proposant une couverture continue et structurée de l’actualité.",
    brand2Lang: "Anglais",
    brand2Text: "Un média d’information et d’analyse en anglais destiné à un lectorat international.",
    brand3Lang: "Néerlandais",
    brand3Text: "Un canal éditorial multilingue soutenant la diffusion de contenu en néerlandais.",
    visitSite: "Visiter le site",
    servicesEyebrow: "Services",
    servicesTitle: "Des solutions digitales pour renforcer votre présence",
    servicesLead: "Du site vitrine à l’infrastructure éditoriale, nous relions stratégie, design et développement.",
    service1Title: "Publication numérique",
    service1Text: "Nous concevons des structures adaptées aux portails d’information, aux flux éditoriaux et aux opérations de publication.",
    service2Title: "Design et développement web",
    service2Text: "Nous développons des sites modernes, rapides, responsives et optimisés pour le SEO.",
    service3Title: "Applications mobiles",
    service3Text: "Nous transformons vos services en expériences iOS et Android centrées sur l’utilisateur.",
    service4Title: "Solutions logicielles sur mesure",
    service4Text: "Lorsque les outils standards ne suffisent pas, nous créons des logiciels et des panneaux d’administration adaptés à votre flux de travail.",
    service5Title: "SEO et marketing digital",
    service5Text: "Nous proposons des stratégies de visibilité, d’optimisation de contenu et de croissance basées sur la performance.",
    service6Title: "Maintenance et continuité",
    service6Text: "Nous assurons la stabilité, la sécurité et l’évolution continue de vos sites, applications et plateformes média.",
    processEyebrow: "Processus",
    processTitle: "Nous avançons avec une méthode claire à chaque étape",
    step1Title: "Analyse des besoins",
    step1Text: "Nous analysons vos objectifs, votre audience cible et vos besoins opérationnels.",
    step2Title: "Structure et design",
    step2Text: "Nous organisons l’architecture de l’information, le langage visuel et le flux de contenu selon votre marque.",
    step3Title: "Développement et test",
    step3Text: "Nous développons le projet selon des critères de performance, d’accessibilité et de compatibilité multi-appareils.",
    step4Title: "Mise en ligne et évolution",
    step4Text: "Après le lancement, nous accompagnons la maintenance, le contenu et la croissance digitale.",
    footerText: "Publication numérique, développement logiciel et technologies média orientées croissance.",
    contactTitle: "Contact",
    contactAddress: "Adresse : Leuvensesteenweg 163, 1930 Zaventem, Bruxelles",
    contactBrands: "Marques : <a href=\"https://tr724.com/\" target=\"_blank\" rel=\"noreferrer\">TR724</a>, <a href=\"https://turkishminute.com/\" target=\"_blank\" rel=\"noreferrer\">Turkish Minute</a>",
    quickLinksTitle: "Accès rapide",
    copyrightPrefix: "©",
    copyrightText: "Tous droits réservés."
  },
  en: {
    pageTitle: "Lighthouse Media | Digital Media and Software Solutions",
    skip: "Skip to content",
    brandTag: "Digital Media and Software",
    menuToggle: "Open menu",
    navAbout: "About",
    navBrands: "Brands",
    navServices: "Services",
    navProcess: "Process",
    navContact: "Contact",
    heroEyebrow: "Media, technology and growth together",
    heroTitle: "We turn digital publishing and software into a strong brand experience.",
    heroText: "Lighthouse Media helps organizations become more visible, faster and more effective through news platforms, web projects, mobile applications, SEO and custom software solutions.",
    heroButton: "Explore Services",
    highlight1: "24/7 publishing infrastructure",
    highlight2: "Web, iOS and Android solutions",
    highlight3: "SEO and performance driven approach",
    metric1: "Publishing brands",
    metric2: "Continuous news flow",
    metric3: "Media + software + growth",
    aboutEyebrow: "About",
    aboutTitle: "We bring content, technology and digital growth together in one strategy.",
    aboutText1: "Lighthouse Media is a media and technology organization run by a team specialized in digital publishing and product development. We provide end-to-end solutions from editorial operations to product design, from infrastructure to user experience.",
    aboutText2: "We do not rely on rigid packages, but on flexible systems built around your goals. This allows media, content, applications and marketing to become one coherent digital ecosystem.",
    brandsEyebrow: "Publishing Brands",
    brandsTitle: "Media brands delivering content in multiple languages",
    brand1Lang: "Turkish",
    brand1Text: "A Turkish-language news platform delivering current developments through a broad editorial structure.",
    brand2Lang: "English",
    brand2Text: "An English-language news and analysis platform aimed at an international audience.",
    brand3Lang: "Dutch",
    brand3Text: "A multilingual editorial channel supporting Dutch-language content distribution.",
    visitSite: "Visit site",
    servicesEyebrow: "Services",
    servicesTitle: "Digital solutions that strengthen your presence",
    servicesLead: "From corporate websites to publishing infrastructure, we connect strategy, design and development.",
    service1Title: "Digital Publishing",
    service1Text: "We build structures tailored to news portals, editorial flows and publishing operations.",
    service2Title: "Web Design and Development",
    service2Text: "We create modern, fast, responsive and SEO-friendly websites aligned with your brand identity.",
    service3Title: "Mobile Applications",
    service3Text: "We turn services into user-centered iOS and Android experiences.",
    service4Title: "Custom Software Solutions",
    service4Text: "When standard systems are not enough, we build software and admin panels tailored to your workflow.",
    service5Title: "SEO and Digital Marketing",
    service5Text: "We offer visibility, content optimization and growth strategies focused on measurable performance.",
    service6Title: "Maintenance and Continuity",
    service6Text: "We keep websites, apps and media platforms stable, secure and continuously improving.",
    processEyebrow: "Process",
    processTitle: "We move forward with a clear structure at every step",
    step1Title: "Needs Analysis",
    step1Text: "We analyze your goals, target audience and operational requirements.",
    step2Title: "Structure and Design",
    step2Text: "We shape the information architecture, visual language and content flow around your brand.",
    step3Title: "Development and Testing",
    step3Text: "We develop the project with performance, accessibility and device compatibility in mind.",
    step4Title: "Launch and Growth",
    step4Text: "After launch, we support maintenance, content and digital growth processes.",
    footerText: "Digital publishing, software development and growth-focused media technologies.",
    contactTitle: "Contact",
    contactAddress: "Address: Leuvensesteenweg 163, 1930 Zaventem, Brussels",
    contactBrands: "Brands: <a href=\"https://tr724.com/\" target=\"_blank\" rel=\"noreferrer\">TR724</a>, <a href=\"https://turkishminute.com/\" target=\"_blank\" rel=\"noreferrer\">Turkish Minute</a>",
    quickLinksTitle: "Quick Links",
    copyrightPrefix: "©",
    copyrightText: "All rights reserved."
  },
  tr: {
    pageTitle: "Lighthouse Media | Dijital Medya ve Yazılım Çözümleri",
    skip: "İçeriğe geç",
    brandTag: "Dijital Medya ve Yazılım",
    menuToggle: "Menüyü aç",
    navAbout: "Hakkımızda",
    navBrands: "Markalar",
    navServices: "Hizmetler",
    navProcess: "Süreç",
    navContact: "İletişim",
    heroEyebrow: "Medya, teknoloji ve büyüme bir arada",
    heroTitle: "Dijital yayıncılığı ve yazılımı güçlü bir marka deneyimine dönüştürüyoruz.",
    heroText: "Lighthouse Media; haber platformları, web projeleri, mobil uygulamalar, SEO ve özel yazılım çözümleri ile kurumların dijital dünyada daha görünür, daha hızlı ve daha etkili olmasını sağlar.",
    heroButton: "Hizmetleri İncele",
    highlight1: "24/7 dijital yayıncılık altyapısı",
    highlight2: "Web, iOS ve Android çözümleri",
    highlight3: "SEO ve performans odaklı yaklaşım",
    metric1: "Yayın markası",
    metric2: "Kesintisiz haber akışı",
    metric3: "Medya + yazılım + büyüme",
    aboutEyebrow: "Hakkımızda",
    aboutTitle: "İçeriği, teknolojiyi ve dijital büyümeyi aynı stratejide buluşturuyoruz.",
    aboutText1: "Lighthouse Media, dijital yayıncılık ve ürün geliştirme alanlarında uzmanlaşmış bir ekip tarafından yönetilen kurumsal bir medya ve teknoloji yapısıdır. Yayın operasyonlarından ürün tasarımına, altyapıdan kullanıcı deneyimine kadar uçtan uca çözümler sunar.",
    aboutText2: "Hazır kalıplar yerine hedefe uygun esnek sistemler kurarız. Böylece medya, içerik, uygulama ve pazarlama tarafları tek bir dijital ekosistemde birleşir.",
    brandsEyebrow: "Yayın Markaları",
    brandsTitle: "Birden fazla dilde içerik sunan medya markaları",
    brand1Lang: "Türkçe",
    brand1Text: "Güncel gelişmeleri geniş bir editoryal yapı ile sunan Türkçe haber platformu.",
    brand2Lang: "İngilizce",
    brand2Text: "Uluslararası okuyucuya yönelik İngilizce haber ve analiz platformu.",
    brand3Lang: "Hollandaca",
    brand3Text: "Hollandaca içerik dağıtımını destekleyen çok dilli yayın kanalı.",
    visitSite: "Siteyi ziyaret et",
    servicesEyebrow: "Hizmetler",
    servicesTitle: "Varlığınızı güçlendiren dijital çözümler",
    servicesLead: "Kurumsal sitelerden yayın altyapılarına kadar strateji, tasarım ve geliştirmeyi birlikte ele alıyoruz.",
    service1Title: "Dijital Yayıncılık",
    service1Text: "Haber portalları, editoryal akışlar ve yayın operasyonlarına uygun yapılar kuruyoruz.",
    service2Title: "Web Tasarım ve Geliştirme",
    service2Text: "Modern, hızlı, responsive ve SEO dostu web siteleri geliştiriyoruz.",
    service3Title: "Mobil Uygulamalar",
    service3Text: "Hizmetleri kullanıcı odaklı iOS ve Android deneyimlerine dönüştürüyoruz.",
    service4Title: "Özel Yazılım Çözümleri",
    service4Text: "Standart sistemlerin yetmediği yerde iş akışınıza özel yazılım ve yönetim panelleri geliştiriyoruz.",
    service5Title: "SEO ve Dijital Pazarlama",
    service5Text: "Ölçülebilir performansa odaklanan görünürlük, içerik optimizasyonu ve büyüme stratejileri sunuyoruz.",
    service6Title: "Bakım ve Süreklilik",
    service6Text: "Sitelerinizin, uygulamalarınızın ve medya platformlarınızın güvenli ve sürdürülebilir kalmasını sağlıyoruz.",
    processEyebrow: "Süreç",
    processTitle: "Her aşamada net bir çalışma yapısıyla ilerliyoruz",
    step1Title: "İhtiyaç Analizi",
    step1Text: "Hedeflerinizi, hedef kitlenizi ve operasyonel ihtiyaçlarınızı analiz ediyoruz.",
    step2Title: "Yapı ve Tasarım",
    step2Text: "Bilgi mimarisi, görsel dil ve içerik akışını markanıza göre şekillendiriyoruz.",
    step3Title: "Geliştirme ve Test",
    step3Text: "Projeyi performans, erişilebilirlik ve cihaz uyumluluğu odağıyla geliştiriyoruz.",
    step4Title: "Yayın ve Büyüme",
    step4Text: "Yayına alma sonrasında bakım, içerik ve dijital büyüme süreçlerinde destek veriyoruz.",
    footerText: "Dijital yayıncılık, yazılım geliştirme ve büyüme odaklı medya teknolojileri.",
    contactTitle: "İletişim",
    contactAddress: "Adres: Leuvensesteenweg 163, 1930 Zaventem, Brussels",
    contactBrands: "Markalar: <a href=\"https://tr724.com/\" target=\"_blank\" rel=\"noreferrer\">TR724</a>, <a href=\"https://turkishminute.com/\" target=\"_blank\" rel=\"noreferrer\">Turkish Minute</a>",
    quickLinksTitle: "Hızlı Erişim",
    copyrightPrefix: "©",
    copyrightText: "Tüm hakları saklıdır."
  }
};

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const applyLanguage = (lang) => {
  const selected = translations[lang] || translations.fr;
  document.documentElement.lang = lang;
  document.title = selected.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = selected[key];

    if (!value) return;

    if (value.includes("<a ")) {
      node.innerHTML = value;
    } else {
      node.textContent = value;
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });

  localStorage.setItem("lhm-lang", lang);
};

const initialLanguage = localStorage.getItem("lhm-lang") || "fr";
applyLanguage(initialLanguage);

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
