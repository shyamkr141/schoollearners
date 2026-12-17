const SITE_URL = 'https://schoollearners.in';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatNoteInline(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: `${SITE_URL}${b.path === '/' ? '/' : b.path}`
    }))
  };
}

function renderSsrGallery(items = [], cols = 3) {
  if (!items.length) return '';
  return `<div class="note-gallery note-gallery-${cols}">${items
    .map(
      (item) =>
        `<figure class="note-gallery-card"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.caption || '')}" width="${item.w || 680}" height="${item.h || 520}" loading="lazy" />${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ''}</figure>`
    )
    .join('')}</div>`;
}

function renderSsrNotes(ch) {
  const n = ch.notes;
  if (!n) {
    return `
      <div class="notes-grid">
        <div class="note-box">
          <h3>Chapter Overview</h3>
          <p>${escapeHtml(ch.summary)}</p>
        </div>
        <div class="note-box">
          <h3>Key Formulas, Concepts &amp; Facts</h3>
          <ul class="formula-list">
            ${(ch.formulas || []).map((f) => `<li class="formula-item"><span class="formula-code">${escapeHtml(f)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  return `
    <div class="notes-grid">
      ${
        n.openingQuote?.text
          ? `<blockquote class="note-quote-box note-scroll-banner"><p>${escapeHtml(n.openingQuote.text)}</p>${n.openingQuote.source ? `<footer>— ${escapeHtml(n.openingQuote.source)}</footer>` : ''}</blockquote>`
          : ''
      }
      ${(n.heroGallery || []).length ? `<div class="note-hero-strip">${renderSsrGallery(n.heroGallery, n.heroGallery.length === 2 ? 2 : 3)}</div>` : ''}
      <div class="note-box">
        <h3>Chapter Overview</h3>
        <p>${escapeHtml(ch.summary)}</p>
      </div>
      ${(n.sections || [])
        .map(
          (sec) => `
          <section class="note-box note-section-box">
            <h3>${escapeHtml(sec.title)}</h3>
            ${sec.intro ? `<p class="note-intro">${formatNoteInline(sec.intro)}</p>` : ''}
            ${
              sec.image?.src
                ? `<figure class="note-figure"><img src="${escapeHtml(sec.image.src)}" alt="${escapeHtml(sec.image.alt || sec.title)}" width="${sec.image.w || 1100}" height="${sec.image.h || 619}" loading="lazy" />${sec.image.caption ? `<figcaption>${escapeHtml(sec.image.caption)}</figcaption>` : ''}</figure>`
                : ''
            }
            ${(sec.gallery || []).length ? renderSsrGallery(sec.gallery, sec.gallery.length === 2 ? 2 : 3) : ''}
            ${
              sec.definition?.term
                ? `<div class="note-def-box"><span class="note-def-badge">Definition</span><div><strong>${escapeHtml(sec.definition.term)}:</strong> ${formatNoteInline(sec.definition.text)}</div></div>`
                : ''
            }
            ${
              sec.dontMiss?.text
                ? `<div class="note-dontmiss-box"><span class="note-dontmiss-badge">${escapeHtml(sec.dontMiss.label || "Don't Miss Out")}</span><p>${formatNoteInline(sec.dontMiss.text)}</p></div>`
                : ''
            }
            ${
              (sec.marginTerms || []).length
                ? `<div class="note-margin-grid">${sec.marginTerms.map((m) => `<div class="note-margin-card"><strong>${escapeHtml(m.term)}</strong><span>${formatNoteInline(m.meaning)}</span></div>`).join('')}</div>`
                : ''
            }
            ${(sec.points || []).length ? `<ul class="note-bullets">${sec.points.map((pt) => `<li>${formatNoteInline(pt)}</li>`).join('')}</ul>` : ''}
            ${(sec.subsections || [])
              .map(
                (sub) => `
                <div class="note-subsec">
                  ${sub.heading ? `<h4>${escapeHtml(sub.heading)}</h4>` : ''}
                  ${(sub.points || []).length ? `<ul class="note-bullets">${sub.points.map((pt) => `<li>${formatNoteInline(pt)}</li>`).join('')}</ul>` : ''}
                  ${
                    sub.table?.rows?.length
                      ? `<div class="table-scroll-wrap"><table class="note-table"><thead><tr>${(sub.table.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sub.table.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${escapeHtml(c)}</th>` : `<td>${escapeHtml(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`
                      : ''
                  }
                  ${(sub.gallery || []).length ? renderSsrGallery(sub.gallery, sub.gallery.length === 2 ? 2 : 3) : ''}
                  ${(sub.miniStories || []).length ? `<div class="note-stories-grid">${sub.miniStories.map((st) => `<div class="note-story-card ${st.image ? 'has-img' : ''}">${st.image ? `<div class="note-story-thumb"><img src="${escapeHtml(st.image)}" alt="${escapeHtml(st.title)}" width="680" height="520" loading="lazy" /></div>` : ''}<div class="note-story-body"><strong>${escapeHtml(st.title)}</strong><p>${formatNoteInline(st.text)}</p></div></div>`).join('')}</div>` : ''}
                  ${sub.quote?.text ? `<blockquote class="${sub.quote.style === 'scroll' ? 'note-scroll-banner compact' : 'note-quote-inline'}"><p>${formatNoteInline(sub.quote.text)}</p>${sub.quote.source ? `<footer>— ${escapeHtml(sub.quote.source)}</footer>` : ''}</blockquote>` : ''}
                </div>`
              )
              .join('')}
            ${
              sec.reviseBox?.question
                ? `<div class="note-revise-box"><p class="note-revise-q">${formatNoteInline(sec.reviseBox.question)}</p><p class="note-revise-a"><strong>Ans:</strong> ${formatNoteInline(sec.reviseBox.answer)}</p></div>`
                : ''
            }
          </section>`
        )
        .join('')}
      ${
        n.comparisonTable?.rows?.length
          ? `<div class="note-box"><h3>${escapeHtml(n.comparisonTable.title || 'Quick Comparison')}</h3><div class="table-scroll-wrap"><table class="note-table"><thead><tr>${(n.comparisonTable.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${n.comparisonTable.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${escapeHtml(c)}</th>` : `<td>${escapeHtml(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`
          : ''
      }
      ${
        (n.visualTimeline || []).length
          ? `<div class="note-box"><h3>Historical Timeline</h3><div class="note-timeline-track">${n.visualTimeline.map((item) => `<div class="note-timeline-step"><span class="note-timeline-era">${escapeHtml(item.era)}</span><p class="note-timeline-event">${formatNoteInline(item.event)}</p></div>`).join('')}</div></div>`
          : (n.timeline || []).length
          ? `<div class="note-box"><h3>Important Dates &amp; Milestones</h3><ul class="formula-list">${n.timeline.map((item) => `<li class="formula-item"><span class="formula-code">${escapeHtml(item)}</span></li>`).join('')}</ul></div>`
          : ''
      }
      ${
        (n.glossary || []).length
          ? `<div class="note-box"><h3>Key Terms &amp; Glossary</h3><div class="glossary-grid">${n.glossary.map((g) => `<div class="glossary-item"><strong>${escapeHtml(g.term)}</strong><p>${escapeHtml(g.meaning)}</p></div>`).join('')}</div></div>`
          : ''
      }
      ${
        (n.takeaways || []).length
          ? `<div class="note-box note-takeaways-box"><h3>Quick Revision Recap</h3><ul class="note-bullets">${n.takeaways.map((t) => `<li>${formatNoteInline(t)}</li>`).join('')}</ul></div>`
          : ''
      }
    </div>
  `;
}

function renderSsrSolutions(ch) {
  const qs = ch.questions || [];
  if (!qs.length) {
    return `<div class="empty-state">NCERT exercise solutions for this chapter are being updated.</div>`;
  }
  return `
    <div class="qa-list">
      ${qs
        .map(
          (q) => `
          <article class="qa-card open">
            <div class="qa-header">
              <span class="qa-exercise-badge">${escapeHtml(q.exercise || 'NCERT')}</span>
              <h2 class="qa-question-text">${escapeHtml(q.question)}</h2>
            </div>
            <div class="qa-body">
              ${q.answer ? `<div class="final-answer-box"><strong>Answer:</strong> ${escapeHtml(q.answer)}</div>` : ''}
              ${
                (q.trueFalse || []).length
                  ? `<ul>${q.trueFalse.map((t) => `<li>${escapeHtml(t.statement)} — <strong>${t.isTrue ? 'True' : 'False'}</strong></li>`).join('')}</ul>`
                  : ''
              }
              ${
                (q.steps || []).length
                  ? `<div class="solution-steps-rich">${q.steps.map((s) => `<div class="step-card"><strong>${escapeHtml(s.title || '')}</strong><p>${escapeHtml(s.text || '')}</p></div>`).join('')}</div>`
                  : ''
              }
            </div>
          </article>`
        )
        .join('')}
    </div>
  `;
}

function renderSsrQuiz(ch) {
  const quiz = ch.quiz || [];
  if (!quiz.length) {
    return `<div class="empty-state">Practice quiz questions for this chapter are coming soon.</div>`;
  }
  return `
    <div class="quiz-container">
      ${quiz
        .map(
          (item, idx) => `
          <div class="quiz-card">
            <p class="quiz-q">${idx + 1}. ${escapeHtml(item.q)}</p>
            <ul class="quiz-options">
              ${(item.options || []).map((opt, oIdx) => `<li class="quiz-option${oIdx === item.correct ? ' correct' : ''}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</li>`).join('')}
            </ul>
            ${item.explanation ? `<div class="quiz-explanation"><strong>Answer (${String.fromCharCode(65 + (item.correct || 0))}):</strong> ${escapeHtml(item.explanation)}</div>` : ''}
          </div>`
        )
        .join('')}
    </div>
  `;
}

function buildFaqSchema(qaList) {
  if (!qaList.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qaList.slice(0, 15).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

function buildSsrView(cleanPath, db, medium = 'en') {
  const parts = cleanPath.split('/').filter(Boolean);
  const catalog = db.getCatalogPayload(medium);

  // Home
  if (cleanPath === '/' || cleanPath === '/index.html') {
    const html = `
      <div class="container">
        <section class="hero-section">
          <h1>Learn Smarter, Score Higher in CBSE Exams</h1>
          <p>Free step-by-step NCERT Solutions, illustrated revision notes, key formulas, and practice MCQs for CBSE Class 6, 7, 8, 9, and 10.</p>
          <div class="hero-actions">
            ${catalog.classes.map((c) => `<a href="/class/${escapeHtml(c.id)}" class="btn">${escapeHtml(c.name)} NCERT</a>`).join(' ')}
          </div>
        </section>
        <section>
          <h2>Free CBSE Study Materials</h2>
          <ul>
            <li><a href="/resource/solutions">NCERT Solutions (Class 10 to 6)</a></li>
            <li><a href="/resource/notes">Revision Notes &amp; Formulas</a></li>
            <li><a href="/resource/quiz">Practice MCQs &amp; Quizzes</a></li>
            <li><a href="/resource/print">Printable Study Sheets &amp; PDF</a></li>
          </ul>
        </section>
        <section>
          <h2>Popular Chapters</h2>
          <ul>
            ${(catalog.featured || [])
              .map(
                (f) =>
                  `<li><a href="/class/${escapeHtml(f.cls.id)}/${escapeHtml(f.subj.id)}/${escapeHtml(f.ch.id)}">${escapeHtml(f.cls.name)} ${escapeHtml(f.subj.name)} Ch ${f.ch.number}: ${escapeHtml(f.ch.title)}</a> — <a href="/class/${escapeHtml(f.cls.id)}/${escapeHtml(f.subj.id)}/${escapeHtml(f.ch.id)}/notes">Notes</a></li>`
              )
              .join('')}
          </ul>
        </section>
      </div>
    `;
    return { status: 200, html, schemas: [] };
  }

  // Static pages
  if (cleanPath === '/about' || cleanPath === '/contact' || cleanPath === '/privacy-policy') {
    const titles = {
      '/about': 'About School Learners',
      '/contact': 'Contact School Learners',
      '/privacy-policy': 'Privacy Policy — School Learners'
    };
    const bodies = {
      '/about': 'School Learners is a free CBSE & NCERT study portal covering Class 6 to 10 Solutions, Revision Notes, and Practice MCQs in English and Hindi Medium.',
      '/contact': 'Reach School Learners at schoollearners07@gmail.com for NCERT chapter requests, feedback, or study support.',
      '/privacy-policy': 'School Learners respects student privacy and requires no login or account registration. Study progress and bookmarks stay locally in your browser.'
    };
    return {
      status: 200,
      html: `<div class="container"><article class="chapter-content-card"><h1>${titles[cleanPath]}</h1><p>${bodies[cleanPath]}</p></article></div>`,
      schemas: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: titles[cleanPath], path: cleanPath }])]
    };
  }

  // Resource pages
  if (parts[0] === 'resource' && parts[1]) {
    const valid = {
      solutions: { title: 'NCERT Solutions (Class 10 to 6)', desc: 'Step-by-step solved NCERT textbook exercises across Maths, Science, Social Science, English, and Hindi.' },
      notes: { title: 'CBSE Revision Notes & Formula Sheets (Class 10 to 6)', desc: 'Crisp chapter revision notes, key definitions, and formula sheets for Classes 6 to 10.' },
      quiz: { title: 'CBSE Practice MCQs & Quizzes (Class 10 to 6)', desc: 'Chapter-wise CBSE-pattern MCQs with instant explanations for Classes 6 to 10.' },
      print: { title: 'Printable NCERT Study Sheets (Class 10 to 6)', desc: 'Save or print clean NCERT Solutions and Revision Notes as PDF.' }
    };
    const meta = valid[parts[1]];
    if (!meta) return { status: 404, html: '<div class="container"><h1>Page Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    const ordered = [...catalog.classes].sort((a, b) => Number(b.id) - Number(a.id));
    const html = `
      <div class="container">
        <nav class="breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(meta.title)}</span></nav>
        <h1>${escapeHtml(meta.title)}</h1>
        <p>${escapeHtml(meta.desc)}</p>
        ${ordered
          .map(
            (c) => `
            <section class="note-box">
              <h2><a href="/class/${escapeHtml(c.id)}">${escapeHtml(c.name)}</a></h2>
              <ul>${c.subjects.map((s) => `<li><a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}">${escapeHtml(c.name)} ${escapeHtml(s.name)} (${escapeHtml(s.book)})</a></li>`).join('')}</ul>
            </section>`
          )
          .join('')}
      </div>
    `;
    return {
      status: 200,
      html,
      schemas: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: meta.title, path: cleanPath }])]
    };
  }

  // Class, Subject, Chapter (+ /notes, /quiz)
  if (parts[0] === 'class' && parts[1]) {
    const cls = catalog.classes.find((c) => c.id === String(parts[1]));
    if (!cls) return { status: 404, html: '<div class="container"><h1>Class Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    // Class overview
    if (!parts[2]) {
      const html = `
        <div class="container">
          <nav class="breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(cls.name)}</span></nav>
          <h1>${escapeHtml(cls.name)} NCERT Solutions, Notes &amp; MCQs</h1>
          <p>${escapeHtml(cls.tagline)}</p>
          ${cls.subjects
            .map(
              (s) => `
              <section class="note-box">
                <h2><a href="/class/${escapeHtml(cls.id)}/${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.book)})</a></h2>
                <p>${escapeHtml(s.description)}</p>
                <ul>${s.chapters.slice(0, 6).map((ch) => `<li><a href="/class/${escapeHtml(cls.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}">Ch ${ch.number}: ${escapeHtml(ch.title)}</a></li>`).join('')}</ul>
              </section>`
            )
            .join('')}
        </div>
      `;
      return {
        status: 200,
        html,
        schemas: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: cls.name, path: `/class/${cls.id}` }])]
      };
    }

    const subj = cls.subjects.find((s) => s.id === parts[2]);
    if (!subj) return { status: 404, html: '<div class="container"><h1>Subject Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    // Subject overview
    if (!parts[3]) {
      const html = `
        <div class="container">
          <nav class="breadcrumb"><a href="/">Home</a> / <a href="/class/${escapeHtml(cls.id)}">${escapeHtml(cls.name)}</a> / <span>${escapeHtml(subj.name)}</span></nav>
          <h1>${escapeHtml(cls.name)} ${escapeHtml(subj.name)} NCERT Solutions &amp; Notes</h1>
          <p>${escapeHtml(subj.book)} — ${escapeHtml(subj.description)}</p>
          <div class="chapter-list">
            ${subj.chapters
              .map(
                (ch) => `
                <article class="note-box">
                  <h2><a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(ch.id)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a></h2>
                  <p>${escapeHtml(ch.summary)}</p>
                  <div>
                    <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(ch.id)}">NCERT Solutions</a> •
                    <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(ch.id)}/notes">Notes &amp; Formulas</a>
                    ${ch.quizCount > 0 ? ` • <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(ch.id)}/quiz">Practice Quiz (${ch.quizCount} MCQs)</a>` : ''}
                  </div>
                </article>`
              )
              .join('')}
          </div>
        </div>
      `;
      return {
        status: 200,
        html,
        schemas: [
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: cls.name, path: `/class/${cls.id}` },
            { name: subj.name, path: `/class/${cls.id}/${subj.id}` }
          ])
        ]
      };
    }

    const subTab = parts[4] || 'solutions';
    if (parts.length > 5 || (parts[4] && subTab !== 'notes' && subTab !== 'quiz')) {
      return { status: 404, html: '<div class="container"><h1>Page Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };
    }

    const payload = db.getChapterPayload(parts[1], parts[2], parts[3], medium);
    if (!payload) return { status: 404, html: '<div class="container"><h1>Chapter Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    const { chapter: ch } = payload;
    const baseChPath = `/class/${cls.id}/${subj.id}/${ch.id}`;
    const tabHeading =
      subTab === 'notes'
        ? `${ch.title} — Revision Notes`
        : subTab === 'quiz'
        ? `${ch.title} — Practice Quiz MCQs`
        : ch.title;

    const bodyHtml =
      subTab === 'notes'
        ? renderSsrNotes(ch)
        : subTab === 'quiz'
        ? renderSsrQuiz(ch)
        : renderSsrSolutions(ch);

    const html = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="/class/${escapeHtml(cls.id)}">${escapeHtml(cls.name)}</a> / <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}">${escapeHtml(subj.name)}</a> / <span>Chapter ${ch.number}: ${escapeHtml(ch.title)}</span>
        </nav>
        <article class="chapter-content-card">
          <div class="chapter-header">
            <div>
              <div class="tag-row"><span class="pill-tag primary">${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</span> <span class="pill-tag">Chapter ${ch.number}</span></div>
              <h1>${escapeHtml(tabHeading)}</h1>
              <p class="chapter-subtitle">${escapeHtml(ch.summary)}</p>
            </div>
          </div>
          <div class="tabs-bar">
            <div class="tab-group">
              <a href="${escapeHtml(baseChPath)}" class="tab-btn${subTab === 'solutions' ? ' active' : ''}">NCERT Solutions (${(ch.questions || []).length})</a>
              <a href="${escapeHtml(baseChPath)}/notes" class="tab-btn${subTab === 'notes' ? ' active' : ''}">Notes &amp; Formulas</a>
              <a href="${escapeHtml(baseChPath)}/quiz" class="tab-btn${subTab === 'quiz' ? ' active' : ''}">Practice Quiz (${(ch.quiz || []).length})</a>
            </div>
          </div>
          <div id="chapterTabPanel">${bodyHtml}</div>
        </article>
      </div>
    `;

    const crumbs = [
      { name: 'Home', path: '/' },
      { name: cls.name, path: `/class/${cls.id}` },
      { name: subj.name, path: `/class/${cls.id}/${subj.id}` },
      { name: `Chapter ${ch.number}: ${ch.title}`, path: baseChPath }
    ];
    if (subTab === 'notes') crumbs.push({ name: 'Notes', path: `${baseChPath}/notes` });
    if (subTab === 'quiz') crumbs.push({ name: 'Practice Quiz', path: `${baseChPath}/quiz` });

    const schemas = [breadcrumbLd(crumbs)];

    if (subTab === 'solutions' && (ch.questions || []).length) {
      const faq = buildFaqSchema(ch.questions.filter((q) => q.question && q.answer));
      if (faq) schemas.push(faq);
    } else if (subTab === 'notes') {
      const firstImg = (ch.notes?.sections || []).find((s) => s.image?.src)?.image?.src;
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${cls.name} ${subj.name} Chapter ${ch.number} Notes: ${ch.title}`,
        description: ch.summary,
        ...(firstImg ? { image: `${SITE_URL}${firstImg}` } : {}),
        author: { '@type': 'Organization', name: 'School Learners' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}${baseChPath}/notes`
      });
      const reviseFaqs = (ch.notes?.sections || []).filter((s) => s.reviseBox?.question && s.reviseBox?.answer).map((s) => s.reviseBox);
      const faq = buildFaqSchema(reviseFaqs);
      if (faq) schemas.push(faq);
    } else if (subTab === 'quiz' && (ch.quiz || []).length) {
      const quizFaqs = ch.quiz.map((item) => ({
        question: item.q,
        answer: `${item.options?.[item.correct] || ''}${item.explanation ? ` — ${item.explanation}` : ''}`
      }));
      const faq = buildFaqSchema(quizFaqs);
      if (faq) schemas.push(faq);
    }

    return { status: 200, html, schemas };
  }

  return {
    status: 404,
    html: '<div class="container"><h1>Page Not Found</h1><p><a href="/">Return to School Learners Home</a></p></div>',
    schemas: []
  };
}

module.exports = { buildSsrView };
