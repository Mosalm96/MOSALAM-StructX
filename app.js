(() => {
  const I18N = {
    en: {
      nav_modules: "Modules", nav_checks: "15 ASCE 7 Checks", nav_pricing: "Licensing", nav_releases: "Releases", nav_download: "Download",
      hero_badge: "NEW RELEASE · MOSALAM StructX V1.00 · ETABS 18–22 READY",
      hero_title: "Engineer Faster. Verify Every ASCE 7 Check in Seconds.",
      hero_sub: "The all-in-one desktop companion for ETABS structural engineers — from DXF geometry generation and automated loading to 15 live ASCE 7 seismic & wind audits and RC design.",
      btn_download: "Download Installer", btn_trial: "Start 7-Day Free Trial",
      meta_os: "Windows 10/11 (x64)", meta_etabs: "CSI ETABS 18 / 19 / 20 / 21 / 22", meta_tests: "2,153 Verified Engineering Tests",
      mod_eyebrow: "COMPLETE WORKFLOW", mod_title: "6 Integrated Engineering Modules", mod_sub: "Every step of your ETABS project unified inside one ultra-fast, half-screen-ready studio.",
      chk_eyebrow: "AUTOMATED VERIFICATION", chk_title: "15 Live ASCE 7 & ETABS Analysis Checks", chk_sub: "Read-only COM telemetry directly from your analyzed ETABS model — zero manual spreadsheets, zero copy-paste errors.",
      lic_eyebrow: "SIMPLE & SECURE ACTIVATION", lic_title: "Instant Single-Device Licensing", lic_sub: "Activated securely via Email + License Key bound to your PC's Hardware Device ID, with 14-day offline grace for site work.",
      plan_trial: "7-Day Free Trial", per_7d: "/ 7 days", plan_pro: "StructX Annual Pro", plan_contact: "Contact Sales", plan_office: "Engineering Office", plan_custom: "Multi-Seat", most_popular: "MOST POPULAR",
      f_all6: "All 6 Workflow Modules unlocked", f_all15: "All 15 ASCE 7 Analysis Checks", f_instant: "Instant in-app activation with Email", f_1pc: "1 Physical PC (Hardware Device ID)",
      f_updates: "Automatic V1.x Cloud Updates included", f_offline: "14-Day Offline Grace Token", f_transfer: "Free Device Transfer via Support", f_seats: "5+ Individual Device-ID Licenses", f_priority: "Priority Engineering Support", f_custom: "Custom Code Profile Templates",
      btn_start_trial: "Download & Start Trial", btn_request_key: "Request License Key", btn_contact: "Contact Team",
      rel_eyebrow: "AUTO-SYNCED RELEASES", rel_title: "Latest Release Notes", btn_download_exe: "Download Setup.exe"
    },
    ar: {
      nav_modules: "الوحدات", nav_checks: "15 فحص ASCE 7", nav_pricing: "التراخيص", nav_releases: "الإصدارات", nav_download: "تحميل",
      hero_badge: "إصدار جديد · MOSALAM StructX V1.00 · متوافق مع ETABS 18–22",
      hero_title: "صمّم أسرع. تحقّق من كل فحوصات ASCE 7 في ثوانٍ.",
      hero_sub: "المنظومة الهندسية المتكاملة لمهندسي ETABS — من استيراد DXF وتجهيز الموديل والأحمال التلقائية حتى 15 فحصاً حياً للزلازل والرياح وتصميم الخرسانة.",
      btn_download: "تحميل المثبّت", btn_trial: "ابدأ تجربة مجانية 7 أيام",
      meta_os: "ويندوز 10/11 (64-bit)", meta_etabs: "CSI ETABS 18 / 19 / 20 / 21 / 22", meta_tests: "2,153 اختبار هندسي موثّق",
      mod_eyebrow: "سير عمل متكامل", mod_title: "6 وحدات هندسية متكاملة", mod_sub: "كل مراحل مشروعك على إيتابس داخل منصة واحدة فائقة السرعة ومصممة للعمل في نصف الشاشة بجانب ETABS.",
      chk_eyebrow: "فحص تلقائي موثّق", chk_title: "15 فحصاً حياً لكود ASCE 7 من إيتابس", chk_sub: "قراءة مباشرة وآمنة من موديل ETABS المحلول بدون شيتات إكسل يدوية أو أخطاء نقل.",
      lic_eyebrow: "تفعيل آمن وفوري", lic_title: "ترخيص ذكي لجهاز واحد (Email + Device ID)", lic_sub: "تفعيل فوري بالإيميل وكود الترخيص مرتبط ببصمة الجهاز مع فترة سماح أوفلاين 14 يوماً للعمل بدون إنترنت.",
      plan_trial: "تجربة مجانية 7 أيام", per_7d: "/ 7 أيام", plan_pro: "StructX Pro السنوية", plan_contact: "تواصل للشراء", plan_office: "المكاتب الاستشارية", plan_custom: "تراخيص متعددة", most_popular: "الأكثر طلباً",
      f_all6: "فتح جميع الوحدات الهندسية الـ 6", f_all15: "جميع فحوصات ASCE 7 الـ 15 وتقارير إكسل", f_instant: "تفعيل فوري داخل الأداة بالإيميل", f_1pc: "جهاز واحد (مرتبط بـ Device ID)",
      f_updates: "تحديثات سحابية تلقائية لإصدارات V1.x", f_offline: "عمل أوفلاين حتى 14 يوماً بدون إنترنت", f_transfer: "نقل الترخيص لجهاز جديد عبر الدعم", f_seats: "5+ تراخيص مستقلة للمهندسين", f_priority: "دعم فني هندسي أولوية قصوى", f_custom: "قوالب إعدادات كود مخصصة للمكتب",
      btn_start_trial: "حمّل وابدأ التجربة", btn_request_key: "اطلب كود التفعيل", btn_contact: "تواصل مع الفريق",
      rel_eyebrow: "تحديث تلقائي مباشر", rel_title: "آخر إصدار وسجل التحديثات", btn_download_exe: "تحميل Setup.exe"
    }
  };

  const MODULES = [
    { num: "01", en: ["DXF to ETABS", "Import CAD plans, map structural layers & generate ETABS geometry."], ar: ["DXF إلى ETABS", "استيراد ملفات DXF وربط الطبقات وتوليد عناصر الموديل تلقائياً."] },
    { num: "02", en: ["Model Preparation", "Story levels, cracked modifiers, diaphragms, meshing & cleanup."], ar: ["تجهيز الموديل", "ضبط الأدوار ومعاملات التشرخ والديافرامات والمش وتنظيف الموديل."] },
    { num: "03", en: ["Auto Loads", "Automated ASCE 7 seismic, wind & design load combinations."], ar: ["الأحمال التلقائية", "توليد أحمال الزلازل والرياح وتراكيب الكود ASCE 7 تلقائياً."] },
    { num: "04", en: ["Load Assignment", "Batch gravity, wall line loads & slab load assignment to ETABS."], ar: ["توزيع الأحمال", "توقيع أحمال البلاطات والحوائط والكمرات دفعة واحدة على إيتابس."] },
    { num: "05", en: ["Analysis Checks (15)", "Complete ASCE 7 seismic, drift, P-Delta, torsion & wind audit."], ar: ["فحوصات التحليل (15)", "فحص شامل للزلازل والدريفت والالتواء وP-Delta والرياح في ثوانٍ."] },
    { num: "06", en: ["RC Design", "Reinforced concrete column, wall & frame design workspace."], ar: ["التصميم الخرساني", "بيئة تصميم الأعمدة والحوائط والإطارات الخرسانية المسلحة."] }
  ];

  const CHECKS = [
    ["01", "Gravity Equilibrium", "BaseReact FZ Dead/SDL/Live & kN/m²"],
    ["02", "Modal Mass (≥90%)", "ASCE 7 §12.9.1.1 UX/UY/RZ participation"],
    ["03", "Period Cap (Cu·Ta)", "Live ETABS T_used vs ASCE 7 §12.8.2"],
    ["04", "Base Shear Scaling", "Automatic MRSA / ELF 100% scaling"],
    ["05", "Mass Irregularity", "ASCE 7 Table 12.3-2 Type 2 (150%)"],
    ["06", "Dual System (25%)", "Frame shear share across all seismic cases"],
    ["07", "Torsion & Ax", "ASCE 7 Table 12.3-1 Type 1a/1b & Ax"],
    ["08", "CM–CR Eccentricity", "Rigid diaphragm center of mass vs rigidity"],
    ["09", "Soft Story", "ASCE 7 Table 12.3-2 Type 1a/1b stiffness"],
    ["10", "Weak Story", "ASCE 7 Table 12.3-2 Type 5a/5b strength"],
    ["11", "Seismic Drift & Disp.", "ASCE 7 §12.8.6 Design Drift & mm profile"],
    ["12", "Seismic Separation", "ASCE 7 §12.12.3 δM & SRSS gap (mm)"],
    ["13", "P-Delta Stability (θ)", "ASCE 7 §12.8.7 θ vs 0.10 & θmax"],
    ["14", "Overturning & Uplift", "Global stability F.S. ≥ 1.50 & e ≤ L/6"],
    ["15", "Wind Drift & Sway", "ASCE 7 Appendix CC H/400 & H/500"]
  ];

  let lang = localStorage.getItem("structx_lang") || "en";
  let release = window.STRUCTX_CONFIG.FALLBACK_RELEASE;

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "ar" ? "English" : "العربية";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });

    const v = release.version || "1.00";
    const size = release.file_size_mb ? `${release.file_size_mb} MB` : "";
    document.getElementById("navVersion").textContent = `V${v}`;
    document.getElementById("navDownloadBtn").textContent = `${dict.nav_download} V${v}`;
    document.getElementById("downloadVersionTag").textContent = `V${v}${size ? " · " + size : ""}`;
    document.getElementById("primaryDownloadBtn").href = release.download_url;
    document.getElementById("relVersion").textContent = `V${v}`;
    document.getElementById("relTitle").textContent = release.release_title || `MOSALAM StructX V${v}`;
    document.getElementById("relDownloadBtn").href = release.download_url;
    document.getElementById("relNotes").textContent = (lang === "ar" ? release.changelog_ar : release.changelog_en) || release.changelog_en || "";

    document.getElementById("modulesGrid").innerHTML = MODULES.map(m => `
      <div class="mod-card">
        <div class="mod-top"><span class="mod-num">${m.num}</span></div>
        <h3>${m[lang][0]}</h3>
        <p>${m[lang][1]}</p>
      </div>
    `).join("");

    document.getElementById("checksGrid").innerHTML = CHECKS.map(c => `
      <div class="chk-item">
        <span class="chk-num">${c[0]}</span>
        <div><strong>${c[1]}</strong><span>${c[2]}</span></div>
      </div>
    `).join("");
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("structx_lang", lang);
    render();
  });

  async function fetchLatestRelease() {
    const base = window.STRUCTX_CONFIG.API_BASE_URL;
    if (!base || base.includes("YOUR_PROJECT_REF")) return;
    try {
      const res = await fetch(`${base}/latest`);
      const data = await res.json();
      if (data && data.ok && data.release) {
        release = data.release;
        render();
      }
    } catch { /* keep fallback */ }
  }

  render();
  fetchLatestRelease();
})();
