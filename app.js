(() => {
  const data = window.PROFILE_DATA;
  if (!data) return;

  const I18N = {
    zh: {
      navAbout: "简介",
      navEducation: "教育经历",
      navPublications: "学术成果",
      navResearch: "科研经历",
      navWork: "工作经历",
      navHonors: "荣誉奖项",
      navMore: "专业技能",
      btnExportCv: "导出简历 PDF",
      btnPreviewCv: "简历预览",
      exportingPdf: "正在下载最新简历 PDF...",
      secNews: "最新动态",
      secEducation: "教育经历",
      secPublications: "发表论文与专利",
      secResearch: "科研经历",
      secWork: "工作经历",
      secHonors: "荣誉与奖项",
      secMore: "专业技能",
      secMoreBoth: "学术服务与专业技能",
      subService: "学术服务",
      subSkills: "专业技能",
      subPatents: "发明专利",
      pubLegend: "注：† 表示共同第一作者，* 表示通讯作者。",
      interestsLabel: "研究方向：",
      filterAll: "全部",
      filterFirst: "第一作者",
      filterCoFirst: "共同一作",
      copyBib: "复制 BibTeX",
      copiedBib: "BibTeX 已复制到剪贴板",
      noCvPdf: "尚未上传独立简历 PDF，已为你打开打印/另存为 PDF 视图。",
      bannerText: "基本资料与教育经历已更新。",
      lastUpdated: "最后更新：",
      emptyPubs: "发表论文与学术成果整理中，即将更新。",
      emptyPubsFilter: "该分类下暂无记录。",
      emptyResearch: "科研经历整理中，即将更新。",
      emptyWork: "工作经历整理中，即将更新。",
      emptyHonors: "荣誉与获奖成果整理中，即将更新。",
      inventorsLabel: "发明人："
    },
    en: {
      navAbout: "About",
      navEducation: "Education",
      navPublications: "Publications",
      navResearch: "Research",
      navWork: "Work",
      navHonors: "Honors",
      navMore: "Skills",
      btnExportCv: "Export CV (PDF)",
      btnPreviewCv: "Preview CV",
      exportingPdf: "Downloading latest CV PDF...",
      secNews: "News",
      secEducation: "Education",
      secPublications: "Publications & Patents",
      secResearch: "Research Experience",
      secWork: "Work Experience",
      secHonors: "Honors & Awards",
      secMore: "Skills",
      secMoreBoth: "Academic Service & Skills",
      subService: "Academic Service",
      subSkills: "Skills",
      subPatents: "Patents",
      pubLegend: "Note: † denotes equal contribution; * denotes corresponding author.",
      interestsLabel: "Research Interests:",
      filterAll: "All",
      filterFirst: "First Author",
      filterCoFirst: "Co-First Author",
      copyBib: "Copy BibTeX",
      copiedBib: "BibTeX copied to clipboard",
      noCvPdf: "No PDF file linked yet — opening print / save-as-PDF view instead.",
      bannerText: "Profile and education are live.",
      lastUpdated: "Last updated: ",
      emptyPubs: "Publications and academic achievements coming soon.",
      emptyPubsFilter: "No publications in this category.",
      emptyResearch: "Research experience coming soon.",
      emptyWork: "Work experience coming soon.",
      emptyHonors: "Honors and awards coming soon.",
      inventorsLabel: "Inventors: "
    }
  };

  const ICONS = {
    email: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    scholar: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 1 9l11 6 9-4.91V17"/><path d="M5 13.18V17c0 2 3.13 3.5 7 3.5s7-1.5 7-3.5v-3.82"/></svg>`,
    github: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/></svg>`,
    orcid: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10v6M9 7.5h.01M13 10h2a3 3 0 0 1 0 6h-2v-6Z"/></svg>`,
    linkedin: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3"/></svg>`,
    link: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
  };

  let currentLang = localStorage.getItem("homepage_lang") || data.meta.defaultLang || "zh";
  let currentFilter = "all";
  let currentTheme = localStorage.getItem("homepage_theme") ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  const pickLang = (val) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[currentLang] ?? val.zh ?? val.en ?? "";
    }
    return val ?? "";
  };

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("homepage_theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀" : "☾";
  }

  function renderStaticI18n() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = data.meta.siteTitle[currentLang] || data.profile.name[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = currentLang === "zh" ? "EN" : "中文";

    const banner = document.getElementById("placeholder-banner");
    const bannerText = document.getElementById("placeholder-banner-text");
    if (banner) {
      banner.classList.toggle("hidden", data.meta.showDraftBanner === false);
    }
    if (bannerText) bannerText.textContent = t("bannerText");
  }

  function renderProfile() {
    const p = data.profile;
    document.getElementById("nav-brand").textContent = p.name[currentLang];
    document.getElementById("profile-name").textContent = p.name[currentLang];
    document.getElementById("profile-role").textContent = p.role[currentLang];
    document.getElementById("profile-affiliation").textContent = p.affiliation[currentLang];
    document.getElementById("profile-location").textContent = p.location[currentLang];

    const avatarEl = document.getElementById("profile-avatar");
    avatarEl.src = p.avatar;
    avatarEl.alt = p.name[currentLang];

    const previewBtn = document.getElementById("preview-cv-btn");
    if (previewBtn) {
      previewBtn.href = `./cv.html?lang=${encodeURIComponent(currentLang)}`;
    }

    const linksEl = document.getElementById("profile-links");
    const items = [];

    const emailEntries = Array.isArray(p.emails) && p.emails.length
      ? p.emails
      : p.email
        ? [{ address: p.email }]
        : [];

    emailEntries.forEach((entry) => {
      const labelText = entry.label?.[currentLang] ? ` (${entry.label[currentLang]})` : "";
      items.push(`
        <li>
          ${ICONS.email}
          <a href="mailto:${escapeHtml(entry.address)}" title="${escapeHtml(entry.address + labelText)}">${escapeHtml(entry.address)}</a>
        </li>
      `);
    });

    (p.links || []).forEach((link) => {
      const icon = ICONS[link.icon] || ICONS.link;
      items.push(`
        <li>
          ${icon}
          <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>
        </li>
      `);
    });
    linksEl.innerHTML = items.join("");

    const bioEl = document.getElementById("bio-text");
    bioEl.innerHTML = (p.bio[currentLang] || []).map((para) => `<p>${escapeHtml(para)}</p>`).join("");

    const interestsEl = document.getElementById("interests-wrap");
    const tags = (p.researchInterests[currentLang] || [])
      .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
      .join("");
    interestsEl.innerHTML = `<span class="interests-label">${escapeHtml(t("interestsLabel"))}</span>${tags}`;
  }

  function renderNews() {
    const section = document.getElementById("news");
    const items = data.news || [];
    if (!items.length) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");
    const list = document.getElementById("news-list");
    list.innerHTML = items
      .map(
        (item) => `
      <li class="news-item">
        <span class="news-date">${escapeHtml(item.date)}</span>
        <span>${escapeHtml(item[currentLang])}</span>
      </li>`
      )
      .join("");
  }

  function renderEducation() {
    const container = document.getElementById("education-list");
    container.innerHTML = (data.education || [])
      .map((edu) => {
        const period = currentLang === "en" && edu.periodEn ? edu.periodEn : edu.period;
        return `
        <article class="timeline-item">
          <div class="timeline-head">
            <h3 class="timeline-title">${escapeHtml(edu.degree[currentLang])}</h3>
            <span class="timeline-period">${escapeHtml(period)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(edu.institution[currentLang])}</div>
          ${edu.details?.[currentLang] ? `<p class="timeline-desc">${escapeHtml(edu.details[currentLang])}</p>` : ""}
        </article>`;
      })
      .join("");
  }

  function renderTimelineList(containerId, items, emptyKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!items || !items.length) {
      container.classList.remove("timeline");
      container.innerHTML = `<p class="empty-state">${escapeHtml(t(emptyKey))}</p>`;
      return;
    }
    container.classList.add("timeline");
    container.innerHTML = items
      .map((exp) => {
        const period = currentLang === "en" && exp.periodEn ? exp.periodEn : exp.period;
        const bullets = (exp.highlights?.[currentLang] || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("");
        return `
        <article class="timeline-item">
          <div class="timeline-head">
            <h3 class="timeline-title">${escapeHtml(exp.role[currentLang])}</h3>
            <span class="timeline-period">${escapeHtml(period)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(exp.organization[currentLang])}</div>
          ${bullets ? `<ul class="timeline-bullets">${bullets}</ul>` : ""}
        </article>`;
      })
      .join("");
  }

  function isFirstAuthor(pub) {
    const authors = pub.authors || [];
    if (!authors.length) return false;
    return Boolean(authors[0].isSelf && !authors[0].mark?.includes("†"));
  }

  function isCoFirstAuthor(pub) {
    return (pub.authors || []).some((a) => a.isSelf && a.mark && a.mark.includes("†"));
  }

  function renderPubFilters(allPubs) {
    const el = document.getElementById("pub-filters");
    if (!allPubs.length) {
      el.innerHTML = "";
      return;
    }
    const filters = [
      { id: "all", label: t("filterAll") },
      { id: "first", label: t("filterFirst") },
      { id: "cofirst", label: t("filterCoFirst") }
    ];
    el.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-btn ${currentFilter === f.id ? "active" : ""}" data-filter="${f.id}">${escapeHtml(f.label)}</button>`
      )
      .join("");
  }

  function renderPatents() {
    const block = document.getElementById("patents-block");
    const listEl = document.getElementById("patent-list");
    const patents = data.patents || [];
    if (!patents.length) {
      block.classList.add("hidden");
      return;
    }
    block.classList.remove("hidden");
    listEl.innerHTML = patents
      .map((pat) => {
        const statusClass = pat.status?.type === "granted" ? "granted" : "review";
        return `
        <article class="patent-card">
          <div class="patent-top">
            <h4 class="patent-title">${escapeHtml(pickLang(pat.title))}</h4>
            ${pat.status ? `<span class="status-pill ${statusClass}">${escapeHtml(pickLang(pat.status))}</span>` : ""}
          </div>
          <p class="patent-meta">${escapeHtml(t("inventorsLabel"))}${escapeHtml(pickLang(pat.inventors))}</p>
          <p class="patent-num">${escapeHtml(pat.number)}${pat.date ? ` · ${escapeHtml(pickLang(pat.date))}` : ""}</p>
        </article>`;
      })
      .join("");
  }

  function renderPublications() {
    const allPubs = data.publications || [];
    renderPubFilters(allPubs);

    const legendEl = document.getElementById("pub-legend");
    if (legendEl) {
      legendEl.textContent = allPubs.length ? t("pubLegend") : "";
      legendEl.classList.toggle("hidden", !allPubs.length);
    }

    const listEl = document.getElementById("pub-list");
    if (!allPubs.length) {
      listEl.innerHTML = `<p class="empty-state">${escapeHtml(t("emptyPubs"))}</p>`;
      renderPatents();
      return;
    }

    const filtered = allPubs.filter((pub) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "first") return isFirstAuthor(pub);
      if (currentFilter === "cofirst") return isCoFirstAuthor(pub);
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<p class="empty-state">${escapeHtml(t("emptyPubsFilter"))}</p>`;
      renderPatents();
      return;
    }

    listEl.innerHTML = filtered
      .map((pub) => {
        const authorsHtml = (pub.authors || [])
          .map((a) => {
            const name = escapeHtml(a.name) + (a.mark ? `<sup>${escapeHtml(a.mark)}</sup>` : "");
            return a.isSelf ? `<span class="author-self">${name}</span>` : name;
          })
          .join(", ");

        const linkBtns = [];
        if (pub.links?.pdf) {
          linkBtns.push(`<a class="pub-link-btn" href="${escapeHtml(pub.links.pdf)}" target="_blank" rel="noopener noreferrer">PDF</a>`);
        }
        if (pub.links?.doi) {
          linkBtns.push(`<a class="pub-link-btn" href="${escapeHtml(pub.links.doi)}" target="_blank" rel="noopener noreferrer">DOI</a>`);
        }
        if (pub.links?.code) {
          linkBtns.push(`<a class="pub-link-btn" href="${escapeHtml(pub.links.code)}" target="_blank" rel="noopener noreferrer">Code</a>`);
        }
        if (pub.links?.project) {
          linkBtns.push(`<a class="pub-link-btn" href="${escapeHtml(pub.links.project)}" target="_blank" rel="noopener noreferrer">Project</a>`);
        }
        if (pub.bibtex) {
          linkBtns.push(`<button type="button" class="pub-link-btn bib-toggle-btn" data-pub-id="${escapeHtml(pub.id)}">BibTeX</button>`);
        }

        const badgeText = pickLang(pub.badge);
        const abstractText = pickLang(pub.abstract);
        return `
        <article class="pub-card">
          <div class="pub-top">
            <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
            ${badgeText ? `<span class="pub-badge">${escapeHtml(badgeText)}</span>` : ""}
          </div>
          <p class="pub-authors">${authorsHtml}</p>
          <p class="pub-venue">${escapeHtml(pub.venue)}</p>
          ${abstractText ? `<p class="pub-abstract">${escapeHtml(abstractText)}</p>` : ""}
          <div class="pub-links">${linkBtns.join("")}</div>
          ${
            pub.bibtex
              ? `<div class="bibtex-box hidden" id="bib-${escapeHtml(pub.id)}">
                  <button type="button" class="copy-bib-btn" data-copy-id="${escapeHtml(pub.id)}">${escapeHtml(t("copyBib"))}</button>
                  <pre>${escapeHtml(pub.bibtex)}</pre>
                </div>`
              : ""
          }
        </article>`;
      })
      .join("");

    renderPatents();
  }

  function renderHonorsAndMore() {
    const honorsEl = document.getElementById("honors-list");
    const honors = data.honors || [];
    if (!honors.length) {
      honorsEl.innerHTML = `<li class="empty-state">${escapeHtml(t("emptyHonors"))}</li>`;
    } else {
      honorsEl.innerHTML = honors
        .map(
          (h) => `
        <li class="honor-item">
          <span class="honor-year">${escapeHtml(h.year)}</span>
          <span>${escapeHtml(h[currentLang])}</span>
        </li>`
        )
        .join("");
    }

    const serviceItems = data.serviceAndSkills?.service?.[currentLang] || [];
    const skillItems = data.serviceAndSkills?.skills?.[currentLang] || [];
    const moreSection = document.getElementById("more");
    const moreNavLink = document.querySelector('.nav-links a[href="#more"]')?.parentElement;
    const serviceCol = document.getElementById("service-col");
    const skillsCol = document.getElementById("skills-col");
    const moreGrid = document.getElementById("more-grid");
    const moreTitle = document.getElementById("more-section-title");

    if (!serviceItems.length && !skillItems.length) {
      moreSection.classList.add("hidden");
      if (moreNavLink) moreNavLink.classList.add("hidden");
    } else {
      moreSection.classList.remove("hidden");
      if (moreNavLink) moreNavLink.classList.remove("hidden");

      const hasBoth = serviceItems.length > 0 && skillItems.length > 0;
      serviceCol.classList.toggle("hidden", !serviceItems.length);
      skillsCol.classList.toggle("hidden", !skillItems.length);
      moreGrid.classList.toggle("single-col", !hasBoth);

      if (moreTitle) {
        moreTitle.textContent = hasBoth ? t("secMoreBoth") : (serviceItems.length ? t("subService") : t("secMore"));
      }

      // Hide inner sub-heading if only one column is active to avoid redundant titles
      const skillsHeading = skillsCol.querySelector(".sub-heading");
      const serviceHeading = serviceCol.querySelector(".sub-heading");
      if (skillsHeading) skillsHeading.classList.toggle("hidden", !hasBoth);
      if (serviceHeading) serviceHeading.classList.toggle("hidden", !hasBoth);

      document.getElementById("service-list").innerHTML = serviceItems
        .map((s) => `<li>${escapeHtml(s)}</li>`)
        .join("");
      document.getElementById("skills-list").innerHTML = skillItems
        .map((s) => `<li>${escapeHtml(s)}</li>`)
        .join("");
    }

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${data.profile.name[currentLang]}`;
    document.getElementById("footer-updated").textContent = `${t("lastUpdated")}${data.meta.lastUpdated}`;
  }

  function renderAll() {
    renderStaticI18n();
    renderProfile();
    renderNews();
    renderEducation();
    renderPublications();
    renderTimelineList("research-list", data.researchExperience, "emptyResearch");
    renderTimelineList("work-list", data.workExperience, "emptyWork");
    renderHonorsAndMore();
    if (typeof window.renderCVSheet === "function") {
      window.renderCVSheet(document.getElementById("cv-print-sheet"), data, currentLang);
    }
  }

  // Event bindings
  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    localStorage.setItem("homepage_lang", currentLang);
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  const navLinksEl = document.getElementById("nav-links");
  document.getElementById("menu-toggle").addEventListener("click", () => {
    navLinksEl.classList.toggle("open");
  });

  navLinksEl.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinksEl.classList.remove("open");
    }
  });

  document.getElementById("close-banner").addEventListener("click", () => {
    document.getElementById("placeholder-banner").classList.add("hidden");
  });

  const exportCvBtn = document.getElementById("export-cv-btn");
  if (exportCvBtn) {
    exportCvBtn.addEventListener("click", async () => {
      const pdfUrl = data.profile.cvUrl || data.meta?.cvAutoPdf?.[currentLang];
      if (pdfUrl && window.location.protocol !== "file:") {
        try {
          const res = await fetch(pdfUrl, { method: "HEAD", cache: "no-cache" });
          if (res.ok) {
            showToast(t("exportingPdf"));
            const link = document.createElement("a");
            link.href = `${pdfUrl}?t=${Date.now()}`;
            link.download = currentLang === "en" ? "CV_Linhao_Lu_EN.pdf" : "CV_Linhao_Lu_ZH.pdf";
            document.body.appendChild(link);
            link.click();
            link.remove();
            return;
          }
        } catch {
          // Fallback to real-time browser print of the identical LaTeX-style #cv-print-sheet
        }
      }
      window.print();
    });
  }

  document.getElementById("pub-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.getAttribute("data-filter");
    renderPublications();
  });

  document.getElementById("pub-list").addEventListener("click", async (e) => {
    const toggleBtn = e.target.closest(".bib-toggle-btn");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-pub-id");
      const box = document.getElementById(`bib-${id}`);
      if (box) box.classList.toggle("hidden");
      return;
    }

    const copyBtn = e.target.closest(".copy-bib-btn");
    if (copyBtn) {
      const id = copyBtn.getAttribute("data-copy-id");
      const pub = (data.publications || []).find((p) => p.id === id);
      if (pub?.bibtex) {
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          showToast(t("copiedBib"));
        } catch {
          showToast("Clipboard unavailable");
        }
      }
    }
  });

  // Scrollspy for top navigation
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));

  // Initialize
  applyTheme(currentTheme);
  renderAll();
})();
