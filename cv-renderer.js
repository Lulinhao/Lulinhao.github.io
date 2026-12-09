/**
 * Single-Source-of-Truth LaTeX-style CV Renderer
 * Reads window.PROFILE_DATA directly so updating data.js updates both the webpage and the CV PDF.
 */
(() => {
  const LABELS = {
    zh: {
      education: "教育经历",
      work: "工作经历",
      research: "科研经历",
      publications: "研究成果",
      honors: "获奖情况",
      skills: "专业技能",
      paperBrief: "简述论文：",
      patentPrefix: "专利：",
      firstAuthor: "第一作者",
      coFirstAuthor: "共同一作"
    },
    en: {
      education: "Education",
      work: "Work Experience",
      research: "Research Experience",
      publications: "Publications & Patents",
      honors: "Honors & Awards",
      skills: "Technical Skills",
      paperBrief: "Summary: ",
      patentPrefix: "Patent: ",
      firstAuthor: "First Author",
      coFirstAuthor: "Co-First Author"
    }
  };

  const ICONS = {
    email: `<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    github: `<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/></svg>`,
    orcid: `<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10v6M9 7.5h.01M13 10h2a3 3 0 0 1 0 6h-2v-6Z"/></svg>`,
    home: `<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const pick = (val, lang) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[lang] ?? val.zh ?? val.en ?? "";
    }
    return val ?? "";
  };

  function getAuthorRoleLabel(pub, lang) {
    const authors = pub.authors || [];
    const isCoFirst = authors.some((a) => a.isSelf && a.mark && a.mark.includes("†"));
    const isFirst = authors.length > 0 && authors[0].isSelf && !authors[0].mark?.includes("†");
    if (isFirst) return LABELS[lang].firstAuthor;
    if (isCoFirst) return LABELS[lang].coFirstAuthor;
    return "";
  }

  function cleanInstitutionName(str, lang) {
    if (lang === "zh") {
      return String(str).replace(/（[^）]*）/g, "").trim();
    }
    return str;
  }

  function splitHonor(text, lang) {
    const sep = text.includes("——") ? "——" : text.includes("—") ? "—" : null;
    if (!sep) return { title: text, prize: "" };
    const idx = text.indexOf(sep);
    return {
      title: text.slice(0, idx).trim(),
      prize: text.slice(idx + sep.length).trim()
    };
  }

  function renderCVSheet(container, data, lang = "zh") {
    if (!container || !data) return;
    const L = LABELS[lang] || LABELS.zh;
    const p = data.profile || {};

    // Contacts row
    const contacts = [];
    const emails = Array.isArray(p.emails) && p.emails.length
      ? p.emails
      : p.email
        ? [{ address: p.email }]
        : [];
    emails.forEach((e) => {
      contacts.push(
        `<span class="cv-contact-item">${ICONS.email}<a href="mailto:${escapeHtml(e.address)}">${escapeHtml(e.address)}</a></span>`
      );
    });

    (p.links || []).forEach((link) => {
      const icon = ICONS[link.icon] || ICONS.home;
      let displayUrl = String(link.url || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
      if (link.icon === "orcid") {
        displayUrl = displayUrl.replace(/^orcid\.org\//, "ORCID: ");
      }
      contacts.push(
        `<span class="cv-contact-item">${icon}<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayUrl)}</a></span>`
      );
    });

    if (data.meta?.homepageUrl) {
      const cleanHome = data.meta.homepageUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
      contacts.push(
        `<span class="cv-contact-item">${ICONS.home}<a href="${escapeHtml(data.meta.homepageUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cleanHome)}</a></span>`
      );
    }

    // Education
    const eduHtml = (data.education || [])
      .map((edu) => {
        const period = lang === "en" && edu.periodEn ? edu.periodEn : edu.period;
        const inst = cleanInstitutionName(pick(edu.institution, lang), lang);
        const deg = pick(edu.degree, lang);
        const detail = pick(edu.details, lang);
        const isShortDetail = detail && detail.length <= 26;
        return `
          <div class="cv-edu-item">
            <div class="cv-row">
              <div class="cv-edu-left">
                <span class="cv-org">${escapeHtml(inst)}</span>
                <span class="cv-role">${escapeHtml(deg)}</span>
                ${isShortDetail ? `<span class="cv-inline-meta">(${escapeHtml(detail)})</span>` : ""}
              </div>
              <span class="cv-period">${escapeHtml(period)}</span>
            </div>
            ${detail && !isShortDetail ? `<div class="cv-subline">${escapeHtml(detail)}</div>` : ""}
          </div>`;
      })
      .join("");

    // Work Experience
    const workHtml = (data.workExperience || [])
      .map((exp) => {
        const period = lang === "en" && exp.periodEn ? exp.periodEn : exp.period;
        const org = cleanInstitutionName(pick(exp.organization, lang), lang);
        const role = pick(exp.role, lang);
        const bullets = (exp.highlights?.[lang] || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");
        return `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div>
                <span class="cv-entry-title">${escapeHtml(org)}</span>
                <span class="cv-entry-mid">${escapeHtml(role)}</span>
              </div>
              <span class="cv-period">${escapeHtml(period)}</span>
            </div>
            ${bullets ? `<ul class="cv-bullets">${bullets}</ul>` : ""}
          </div>`;
      })
      .join("");

    // Research Experience
    const researchHtml = (data.researchExperience || [])
      .map((exp) => {
        const period = lang === "en" && exp.periodEn ? exp.periodEn : exp.period;
        const title = pick(exp.role, lang);
        const org = pick(exp.organization, lang);
        const bullets = (exp.highlights?.[lang] || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");
        return `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div>
                <span class="cv-entry-title">${escapeHtml(title)}</span>
                ${org ? `<span class="cv-entry-mid">| ${escapeHtml(org)}</span>` : ""}
              </div>
              <span class="cv-period">${escapeHtml(period)}</span>
            </div>
            ${bullets ? `<ul class="cv-bullets">${bullets}</ul>` : ""}
          </div>`;
      })
      .join("");

    // Publications
    const pubsHtml = (data.publications || [])
      .map((pub) => {
        const roleLabel = getAuthorRoleLabel(pub, lang);
        const authorsHtml = (pub.authors || [])
          .map((a) => {
            const name = escapeHtml(a.name) + (a.mark ? `<sup>${escapeHtml(a.mark)}</sup>` : "");
            return a.isSelf ? `<span class="cv-self-author">${name}</span>` : name;
          })
          .join(", ");
        const summary = pick(pub.abstract, lang);
        const titleWrapped = lang === "zh" ? `《${pub.title}》` : pub.title;
        return `
          <div class="cv-pub">
            <div class="cv-pub-head">
              <span class="cv-pub-title">${escapeHtml(titleWrapped)}</span>
              ${roleLabel ? `<span class="cv-pub-role">${escapeHtml(roleLabel)}</span>` : ""}
            </div>
            <div class="cv-pub-venue-row">
              <span>${escapeHtml(pub.venue)}</span>
              <span class="cv-period">${escapeHtml(pub.year)}</span>
            </div>
            ${authorsHtml ? `<div class="cv-pub-authors">${authorsHtml}</div>` : ""}
            ${
              summary
                ? `<ul class="cv-bullets"><li><span class="cv-bullet-lead">${escapeHtml(L.paperBrief)}</span>${escapeHtml(summary)}</li></ul>`
                : ""
            }
          </div>`;
      })
      .join("");

    // Patents
    const patents = data.patents || [];
    const patentsHtml = patents.length
      ? `<div class="cv-patents">${patents
          .map((pat) => {
            const title = pick(pat.title, lang);
            const status = pick(pat.status, lang);
            return `
              <div class="cv-patent-row">
                <div>
                  <span class="cv-patent-title">${escapeHtml(L.patentPrefix)}${escapeHtml(title)}</span>
                  ${pat.number ? ` <span class="cv-patent-meta">(${escapeHtml(pat.number)})</span>` : ""}
                </div>
                <span class="cv-patent-status">${escapeHtml(status)}</span>
              </div>`;
          })
          .join("")}</div>`
      : "";

    // Honors
    const honorsHtml = (data.honors || [])
      .map((h) => {
        const raw = pick(h, lang);
        const { title, prize } = splitHonor(raw, lang);
        const leftText = title.startsWith(String(h.year).slice(0, 4)) ? title : `${h.year} ${title}`;
        return `
          <li>
            <div class="cv-honor-row">
              <span>${escapeHtml(leftText)}</span>
              ${prize ? `<span class="cv-honor-prize">${escapeHtml(prize)}</span>` : ""}
            </div>
          </li>`;
      })
      .join("");

    container.innerHTML = `
      <article class="cv-sheet cv-lang-${escapeHtml(lang)}">
        <header class="cv-header">
          <h1 class="cv-name">${escapeHtml(pick(p.name, lang))}</h1>
          <div class="cv-contacts">${contacts.join("")}</div>
        </header>

        ${
          eduHtml
            ? `<section class="cv-section">
                <h2 class="cv-section-title">${escapeHtml(L.education)}</h2>
                ${eduHtml}
              </section>`
            : ""
        }

        ${
          workHtml
            ? `<section class="cv-section">
                <h2 class="cv-section-title">${escapeHtml(L.work)}</h2>
                ${workHtml}
              </section>`
            : ""
        }

        ${
          researchHtml
            ? `<section class="cv-section">
                <h2 class="cv-section-title">${escapeHtml(L.research)}</h2>
                ${researchHtml}
              </section>`
            : ""
        }

        ${
          pubsHtml || patentsHtml
            ? `<section class="cv-section">
                <h2 class="cv-section-title">${escapeHtml(L.publications)}</h2>
                ${pubsHtml}
                ${patentsHtml}
              </section>`
            : ""
        }

        ${
          honorsHtml
            ? `<section class="cv-section">
                <h2 class="cv-section-title">${escapeHtml(L.honors)}</h2>
                <ul class="cv-honor-list">${honorsHtml}</ul>
              </section>`
            : ""
        }
      </article>
    `;
  }

  window.renderCVSheet = renderCVSheet;
})();
