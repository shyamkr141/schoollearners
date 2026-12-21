const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://schoollearners.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-banner.jpg`;

let cachedPyqExams = null;
function getPyqExamsForSsr() {
  if (cachedPyqExams) return cachedPyqExams;
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'js', 'data', 'class10-pyq.js'), 'utf8');
    const marker = 'export const CLASS_10_PYQ_EXAMS = ';
    const start = raw.indexOf(marker);
    const endMatch = /;\s*export function getClass10PyqStats/.exec(raw.slice(start + marker.length));
    if (start !== -1 && endMatch) {
      cachedPyqExams = JSON.parse(raw.slice(start + marker.length, start + marker.length + endMatch.index));
      return cachedPyqExams;
    }
  } catch {
    // fallback empty array
  }
  cachedPyqExams = [];
  return cachedPyqExams;
}

function getLastMod() {
  return new Date().toISOString().slice(0, 10);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeMultiline(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
}

function formatNoteInline(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function makeBreadcrumbNode(pageUrl, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: `${SITE_URL}${b.path === '/' ? '/' : b.path}`
    }))
  };
}

function cleanSchemaText(str) {
  return String(str || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function toMathArray(val) {
  if (Array.isArray(val)) return val;
  return val ? [val] : [];
}

function buildQuestionAnswerSchemaText(q) {
  const parts = [];
  const mainAns = cleanSchemaText(q.answer);
  if (mainAns) parts.push(mainAns);

  if (Array.isArray(q.parts) && q.parts.length) {
    const partLines = q.parts
      .map((p) => {
        const lbl = cleanSchemaText(p.label);
        const title = cleanSchemaText(p.title || p.question);
        const res = cleanSchemaText(p.result || p.answer);
        const stepMath = Array.isArray(p.steps)
          ? p.steps
              .map((s) =>
                typeof s === 'string'
                  ? cleanSchemaText(s)
                  : [cleanSchemaText(s.title), cleanSchemaText(s.text), ...toMathArray(s.math).map(cleanSchemaText)]
                      .filter(Boolean)
                      .join(': ')
              )
              .filter(Boolean)
              .join(' | ')
          : '';
        const body = res || stepMath;
        if (!title && !body) return '';
        return `${lbl ? `${lbl} ` : ''}${title}${title && body ? ': ' : ''}${body}`;
      })
      .filter(Boolean);
    if (partLines.length) parts.push(partLines.join('; '));
  }

  if (Array.isArray(q.trueFalse) && q.trueFalse.length) {
    const tfLines = q.trueFalse
      .map((t, i) => `${i + 1}. ${cleanSchemaText(t.statement)} — ${t.isTrue ? 'True' : 'False'}${t.explanation ? ` (${cleanSchemaText(t.explanation)})` : ''}`)
      .filter(Boolean);
    if (tfLines.length) parts.push(tfLines.join(' '));
  }

  if (Array.isArray(q.steps) && q.steps.length && !q.parts?.length) {
    const stepLines = q.steps
      .map((s) =>
        typeof s === 'string'
          ? cleanSchemaText(s)
          : [cleanSchemaText(s.title), cleanSchemaText(s.text), ...toMathArray(s.math).map(cleanSchemaText)]
              .filter(Boolean)
              .join(': ')
      )
      .filter(Boolean);
    const joinedSteps = stepLines.join(' ');
    if (joinedSteps && joinedSteps !== mainAns) {
      parts.push(joinedSteps);
    }
  }

  if (!parts.length && q.concept) {
    parts.push(cleanSchemaText(q.concept));
  }

  return parts.join('\n').trim();
}

function makeFaqNode(pageUrl, qaList, inLanguage = 'en-IN') {
  const validItems = (qaList || []).filter((item) => item && cleanSchemaText(item.question) && cleanSchemaText(item.answer));
  if (!validItems.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage,
    mainEntity: validItems.map((item, idx) => ({
      '@type': 'Question',
      '@id': item.id ? `${pageUrl}#q-${item.id}` : `${pageUrl}#q-${idx + 1}`,
      ...(item.id ? { url: `${pageUrl}#${item.id}` } : {}),
      name: cleanSchemaText(item.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: cleanSchemaText(item.answer)
      }
    }))
  };
}

function makeQaPageNode(pageUrl, doubt) {
  if (!doubt) return null;
  const answers = Array.isArray(doubt.answers) ? doubt.answers : [];
  const bestAnswer = answers.find((a) => a.isAccepted) || answers[0] || null;
  const otherAnswers = bestAnswer ? answers.filter((a) => a.id !== bestAnswer.id) : [];
  const createdIso = doubt.createdAt || '2026-01-15T00:00:00.000Z';
  const lang = doubt.medium === 'hi' ? 'hi-IN' : 'en-IN';

  const toAnswerSchema = (ans) => ({
    '@type': 'Answer',
    '@id': `${pageUrl}#ans-${ans.id}`,
    url: `${pageUrl}#ans-${ans.id}`,
    text: cleanSchemaText(ans.answerText),
    datePublished: ans.createdAt || createdIso,
    dateCreated: ans.createdAt || createdIso,
    upvoteCount: Number(ans.upvotes || 0),
    author: {
      '@type': 'Person',
      name: cleanSchemaText(ans.authorName || 'School Learners')
    }
  });

  return {
    '@type': 'QAPage',
    '@id': `${pageUrl}#qapage`,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Question',
      '@id': `${pageUrl}#question`,
      name: cleanSchemaText(doubt.title),
      text: cleanSchemaText(doubt.details || doubt.title),
      ...(doubt.imageUrl ? { image: `${SITE_URL}${doubt.imageUrl}` } : {}),
      answerCount: answers.length,
      upvoteCount: Number(doubt.upvotes || 0),
      datePublished: createdIso,
      dateCreated: createdIso,
      author: {
        '@type': 'Person',
        name: cleanSchemaText(doubt.studentName || 'Student')
      },
      ...(bestAnswer ? { acceptedAnswer: toAnswerSchema(bestAnswer) } : {}),
      ...(otherAnswers.length ? { suggestedAnswer: otherAnswers.map(toAnswerSchema) } : {})
    }
  };
}

function renderSsrDoubtsListSection(doubts = [], heading = 'Student Doubts &amp; Q&amp;A') {
  if (!doubts.length) {
    return `
      <section class="doubt-ssr-section note-box">
        <h2>${heading}</h2>
        <p>Have a doubt? <a href="/doubts">Ask your question</a> to get answers from peers and teachers.</p>
      </section>
    `;
  }
  return `
    <section class="doubt-ssr-section note-box">
      <h2>${heading} (${doubts.length})</h2>
      <div class="doubt-list">
        ${doubts
          .map(
            (d) => `
            <article id="doubt-${d.id}" class="doubt-card">
              <h3><a href="/doubts/${escapeHtml(d.slug)}">${escapeMultiline(d.title)}</a></h3>
              <p class="doubt-meta">Asked by ${escapeHtml(d.studentName)} • ${d.answerCount} Answer${d.answerCount === 1 ? '' : 's'}</p>
              ${d.details ? `<p>${escapeMultiline(d.details)}</p>` : ''}
              ${d.imageUrl ? `<figure class="doubt-photo-wrap"><img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}" loading="lazy" /></figure>` : ''}
              ${
                d.acceptedAnswer
                  ? `<div class="final-answer-box"><strong>Answer (${escapeHtml(d.acceptedAnswer.authorName)}):</strong> ${escapeMultiline(d.acceptedAnswer.answerText)}</div>`
                  : `<p><a href="/doubts/${escapeHtml(d.slug)}">Answer this question &rarr;</a></p>`
              }
            </article>`
          )
          .join('')}
      </div>
    </section>
  `;
}

function buildGraph({ path, type = 'WebPage', name, description, inLanguage = 'en-IN', image = DEFAULT_OG_IMAGE, crumbs, extraNodes = [] }) {
  const cleanUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const lastMod = getLastMod();
  const webPage = {
    '@type': type,
    '@id': `${cleanUrl}#webpage`,
    url: cleanUrl,
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    inLanguage,
    datePublished: '2026-01-15',
    dateModified: lastMod,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: image
    },
    ...(crumbs?.length ? { breadcrumb: { '@id': `${cleanUrl}#breadcrumb` } } : {})
  };

  const graph = [webPage];
  if (crumbs?.length) graph.push(makeBreadcrumbNode(cleanUrl, crumbs));
  for (const node of extraNodes) {
    if (node) graph.push(node);
  }
  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

function isSummarySubject(subjOrId) {
  const id = typeof subjOrId === 'string' ? subjOrId : subjOrId?.id;
  return id === 'english' || id === 'hindi';
}

function chapterNotesSlug(subjOrId) {
  return isSummarySubject(subjOrId) ? 'summary' : 'notes';
}

function buildSubjectFaqs(cls, subj, totalQuestions, totalQuizzes, medium = 'en') {
  const chCount = (subj.chapters || []).length;
  const isSumm = isSummarySubject(subj);
  if (medium === 'hi') {
    return [
      {
        question: `${cls.name} ${subj.name} की नवीनतम NCERT पाठ्यपुस्तक कौन सी है?`,
        answer: `CBSE ${cls.name} ${subj.name} के लिए नवीनतम NCERT पाठ्यपुस्तक "${subj.book}" है, जिसमें कुल ${chCount} अध्याय शामिल हैं।`
      },
      {
        question: `क्या ${cls.name} ${subj.name} के सभी ${chCount} अध्यायों के NCERT समाधान यहाँ निःशुल्क हैं?`,
        answer: `हाँ, School Learners पर ${cls.name} ${subj.name} के सभी ${chCount} अध्यायों के ${totalQuestions}+ स्टेप-बाय-स्टेप NCERT प्रश्न-उत्तर बिल्कुल मुफ्त उपलब्ध हैं।`
      },
      {
        question: isSumm
          ? `क्या ${cls.name} ${subj.name} के सभी पाठों का सारांश (Summary) और MCQ क्विज़ हिंदी व अंग्रेज़ी दोनों माध्यम में मिलते हैं?`
          : `क्या ${cls.name} ${subj.name} के नोट्स और MCQ क्विज़ हिंदी व अंग्रेज़ी दोनों माध्यम में मिलते हैं?`,
        answer: isSumm
          ? `जी हाँ, विद्यार्थी ऊपर दिए गए EN/हिं स्विच बटन से तुरंत भाषा बदलकर प्रत्येक पाठ का सारांश (Summary) और ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}अभ्यास MCQ क्विज़ पढ़ सकते हैं।`
          : `जी हाँ, विद्यार्थी ऊपर दिए गए EN/हिं स्विच बटन से तुरंत भाषा बदलकर अध्याय नोट्स और ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}अभ्यास MCQ क्विज़ पढ़ सकते हैं।`
      },
      {
        question: `${cls.name} ${subj.name} परीक्षा की तैयारी सबसे अच्छे तरीके से कैसे करें?`,
        answer: isSumm
          ? `प्रत्येक पाठ के NCERT प्रश्न-उत्तर हल करने के बाद मुख्य सारांश (Summary), लेखक व पात्रों के मुख्य बिंदु दोहराएँ और अंत में अध्याय-वार MCQ क्विज़ का अभ्यास करें।`
          : `प्रत्येक अध्याय के NCERT प्रश्न-उत्तर हल करने के बाद संक्षिप्त रिवीजन नोट्स दोहराएँ और अंत में अध्याय-वार MCQ क्विज़ का अभ्यास करें।`
      }
    ];
  }
  return [
    {
      question: `Which is the latest NCERT textbook for ${cls.name} ${subj.name}?`,
      answer: `The latest CBSE-prescribed textbook for ${cls.name} ${subj.name} is ${subj.book}, covering ${chCount} chapters.`
    },
    {
      question: `Are NCERT Solutions for all ${chCount} chapters of ${cls.name} ${subj.name} free on School Learners?`,
      answer: `Yes, all ${chCount} chapters of ${cls.name} ${subj.name} with ${totalQuestions}+ step-by-step solved exercise and in-text questions are 100% free with no login required.`
    },
    {
      question: isSumm
        ? `Do you also provide ${cls.name} ${subj.name} Chapter Summaries and Practice MCQs?`
        : `Do you also provide ${cls.name} ${subj.name} Revision Notes and Practice MCQs?`,
      answer: isSumm
        ? `Yes, every chapter includes a crisp chapter summary, key themes & author facts${totalQuizzes > 0 ? `, and ${totalQuizzes}+ CBSE-pattern practice MCQs with instant explanations` : ', and chapter practice exercises'}.`
        : `Yes, every chapter includes quick revision notes, key concepts/formulas${totalQuizzes > 0 ? `, and ${totalQuizzes}+ CBSE-pattern practice MCQs with instant explanations` : ', and chapter practice exercises'}.`
    },
    {
      question: `Can I study ${cls.name} ${subj.name} NCERT Solutions in Hindi Medium as well?`,
      answer: `Yes, use the EN / हिं switch in the header at any time to study in English or Hindi Medium across mobile and desktop.`
    }
  ];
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

function renderSsrNotes(ch, subj = null) {
  const n = ch.notes;
  const isSumm = isSummarySubject(subj);
  if (!n) {
    return `
      <div class="notes-grid">
        <div class="note-box">
          <h2>${isSumm ? 'Chapter Summary' : 'Chapter Overview'}</h2>
          <p>${escapeHtml(ch.summary)}</p>
        </div>
        <div class="note-box">
          <h2>${isSumm ? 'Key Themes, Characters &amp; Facts' : 'Key Formulas, Concepts &amp; Facts'}</h2>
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
        <h2>${isSumm ? 'Chapter Summary' : 'Chapter Overview'}</h2>
        <p>${escapeHtml(ch.summary)}</p>
      </div>
      ${(n.sections || [])
        .map(
          (sec) => `
          <section class="note-box note-section-box">
            <h2>${escapeHtml(sec.title)}</h2>
            ${sec.intro ? `<p class="note-intro">${formatNoteInline(sec.intro)}</p>` : ''}
            ${
              (sec.paragraphs || []).length
                ? `<div class="note-prose-paragraphs">${sec.paragraphs.map((p) => `<p>${formatNoteInline(p)}</p>`).join('')}</div>`
                : ''
            }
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
            ${
              sec.comparisonTable?.rows?.length
                ? `<div class="table-scroll-wrap"><table class="note-table"><thead><tr>${(sec.comparisonTable.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.comparisonTable.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${escapeHtml(c)}</th>` : `<td>${escapeHtml(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`
                : ''
            }
            ${(sec.subsections || [])
              .map(
                (sub) => `
                <div class="note-subsec">
                  ${sub.heading ? `<h3>${escapeHtml(sub.heading)}</h3>` : ''}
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
          ? `<div class="note-box"><h2>${escapeHtml(n.comparisonTable.title || 'Quick Comparison')}</h2><div class="table-scroll-wrap"><table class="note-table"><thead><tr>${(n.comparisonTable.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${n.comparisonTable.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${escapeHtml(c)}</th>` : `<td>${escapeHtml(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`
          : ''
      }
      ${
        (n.visualTimeline || []).length
          ? `<div class="note-box"><h2>Historical Timeline</h2><div class="note-timeline-track">${n.visualTimeline.map((item) => `<div class="note-timeline-step"><span class="note-timeline-era">${escapeHtml(item.era)}</span><p class="note-timeline-event">${formatNoteInline(item.event)}</p></div>`).join('')}</div></div>`
          : (n.timeline || []).length
          ? `<div class="note-box"><h2>Important Dates &amp; Milestones</h2><ul class="formula-list">${n.timeline.map((item) => `<li class="formula-item"><span class="formula-code">${escapeHtml(item)}</span></li>`).join('')}</ul></div>`
          : ''
      }
      ${
        (n.glossary || []).length
          ? `<div class="note-box"><h2>Key Terms &amp; Glossary</h2><div class="glossary-grid">${n.glossary.map((g) => `<div class="glossary-item"><strong>${escapeHtml(g.term)}</strong><p>${escapeHtml(g.meaning)}</p></div>`).join('')}</div></div>`
          : ''
      }
      ${
        (n.takeaways || []).length
          ? `<div class="note-box note-takeaways-box"><h2>Quick Revision Recap</h2><ul class="note-bullets">${n.takeaways.map((t) => `<li>${formatNoteInline(t)}</li>`).join('')}</ul></div>`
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
  const formulasHtml = (ch.formulas || []).length
    ? `<section class="note-box"><h2>Key Concepts &amp; Formulas — ${escapeHtml(ch.title)}</h2><ul class="formula-list">${ch.formulas
        .map((f) => `<li class="formula-item"><span class="formula-code">${escapeHtml(f)}</span></li>`)
        .join('')}</ul></section>`
    : '';
  return `
    <div class="qa-list">
      ${qs
        .map(
          (q) => `
          <article id="${escapeHtml(q.id)}" class="qa-card open">
            <div class="qa-header">
              <span class="qa-exercise-badge">${escapeHtml(q.exercise || 'NCERT')}</span>
              <h2 class="qa-question-text">${escapeMultiline(q.question)}</h2>
            </div>
            <div class="qa-body">
              ${q.concept ? `<div class="concept-box"><strong>Key Concept:</strong> ${escapeMultiline(q.concept)}</div>` : ''}
              ${q.answer ? `<div class="final-answer-box"><strong>Answer:</strong> ${escapeMultiline(q.answer)}</div>` : ''}
              ${
                (q.parts || []).length
                  ? `<ul class="qa-parts-list">${q.parts
                      .map(
                        (p) =>
                          `<li><strong>${escapeHtml(p.label || '')}</strong> ${escapeMultiline(p.title || p.question || '')}${p.result || p.answer ? ` — <em>${escapeMultiline(p.result || p.answer)}</em>` : ''}</li>`
                      )
                      .join('')}</ul>`
                  : ''
              }
              ${
                (q.trueFalse || []).length
                  ? `<ul>${q.trueFalse
                      .map(
                        (t) =>
                          `<li>${escapeHtml(t.statement)} — <strong>${t.isTrue ? 'True' : 'False'}</strong>${t.explanation ? ` (${escapeHtml(t.explanation)})` : ''}</li>`
                      )
                      .join('')}</ul>`
                  : ''
              }
              ${
                (q.steps || []).length
                  ? `<div class="solution-steps-rich">${q.steps
                      .map((s) =>
                        typeof s === 'string'
                          ? `<div class="step-card"><p>${formatNoteInline(s)}</p></div>`
                          : `<div class="step-card">${s.title ? `<strong>${escapeHtml(s.title)}</strong>` : ''}${s.text ? `<p>${formatNoteInline(s.text)}</p>` : ''}${
                              toMathArray(s.math).length ? `<div class="step-math">${toMathArray(s.math).map((m) => `<code>${escapeHtml(m)}</code>`).join(' ')}</div>` : ''
                            }</div>`
                      )
                      .join('')}</div>`
                  : ''
              }
            </div>
          </article>`
        )
        .join('')}
      ${formulasHtml}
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

function buildSsrView(cleanPath, db, medium = 'en') {
  const parts = cleanPath.split('/').filter(Boolean);
  const catalog = db.getCatalogPayload(medium);
  const langCode = medium === 'hi' ? 'hi-IN' : 'en-IN';
  const homeLabel = medium === 'hi' ? 'होम' : 'Home';

  // Home
  if (cleanPath === '/' || cleanPath === '/index.html') {
    const homeFaqs = [
      {
        question: 'Are NCERT Solutions on School Learners completely free?',
        answer: 'Yes, 100% free. All step-by-step NCERT Solutions, illustrated chapter revision notes, key formulas, and practice MCQs for Classes 6 to 10 require zero signup.'
      },
      {
        question: 'Which CBSE classes and subjects are covered on School Learners?',
        answer: 'School Learners covers CBSE Classes 6, 7, 8, 9, and 10 across Mathematics, Science, Social Science (History, Geography, Civics, Economics), English, and Hindi.'
      },
      {
        question: 'Can I switch between English Medium and Hindi Medium?',
        answer: 'Yes, use the EN / हिं switch in the top navigation bar at any time to read NCERT chapters, notes, and quizzes in Hindi or English Medium.'
      }
    ];
    const html = `
      <div class="container">
        <section class="hero-section">
          <h1>NCERT Solutions, Notes &amp; MCQs for CBSE Class 6 to 10</h1>
          <p>Free step-by-step NCERT Solutions, illustrated revision notes, key formulas, and CBSE practice MCQs for Class 6, 7, 8, 9, and 10 in English &amp; Hindi Medium.</p>
          <div class="hero-actions">
            ${catalog.classes.map((c) => `<a href="/class/${escapeHtml(c.id)}" class="btn">${escapeHtml(c.name)} NCERT Solutions</a>`).join(' ')}
          </div>
        </section>
        <section>
          <h2>Free CBSE Study Materials</h2>
          <ul>
            <li><a href="/resource/solutions">NCERT Solutions (Class 10 to 6)</a></li>
            <li><a href="/resource/notes">Revision Notes &amp; Formulas</a></li>
            <li><a href="/resource/quiz">Practice MCQs &amp; Quizzes</a></li>
            <li><a href="/resource/print">Printable Study Sheets &amp; PDF</a></li>
            <li><a href="/class/10/pyq">Class 10 CBSE Previous Year Question Papers (2022–2026)</a></li>
            <li><a href="/doubts">Ask a Doubt &amp; CBSE Student Q&amp;A (Class 6 to 10)</a></li>
          </ul>
        </section>
        <section>
          <h2>Browse All Classes &amp; Subjects</h2>
          ${catalog.classes
            .map(
              (c) => `
              <div>
                <h3><a href="/class/${escapeHtml(c.id)}">${escapeHtml(c.name)} NCERT Solutions</a></h3>
                <ul>${c.subjects
                  .map(
                    (s) =>
                      `<li><a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}">NCERT Solutions for ${escapeHtml(c.name)} ${escapeHtml(s.name)}</a></li>`
                  )
                  .join('')}</ul>
              </div>`
            )
            .join('')}
          <p><a href="/sitemap">View Complete HTML Sitemap (All Chapters)</a></p>
        </section>
        <section>
          <h2>Popular NCERT Chapters</h2>
          <ul>
            ${(catalog.featured || [])
              .map(
                (f) =>
                  `<li><a href="/class/${escapeHtml(f.cls.id)}/${escapeHtml(f.subj.id)}/${escapeHtml(f.ch.id)}">${escapeHtml(f.cls.name)} ${escapeHtml(f.subj.name)} Ch ${f.ch.number}: ${escapeHtml(f.ch.title)}</a> — <a href="/class/${escapeHtml(f.cls.id)}/${escapeHtml(f.subj.id)}/${escapeHtml(f.ch.id)}/${chapterNotesSlug(f.subj)}">${isSummarySubject(f.subj) ? 'Summary' : 'Notes'}</a></li>`
              )
              .join('')}
          </ul>
        </section>
        <section class="seo-faq-section">
          <h2>Frequently Asked Questions</h2>
          <div class="faq-list">
            ${homeFaqs
              .map(
                (item) =>
                  `<details class="faq-item"><summary>${escapeHtml(item.question)}</summary><div class="faq-answer"><p>${escapeHtml(item.answer)}</p></div></details>`
              )
              .join('')}
          </div>
        </section>
      </div>
    `;
    const classItemList = {
      '@type': 'ItemList',
      name: 'CBSE Classes 6 to 10 NCERT Solutions',
      itemListElement: catalog.classes.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${c.name} NCERT Solutions`,
        url: `${SITE_URL}/class/${c.id}`
      }))
    };
    const homeCourse = {
      '@type': 'Course',
      '@id': `${SITE_URL}/#course`,
      name: 'CBSE & NCERT Class 6 to 10 Complete Syllabus',
      description: 'Free step-by-step NCERT Solutions, chapter summaries, revision notes, formulas, and practice MCQs for CBSE Class 6, 7, 8, 9, and 10.',
      educationalLevel: 'Class 6 to Class 10',
      inLanguage: ['en-IN', 'hi-IN'],
      isAccessibleForFree: true,
      provider: { '@id': `${SITE_URL}/#organization` }
    };
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: '/',
          type: 'CollectionPage',
          name: 'NCERT Solutions for Class 6 to 10 | All Subjects 2026-27',
          description: 'NCERT Solutions for Class 6, 7, 8, 9 & 10 offer clear, step-by-step textbook answers, revision notes, summaries & MCQs in English and Hindi Medium.',
          inLanguage: langCode,
          crumbs: [{ name: homeLabel, path: '/' }],
          extraNodes: [homeCourse, classItemList, makeFaqNode(`${SITE_URL}/`, homeFaqs, langCode)]
        })
      ]
    };
  }

  // HTML Sitemap
  if (cleanPath === '/sitemap') {
    const html = `
      <div class="container">
        <nav class="breadcrumb"><a href="/">${homeLabel}</a> / <span>HTML Sitemap</span></nav>
        <h1>School Learners HTML Sitemap — All Class 6 to 10 NCERT Pages</h1>
        <p>Complete crawlable directory of all NCERT Solutions, Revision Notes, English &amp; Hindi Chapter Summaries, and Practice MCQs.</p>
        <section class="note-box">
          <h2>Core, Resource &amp; Policy Pages</h2>
          <ul>
            <li><a href="/">Home — NCERT Solutions for Class 6 to 10</a></li>
            <li><a href="/doubts">Ask a Doubt &amp; Student Q&amp;A Forum</a></li>
            <li><a href="/class/10/pyq">Class 10 Previous Year Papers (CBSE 2022–2026)</a></li>
            <li><a href="/resource/solutions">NCERT Solutions Hub (Class 6 to 10)</a></li>
            <li><a href="/resource/notes">Revision Notes &amp; Summary Hub</a></li>
            <li><a href="/resource/quiz">Practice MCQs &amp; Quizzes</a></li>
            <li><a href="/resource/print">Printable Study Sheets (PDF)</a></li>
            <li><a href="/about">About School Learners</a></li>
            <li><a href="/contact">Contact School Learners</a></li>
            <li><a href="/privacy-policy">Privacy Policy — School Learners</a></li>
            <li><a href="/feed.xml">RSS Feed (Latest CBSE Chapters &amp; Q&amp;A)</a></li>
            <li><a href="/sitemap.xml">XML Sitemap (Search Engines)</a></li>
          </ul>
        </section>
        ${catalog.classes
          .map(
            (c) => `
            <section class="note-box">
              <h2><a href="/class/${escapeHtml(c.id)}">${escapeHtml(c.name)} NCERT Solutions</a></h2>
              ${c.subjects
                .map(
                  (s) => `
                  <div>
                    <h3><a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}">NCERT Solutions for ${escapeHtml(c.name)} ${escapeHtml(s.name)} (${escapeHtml(s.book)})</a></h3>
                    <ul>
                      ${s.chapters
                        .map(
                          (ch) =>
                            `<li><a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}">Ch ${ch.number}: ${escapeHtml(ch.title)}</a> • <a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}/${chapterNotesSlug(s)}">${isSummarySubject(s) ? 'Summary' : 'Notes'}</a>${ch.quizCount > 0 ? ` • <a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}/quiz">Quiz</a>` : ''}</li>`
                        )
                        .join('')}
                    </ul>
                  </div>`
                )
                .join('')}
            </section>`
          )
          .join('')}
      </div>
    `;
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: '/sitemap',
          type: 'CollectionPage',
          name: 'HTML Sitemap — All NCERT Class 6 to 10 Pages | School Learners',
          description: 'Complete directory of all Class 6 to 10 NCERT Solutions, summaries, notes, and quizzes.',
          inLanguage: langCode,
          crumbs: [{ name: homeLabel, path: '/' }, { name: 'HTML Sitemap', path: '/sitemap' }]
        })
      ]
    };
  }

  // Student Doubts Hub (/doubts)
  if (cleanPath === '/doubts') {
    const doubts = db.getDoubts({ limit: 120 });
    const answeredDoubts = doubts.filter((d) => d.acceptedAnswer);
    const html = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">${homeLabel}</a> / <span>Ask a Doubt &amp; Q&amp;A</span>
        </nav>
        <section class="hero-section">
          <h1>Ask a Doubt — Class 6 to 10 CBSE Student Q&amp;A</h1>
          <p>Post your NCERT homework doubts, Maths questions, Science concepts, or Social Science queries and read community &amp; teacher answers.</p>
        </section>
        ${renderSsrDoubtsListSection(doubts, 'Recent Student Doubts &amp; Q&amp;A')}
      </div>
    `;
    const listNode = doubts.length
      ? {
          '@type': 'ItemList',
          name: 'Student Questions & Doubts',
          itemListElement: doubts.slice(0, 50).map((d, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: d.title,
            url: `${SITE_URL}/doubts/${d.slug}`
          }))
        }
      : null;
    const faqNode = makeFaqNode(
      `${SITE_URL}/doubts`,
      answeredDoubts.map((d) => ({
        id: `doubt-${d.id}`,
        question: d.title,
        answer: d.acceptedAnswer.answerText
      })),
      langCode
    );
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: '/doubts',
          type: 'CollectionPage',
          name: 'Ask a Doubt — Class 6 to 10 CBSE Student Q&A | School Learners',
          description: 'Ask CBSE Class 6 to 10 NCERT doubts and read verified student & teacher answers on School Learners.',
          inLanguage: langCode,
          crumbs: [
            { name: homeLabel, path: '/' },
            { name: 'Student Q&A', path: '/doubts' }
          ],
          extraNodes: [listNode, faqNode]
        })
      ]
    };
  }

  // Individual Student Doubt Page (/doubts/:idOrSlug)
  if (cleanPath.startsWith('/doubts/')) {
    const slugOrId = cleanPath.replace('/doubts/', '');
    const doubt = db.getDoubtByIdOrSlug(slugOrId);
    if (!doubt) {
      return {
        status: 404,
        html: '<div class="container"><h1>Question Not Found</h1><p><a href="/doubts">Back to Student Q&amp;A</a></p></div>',
        schemas: []
      };
    }
    const doubtPath = `/doubts/${doubt.slug}`;
    const doubtUrl = `${SITE_URL}${doubtPath}`;
    const answers = doubt.answers || [];
    const scopeText = [doubt.className, doubt.subjectName, doubt.chapterTitle ? `Ch ${doubt.chapterNumber}: ${doubt.chapterTitle}` : '']
      .filter(Boolean)
      .join(' • ');
    const chapterLink =
      doubt.classId && doubt.subjectId && doubt.chapterId
        ? `/class/${escapeHtml(doubt.classId)}/${escapeHtml(doubt.subjectId)}/${escapeHtml(doubt.chapterId)}`
        : null;

    const html = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">${homeLabel}</a> / <a href="/doubts">Student Q&amp;A</a> / <span>Question #${doubt.id}</span>
        </nav>
        <article class="chapter-content-card">
          <div class="tag-row">
            ${scopeText ? `<span class="pill-tag primary">${escapeHtml(scopeText)}</span>` : '<span class="pill-tag primary">CBSE Class 6–10 Q&amp;A</span>'}
            <span class="pill-tag">${answers.length} Answer${answers.length === 1 ? '' : 's'}</span>
          </div>
          <h1>${escapeMultiline(doubt.title)}</h1>
          <p class="doubt-meta">Asked by <strong>${escapeHtml(doubt.studentName)}</strong> • ${(doubt.createdAt || '').slice(0, 10)}</p>
          ${doubt.details ? `<div class="note-box"><p>${escapeMultiline(doubt.details)}</p></div>` : ''}
          ${doubt.imageUrl ? `<figure class="doubt-photo-wrap detail"><img src="${escapeHtml(doubt.imageUrl)}" alt="${escapeHtml(doubt.title)}" /></figure>` : ''}
          ${chapterLink ? `<p><a href="${chapterLink}" class="btn">View Related NCERT Chapter &rarr;</a></p>` : ''}
          <section class="doubt-answers-list">
            <h2>Answers (${answers.length})</h2>
            ${
              answers.length
                ? answers
                    .map(
                      (a) => `
                      <article id="ans-${a.id}" class="final-answer-box">
                        <p><strong>${escapeHtml(a.authorName)}</strong> (${a.authorRole === 'teacher' ? 'Teacher' : 'Student'})${a.isAccepted ? ' • Accepted Answer' : ''}</p>
                        <p>${escapeMultiline(a.answerText)}</p>
                      </article>`
                    )
                    .join('')
                : '<p>No answers posted yet. Be the first to help solve this question!</p>'
            }
          </section>
        </article>
      </div>
    `;
    const qaNode = makeQaPageNode(doubtUrl, doubt);
    if (qaNode) qaNode.mainEntityOfPage = { '@id': `${doubtUrl}#webpage` };
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: doubtPath,
          type: 'WebPage',
          name: `${doubt.title} — Student Q&A`,
          description: doubt.acceptedAnswer?.answerText || doubt.details || doubt.title,
          inLanguage: doubt.medium === 'hi' ? 'hi-IN' : 'en-IN',
          crumbs: [
            { name: homeLabel, path: '/' },
            { name: 'Student Q&A', path: '/doubts' },
            { name: doubt.title, path: doubtPath }
          ],
          extraNodes: [qaNode]
        })
      ]
    };
  }

  // Admin SEO Dashboard (noindex)
  if (cleanPath === '/admin/seo') {
    return {
      status: 200,
      html: `<div class="container"><div class="loading-state"><p>Loading Admin SEO &amp; SERP Inspector...</p></div></div>`,
      schemas: []
    };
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
      schemas: [
        buildGraph({
          path: cleanPath,
          name: titles[cleanPath],
          description: bodies[cleanPath],
          inLanguage: langCode,
          crumbs: [{ name: homeLabel, path: '/' }, { name: titles[cleanPath], path: cleanPath }]
        })
      ]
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
        <nav class="breadcrumb"><a href="/">${homeLabel}</a> / <span>${escapeHtml(meta.title)}</span></nav>
        <h1>${escapeHtml(meta.title)}</h1>
        <p>${escapeHtml(meta.desc)}</p>
        ${ordered
          .map(
            (c) => `
            <section class="note-box">
              <h2><a href="/class/${escapeHtml(c.id)}">${escapeHtml(c.name)} NCERT Solutions</a></h2>
              <ul>${c.subjects.map((s) => `<li><a href="/class/${escapeHtml(c.id)}/${escapeHtml(s.id)}">${escapeHtml(c.name)} ${escapeHtml(s.name)} (${escapeHtml(s.book)})</a></li>`).join('')}</ul>
            </section>`
          )
          .join('')}
      </div>
    `;
    const subjItemList = {
      '@type': 'ItemList',
      name: meta.title,
      itemListElement: ordered.flatMap((c) => c.subjects.map((s) => ({ cls: c, subj: s }))).map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${item.cls.name} ${item.subj.name} NCERT Solutions`,
        url: `${SITE_URL}/class/${item.cls.id}/${item.subj.id}`
      }))
    };
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: cleanPath,
          type: 'CollectionPage',
          name: meta.title,
          description: meta.desc,
          inLanguage: langCode,
          crumbs: [{ name: homeLabel, path: '/' }, { name: meta.title, path: cleanPath }],
          extraNodes: [subjItemList]
        })
      ]
    };
  }

  // Class 10 Previous Year Question Papers
  if (parts[0] === 'class' && parts[1] === '10' && parts[2] === 'pyq' && !parts[3]) {
    const exams = getPyqExamsForSsr();
    const totalPapers = exams.reduce((acc, ex) => acc + (ex.papers || []).length, 0);
    const html = `
      <div class="container">
        <nav class="breadcrumb"><a href="/">${homeLabel}</a> / <a href="/class/10">Class 10</a> / <span>Previous Year Papers</span></nav>
        <h1>CBSE Class 10 Previous Year Question Papers (2022–2026) PDF</h1>
        <p>Official CBSE Class 10 Main Board, Second Board &amp; Compartment question papers (${exams.length} exams, ${totalPapers} subject files) sourced from cbse.gov.in.</p>
        ${exams
          .map(
            (ex) => `
            <section class="note-box">
              <h2>${escapeHtml(ex.title)} (${escapeHtml(ex.officialTitle)})</h2>
              <ul>
                ${(ex.papers || [])
                  .slice(0, 25)
                  .map(
                    (p) =>
                      `<li><a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.name)} (${escapeHtml(p.type)}${p.size ? ` • ${escapeHtml(p.size)}` : ''})</a></li>`
                  )
                  .join('')}
              </ul>
            </section>`
          )
          .join('')}
      </div>
    `;
    const pyqListNode = {
      '@type': 'ItemList',
      name: 'CBSE Class 10 Previous Year Question Papers (2022–2026)',
      itemListElement: exams.map((ex, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: ex.title,
        url: `${SITE_URL}/class/10/pyq`
      }))
    };
    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: '/class/10/pyq',
          type: 'CollectionPage',
          name: 'CBSE Class 10 Previous Year Question Papers (2022–2026) PDF',
          description: 'Download official CBSE Class 10 Previous Year Question Papers (2022–2026 Main Board, Second Board & Compartment) for Maths, Science, SST, English & Hindi.',
          inLanguage: langCode,
          crumbs: [
            { name: homeLabel, path: '/' },
            { name: 'Class 10', path: '/class/10' },
            { name: 'Previous Year Papers', path: '/class/10/pyq' }
          ],
          extraNodes: [pyqListNode]
        })
      ]
    };
  }

  // Class, Subject, Chapter (+ /notes, /quiz)
  if (parts[0] === 'class' && parts[1]) {
    const cls = catalog.classes.find((c) => c.id === String(parts[1]));
    if (!cls) return { status: 404, html: '<div class="container"><h1>Class Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    // Class overview
    if (!parts[2]) {
      const classUrl = `/class/${cls.id}`;
      const html = `
        <div class="container">
          <nav class="breadcrumb"><a href="/">${homeLabel}</a> / <span>${escapeHtml(cls.name)}</span></nav>
          <h1>${escapeHtml(cls.name)} NCERT Solutions, Notes &amp; MCQs</h1>
          <p>${escapeHtml(cls.tagline)}</p>
          ${cls.id === '10' ? '<section class="note-box"><h2><a href="/class/10/pyq">CBSE Class 10 Previous Year Question Papers (2022–2026) PDF</a></h2><p>Official Board, Second Board &amp; Compartment question papers from cbse.gov.in.</p></section>' : ''}
          ${cls.subjects
            .map(
              (s) => `
              <section class="note-box">
                <h2><a href="/class/${escapeHtml(cls.id)}/${escapeHtml(s.id)}">${escapeHtml(cls.name)} ${escapeHtml(s.name)} NCERT Solutions (${escapeHtml(s.book)})</a></h2>
                <p>${escapeHtml(s.description)}</p>
                <ul>${s.chapters
                  .map(
                    (ch) =>
                      `<li><a href="/class/${escapeHtml(cls.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}">Ch ${ch.number}: ${escapeHtml(ch.title)}</a> — <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(s.id)}/${escapeHtml(ch.id)}/${chapterNotesSlug(s)}">${isSummarySubject(s) ? 'Summary' : 'Notes'}</a></li>`
                  )
                  .join('')}</ul>
              </section>`
            )
            .join('')}
        </div>
      `;
      const subjListNode = {
        '@type': 'ItemList',
        name: `${cls.name} Subjects`,
        itemListElement: cls.subjects.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${cls.name} ${s.name} NCERT Solutions (${s.book})`,
          url: `${SITE_URL}/class/${cls.id}/${s.id}`
        }))
      };
      return {
        status: 200,
        html,
        schemas: [
          buildGraph({
            path: classUrl,
            type: 'CollectionPage',
            name: `NCERT Solutions for ${cls.name} | All Subjects 2026-27`,
            description: cls.tagline,
            inLanguage: langCode,
            crumbs: [{ name: homeLabel, path: '/' }, { name: cls.name, path: classUrl }],
            extraNodes: [subjListNode]
          })
        ]
      };
    }

    const subj = cls.subjects.find((s) => s.id === parts[2]);
    if (!subj) return { status: 404, html: '<div class="container"><h1>Subject Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    // Subject overview
    if (!parts[3]) {
      const subjPath = `/class/${cls.id}/${subj.id}`;
      const isSumm = isSummarySubject(subj);
      const notesSlug = chapterNotesSlug(subj);
      const totalQuestions = subj.chapters.reduce((acc, ch) => acc + (ch.questionsCount || 0), 0);
      const totalQuizzes = subj.chapters.reduce((acc, ch) => acc + (ch.quizCount || 0), 0);
      const faqs = buildSubjectFaqs(cls, subj, totalQuestions, totalQuizzes, medium);

      const seoIntro =
        medium === 'hi'
          ? isSumm
            ? `यहाँ ${cls.name} ${subj.name} (${subj.book}) के सभी ${subj.chapters.length} पाठों के नवीनतम CBSE पाठ्यक्रम पर आधारित ${totalQuestions}+ स्टेप-बाय-स्टेप NCERT प्रश्न-उत्तर, संपूर्ण पाठ सारांश (Summary) और ${totalQuizzes}+ अभ्यास MCQ क्विज़ हिंदी व अंग्रेज़ी माध्यम में निःशुल्क उपलब्ध हैं।`
            : `यहाँ ${cls.name} ${subj.name} (${subj.book}) के सभी ${subj.chapters.length} अध्यायों के नवीनतम CBSE पाठ्यक्रम पर आधारित ${totalQuestions}+ स्टेप-बाय-स्टेप NCERT प्रश्न-उत्तर, चित्र सहित रिवीजन नोट्स और ${totalQuizzes}+ अभ्यास MCQ क्विज़ हिंदी व अंग्रेज़ी माध्यम में निःशुल्क उपलब्ध हैं।`
          : isSumm
          ? `Access complete step-by-step NCERT Solutions for ${cls.name} ${subj.name} (${subj.book}) covering all ${subj.chapters.length} chapters, ${totalQuestions}+ solved textbook Q&As, concise chapter summaries, and ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}practice MCQs aligned with the latest CBSE 2026-27 syllabus.`
          : `Access complete step-by-step NCERT Solutions for ${cls.name} ${subj.name} (${subj.book}) covering all ${subj.chapters.length} chapters, ${totalQuestions}+ solved textbook & exercise Q&As, illustrated revision notes, and ${totalQuizzes > 0 ? `${totalQuizzes}+ ` : ''}practice MCQs aligned with the latest CBSE 2026-27 syllabus.`;

      const html = `
        <div class="container">
          <nav class="breadcrumb"><a href="/">${homeLabel}</a> / <a href="/class/${escapeHtml(cls.id)}">${escapeHtml(cls.name)}</a> / <span>${escapeHtml(subj.name)}</span></nav>
          <section class="seo-hub-intro">
            <h1>${medium === 'hi' ? `${escapeHtml(cls.name)} ${escapeHtml(subj.name)} NCERT समाधान — ${escapeHtml(subj.book)}` : `NCERT Solutions for ${escapeHtml(cls.name)} ${escapeHtml(subj.name)} — ${escapeHtml(subj.book)}`}</h1>
            <p class="seo-hub-lead">${escapeHtml(seoIntro)}</p>
            <div class="seo-hub-stats">
              <span class="pill-tag primary">${subj.chapters.length} Chapters</span>
              <span class="pill-tag">${totalQuestions}+ Solved Q&amp;As</span>
              ${totalQuizzes > 0 ? `<span class="pill-tag">${totalQuizzes}+ Practice MCQs</span>` : ''}
              <span class="pill-tag">English &amp; हिंदी Medium</span>
            </div>
          </section>
          <div class="chapter-list">
            ${subj.chapters
              .map(
                (ch) => `
                <article class="note-box">
                  <h2><a href="${escapeHtml(subjPath)}/${escapeHtml(ch.id)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a></h2>
                  <p>${escapeHtml(ch.summary)}</p>
                  <div>
                    <a href="${escapeHtml(subjPath)}/${escapeHtml(ch.id)}">NCERT Solutions (${ch.questionsCount || 0})</a> •
                    <a href="${escapeHtml(subjPath)}/${escapeHtml(ch.id)}/${notesSlug}">${isSumm ? 'Summary' : 'Notes &amp; Formulas'}</a>
                    ${ch.quizCount > 0 ? ` • <a href="${escapeHtml(subjPath)}/${escapeHtml(ch.id)}/quiz">Practice Quiz (${ch.quizCount} MCQs)</a>` : ''}
                  </div>
                </article>`
              )
              .join('')}
          </div>
          <section class="seo-faq-section">
            <h2>${medium === 'hi' ? `${escapeHtml(cls.name)} ${escapeHtml(subj.name)} — अक्सर पूछे जाने वाले प्रश्न` : `Frequently Asked Questions — ${escapeHtml(cls.name)} ${escapeHtml(subj.name)} NCERT Solutions`}</h2>
            <div class="faq-list">
              ${faqs
                .map(
                  (f) =>
                    `<details class="faq-item"><summary>${escapeHtml(f.question)}</summary><div class="faq-answer"><p>${escapeHtml(f.answer)}</p></div></details>`
                )
                .join('')}
            </div>
          </section>
        </div>
      `;

      const courseNode = {
        '@type': 'Course',
        '@id': `${SITE_URL}${subjPath}#course`,
        name: `NCERT Solutions for ${cls.name} ${subj.name}`,
        description: seoIntro,
        educationalLevel: cls.name,
        inLanguage: langCode,
        isAccessibleForFree: true,
        provider: { '@id': `${SITE_URL}/#organization` }
      };
      const chapterListNode = {
        '@type': 'ItemList',
        name: `${cls.name} ${subj.name} Chapter List`,
        itemListElement: subj.chapters.map((ch, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `Chapter ${ch.number}: ${ch.title} NCERT Solutions`,
          url: `${SITE_URL}${subjPath}/${ch.id}`
        }))
      };

      return {
        status: 200,
        html,
        schemas: [
          buildGraph({
            path: subjPath,
            type: 'CollectionPage',
            name: `NCERT Solutions for ${cls.name} ${subj.name} (${subj.book})`,
            description: seoIntro,
            inLanguage: langCode,
            crumbs: [
              { name: homeLabel, path: '/' },
              { name: cls.name, path: `/class/${cls.id}` },
              { name: subj.name, path: subjPath }
            ],
            extraNodes: [courseNode, chapterListNode, makeFaqNode(`${SITE_URL}${subjPath}`, faqs, langCode)]
          })
        ]
      };
    }

    const rawSubTab = parts[4] || 'solutions';
    if (parts.length > 5 || (parts[4] && rawSubTab !== 'notes' && rawSubTab !== 'summary' && rawSubTab !== 'quiz')) {
      return { status: 404, html: '<div class="container"><h1>Page Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };
    }
    const subTab = rawSubTab === 'summary' ? 'notes' : rawSubTab;

    const payload = db.getChapterPayload(parts[1], parts[2], parts[3], medium);
    if (!payload) return { status: 404, html: '<div class="container"><h1>Chapter Not Found</h1><p><a href="/">Back to Home</a></p></div>', schemas: [] };

    const { chapter: ch } = payload;
    const isSumm = isSummarySubject(subj);
    const notesSlug = chapterNotesSlug(subj);
    const baseChPath = `/class/${cls.id}/${subj.id}/${ch.id}`;
    const currentPath = subTab === 'solutions' ? baseChPath : subTab === 'notes' ? `${baseChPath}/${notesSlug}` : `${baseChPath}/${subTab}`;
    const chIdx = subj.chapters.findIndex((item) => item.id === ch.id);
    const prevCh = chIdx > 0 ? subj.chapters[chIdx - 1] : null;
    const nextCh = chIdx >= 0 && chIdx < subj.chapters.length - 1 ? subj.chapters[chIdx + 1] : null;
    const pagerSuffix = subTab === 'notes' ? `/${notesSlug}` : subTab === 'quiz' ? '/quiz' : '';

    const tabHeading =
      subTab === 'notes'
        ? isSumm
          ? `${cls.name} ${subj.name} Chapter ${ch.number} Summary: ${ch.title}`
          : `${cls.name} ${subj.name} Chapter ${ch.number} Notes: ${ch.title}`
        : subTab === 'quiz'
        ? `${cls.name} ${subj.name} Chapter ${ch.number} MCQ Quiz: ${ch.title}`
        : `NCERT Solutions for ${cls.name} ${subj.name} Chapter ${ch.number}: ${ch.title}`;

    const bodyHtml =
      subTab === 'notes'
        ? renderSsrNotes(ch, subj)
        : subTab === 'quiz'
        ? renderSsrQuiz(ch)
        : renderSsrSolutions(ch);

    const chapterDoubts = db.getDoubts({ classId: cls.id, subjectId: subj.id, chapterId: ch.id });
    const doubtsSsrHtml = renderSsrDoubtsListSection(chapterDoubts, `Student Doubts on Chapter ${ch.number}`);

    const html = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">${homeLabel}</a> / <a href="/class/${escapeHtml(cls.id)}">${escapeHtml(cls.name)}</a> / <a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}">${escapeHtml(subj.name)}</a> / <span>Chapter ${ch.number}: ${escapeHtml(ch.title)}</span>
        </nav>
        <article class="chapter-content-card">
          <div class="chapter-header">
            <div>
              <div class="tag-row"><span class="pill-tag primary">${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</span> <span class="pill-tag">Chapter ${ch.number}</span> <span class="pill-tag">${escapeHtml(subj.book)}</span></div>
              <h1>${escapeHtml(tabHeading)}</h1>
              <p class="chapter-subtitle">${escapeHtml(ch.summary)}</p>
            </div>
          </div>
          <div class="tabs-bar">
            <div class="tab-group">
              <a href="${escapeHtml(baseChPath)}" class="tab-btn${subTab === 'solutions' ? ' active' : ''}">NCERT Solutions (${(ch.questions || []).length})</a>
              <a href="${escapeHtml(baseChPath)}/${notesSlug}" class="tab-btn${subTab === 'notes' ? ' active' : ''}">${isSumm ? 'Summary' : 'Notes &amp; Formulas'}</a>
              <a href="${escapeHtml(baseChPath)}/quiz" class="tab-btn${subTab === 'quiz' ? ' active' : ''}">Practice Quiz (${(ch.quiz || []).length})</a>
            </div>
          </div>
          <div id="chapterTabPanel">${bodyHtml}</div>
          ${doubtsSsrHtml}
          <nav class="chapter-pager" aria-label="Chapter Navigation">
            ${prevCh ? `<a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(prevCh.id)}${pagerSuffix}" class="pager-btn">&larr; Ch ${prevCh.number}: ${escapeHtml(prevCh.title)}</a>` : `<a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}" class="pager-btn">All ${escapeHtml(subj.name)} Chapters</a>`}
            ${nextCh ? `<a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}/${escapeHtml(nextCh.id)}${pagerSuffix}" class="pager-btn">Ch ${nextCh.number}: ${escapeHtml(nextCh.title)} &rarr;</a>` : `<a href="/class/${escapeHtml(cls.id)}/${escapeHtml(subj.id)}" class="pager-btn">Back to ${escapeHtml(cls.name)} ${escapeHtml(subj.name)}</a>`}
          </nav>
        </article>
      </div>
    `;

    const crumbs = [
      { name: homeLabel, path: '/' },
      { name: cls.name, path: `/class/${cls.id}` },
      { name: subj.name, path: `/class/${cls.id}/${subj.id}` },
      { name: `Chapter ${ch.number}: ${ch.title}`, path: baseChPath }
    ];
    if (subTab === 'notes') crumbs.push({ name: isSumm ? 'Summary' : 'Notes', path: `${baseChPath}/${notesSlug}` });
    if (subTab === 'quiz') crumbs.push({ name: 'Practice Quiz', path: `${baseChPath}/quiz` });

    const firstImg = (ch.notes?.sections || []).find((s) => s.image?.src)?.image?.src;
    const chImageUrl = firstImg ? `${SITE_URL}${firstImg}` : DEFAULT_OG_IMAGE;

    const learningResourceNode = {
      '@type': ['LearningResource', 'Article'],
      '@id': `${SITE_URL}${currentPath}#article`,
      headline: tabHeading,
      description: ch.summary,
      educationalLevel: cls.name,
      learningResourceType: subTab === 'notes' ? (isSumm ? 'Chapter Summary' : 'Study Notes') : subTab === 'quiz' ? 'Practice Quiz' : 'NCERT Textbook Solutions',
      about: { '@type': 'Thing', name: `${cls.name} ${subj.name} — ${ch.title}` },
      isPartOf: { '@type': 'Book', name: subj.book },
      inLanguage: langCode,
      datePublished: '2026-01-15',
      dateModified: getLastMod(),
      image: chImageUrl,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@id': `${SITE_URL}${currentPath}#webpage` }
    };

    const extraNodes = [learningResourceNode];
    const answeredChapterDoubts = chapterDoubts
      .filter((d) => d.acceptedAnswer && d.acceptedAnswer.answerText)
      .map((d) => ({
        id: `doubt-${d.id}`,
        question: d.title,
        answer: d.acceptedAnswer.answerText
      }));

    if (subTab === 'solutions' && ((ch.questions || []).length || answeredChapterDoubts.length)) {
      const qaItems = [
        ...(ch.questions || [])
          .map((q) => ({
            id: q.id,
            question: q.question,
            answer: buildQuestionAnswerSchemaText(q)
          }))
          .filter((item) => item.question && item.answer),
        ...answeredChapterDoubts
      ];
      const faq = makeFaqNode(`${SITE_URL}${currentPath}`, qaItems, langCode);
      if (faq) extraNodes.push(faq);
    } else if (subTab === 'notes') {
      const reviseFaqs = (ch.notes?.sections || [])
        .filter((s) => s.reviseBox?.question && s.reviseBox?.answer)
        .map((s, idx) => ({ id: `revise-${idx + 1}`, question: s.reviseBox.question, answer: s.reviseBox.answer }));
      const faq = makeFaqNode(`${SITE_URL}${currentPath}`, reviseFaqs, langCode);
      if (faq) extraNodes.push(faq);
    } else if (subTab === 'quiz' && (ch.quiz || []).length) {
      const quizFaqs = ch.quiz.map((item, idx) => ({
        id: `quiz-${idx + 1}`,
        question: item.q,
        answer: `${item.options?.[item.correct] || ''}${item.explanation ? ` — ${item.explanation}` : ''}`
      }));
      const faq = makeFaqNode(`${SITE_URL}${currentPath}`, quizFaqs, langCode);
      if (faq) extraNodes.push(faq);
    }

    return {
      status: 200,
      html,
      schemas: [
        buildGraph({
          path: currentPath,
          name: tabHeading,
          description: ch.summary,
          inLanguage: langCode,
          image: chImageUrl,
          crumbs,
          extraNodes
        })
      ]
    };
  }

  return {
    status: 404,
    html: '<div class="container"><h1>Page Not Found</h1><p><a href="/">Return to School Learners Home</a></p></div>',
    schemas: []
  };
}

module.exports = { buildSsrView };
