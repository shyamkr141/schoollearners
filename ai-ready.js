const SITE_URL = 'https://schoollearners.in';

const MCP_TOOLS = [
  {
    name: 'list_classes_and_subjects',
    description: 'List all CBSE classes (Class 6 to 10) and NCERT subjects available on School Learners.',
    inputSchema: {
      type: 'object',
      properties: {
        medium: { type: 'string', enum: ['en', 'hi'], default: 'en' }
      }
    }
  },
  {
    name: 'search_ncert',
    description: 'Search CBSE Class 6 to 10 NCERT chapters, questions, and answers.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Topic, chapter title, or question keywords' },
        classId: { type: 'string', enum: ['all', '6', '7', '8', '9', '10'], default: 'all' },
        medium: { type: 'string', enum: ['en', 'hi'], default: 'en' }
      },
      required: ['query']
    }
  },
  {
    name: 'get_chapter_solutions',
    description: 'Fetch full NCERT solutions, notes/summary, and quiz MCQs for a CBSE class, subject, and chapter.',
    inputSchema: {
      type: 'object',
      properties: {
        classId: { type: 'string', enum: ['6', '7', '8', '9', '10'] },
        subjectId: { type: 'string', description: 'maths, science, social, english, hindi, history, geography, civics, economics' },
        chapterId: { type: 'string', description: 'Chapter ID such as ch1, ch2' },
        medium: { type: 'string', enum: ['en', 'hi'], default: 'en' }
      },
      required: ['classId', 'subjectId', 'chapterId']
    }
  }
];

function buildMcpServerCard() {
  return {
    $schema: 'https://modelcontextprotocol.io/schemas/server-card/v1.0',
    version: '1.0',
    protocolVersion: '2025-06-18',
    name: 'schoollearners-mcp',
    description:
      'Read-only MCP server for School Learners (schoollearners.in) providing CBSE Class 6 to 10 NCERT Solutions, chapter revision notes, English & Hindi summaries, practice quizzes, and student Q&A.',
    endpoint: `${SITE_URL}/mcp`,
    serverInfo: {
      name: 'schoollearners-mcp',
      title: 'School Learners CBSE & NCERT MCP Server',
      version: '1.0.0'
    },
    iconUrl: `${SITE_URL}/images/logo.jpg`,
    transport: {
      type: 'streamable-http',
      url: `${SITE_URL}/mcp`
    },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false }
    },
    tools: MCP_TOOLS
  };
}

function handleMcpRpcRequest(rpc, db) {
  const id = rpc?.id ?? null;
  const method = rpc?.method || '';
  const params = rpc?.params || {};

  if (method === 'initialize') {
    return {
      statusCode: 200,
      payload: {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-06-18',
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'schoollearners-mcp', version: '1.0.0' }
        }
      }
    };
  }

  if (method === 'notifications/initialized' || method === 'ping') {
    return { statusCode: 200, payload: { jsonrpc: '2.0', id, result: {} } };
  }

  if (method === 'tools/list') {
    return { statusCode: 200, payload: { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } } };
  }

  if (method === 'tools/call') {
    const toolName = params.name;
    const args = params.arguments || {};
    const med = args.medium === 'hi' ? 'hi' : 'en';

    if (toolName === 'list_classes_and_subjects') {
      const cat = db.getCatalogPayload(med);
      const summary = cat.classes.map((c) => ({
        classId: c.id,
        name: c.name,
        url: `${SITE_URL}/class/${c.id}`,
        subjects: c.subjects.map((s) => ({
          subjectId: s.id,
          name: s.name,
          book: s.book,
          chaptersCount: s.chapters.length,
          url: `${SITE_URL}/class/${c.id}/${s.id}`
        }))
      }));
      return {
        statusCode: 200,
        payload: {
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }] }
        }
      };
    }

    if (toolName === 'search_ncert') {
      const results = db.searchContent(args.query || '', args.classId || 'all', med);
      return {
        statusCode: 200,
        payload: {
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(results, null, 2) }] }
        }
      };
    }

    if (toolName === 'get_chapter_solutions') {
      const chData = db.getChapterPayload(args.classId, args.subjectId, args.chapterId, med);
      if (!chData) {
        return {
          statusCode: 200,
          payload: {
            jsonrpc: '2.0',
            id,
            result: { isError: true, content: [{ type: 'text', text: 'Chapter not found.' }] }
          }
        };
      }
      return {
        statusCode: 200,
        payload: {
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(chData, null, 2) }] }
        }
      };
    }

    return {
      statusCode: 400,
      payload: { jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${toolName}` } }
    };
  }

  return {
    statusCode: 400,
    payload: { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }
  };
}

function buildLlmsTxt(db) {
  const catalog = db.getCatalogPayload('en');
  const stats = db.getStatus();
  const lines = [
    '# School Learners',
    '',
    `> Free CBSE & NCERT study portal for Class 6 to 10 (${stats.classesCount} classes, ${stats.subjectsCount} subjects, ${stats.chaptersCount} chapters, ${stats.questionsCount}+ solved Q&As) in English and Hindi Medium.`,
    '',
    `- Website: ${SITE_URL}/`,
    `- Contact Email: schoollearners07@gmail.com`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- MCP Server Card: ${SITE_URL}/.well-known/mcp/server-card.json`,
    `- Content Signal: search=yes, ai-input=yes, ai-train=no`,
    '',
    '## Core Study Hubs',
    `- [NCERT Solutions Hub (Class 10 to 6)](${SITE_URL}/resource/solutions): Step-by-step exercise & in-text textbook solutions.`,
    `- [Revision Notes & Summaries](${SITE_URL}/resource/notes): Chapter notes, formulas, and English/Hindi summaries.`,
    `- [Practice MCQs & Quizzes](${SITE_URL}/resource/quiz): CBSE-pattern chapter objective tests.`,
    `- [Class 10 Previous Year Question Papers (2022-2026)](${SITE_URL}/class/10/pyq): Official CBSE board question papers.`,
    `- [Ask a Doubt & Student Q&A](${SITE_URL}/doubts): Community & teacher answers for student doubts.`,
    `- [Complete HTML Sitemap](${SITE_URL}/sitemap): All ${stats.chaptersCount}+ chapter links.`,
    '',
    '## CBSE Classes & Subjects'
  ];

  for (const cls of catalog.classes) {
    lines.push(`### ${cls.name} (${SITE_URL}/class/${cls.id})`);
    for (const subj of cls.subjects) {
      lines.push(`- [${cls.name} ${subj.name} — ${subj.book}](${SITE_URL}/class/${cls.id}/${subj.id}) (${subj.chapters.length} chapters)`);
    }
    lines.push('');
  }

  lines.push('## Info & Policy');
  lines.push(`- [About School Learners](${SITE_URL}/about)`);
  lines.push(`- [Contact Us](${SITE_URL}/contact)`);
  lines.push(`- [Privacy Policy](${SITE_URL}/privacy-policy)`);
  lines.push('');

  return lines.join('\n');
}

function cleanMd(str) {
  return String(str || '').replace(/\s+/g, ' ').trim();
}

function renderMarkdownView(cleanPath, db, medium = 'en') {
  const parts = cleanPath.split('/').filter(Boolean);
  const catalog = db.getCatalogPayload(medium);

  if (cleanPath === '/' || cleanPath === '/index.html') {
    const stats = db.getStatus();
    const lines = [
      '# NCERT Solutions for Class 6 to 10 | School Learners',
      '',
      `> Free step-by-step NCERT Solutions, chapter summaries, revision notes, key formulas, and MCQs across ${stats.classesCount} classes, ${stats.subjectsCount} subjects, ${stats.chaptersCount} chapters, and ${stats.questionsCount}+ Q&As.`,
      '',
      `- Canonical URL: ${SITE_URL}/`,
      `- Contact: schoollearners07@gmail.com`,
      `- Ask a Doubt: ${SITE_URL}/doubts`,
      `- Class 10 CBSE PYQs: ${SITE_URL}/class/10/pyq`,
      '',
      '## Classes & Subjects'
    ];
    for (const cls of catalog.classes) {
      lines.push(`### [${cls.name}](${SITE_URL}/class/${cls.id})`);
      for (const s of cls.subjects) {
        lines.push(`- [${cls.name} ${s.name}](${SITE_URL}/class/${cls.id}/${s.id}) (${s.chapters.length} chapters)`);
      }
      lines.push('');
    }
    return { status: 200, markdown: lines.join('\n') };
  }

  if (cleanPath === '/about' || cleanPath === '/contact' || cleanPath === '/privacy-policy') {
    const titles = {
      '/about': 'About School Learners',
      '/contact': 'Contact School Learners',
      '/privacy-policy': 'Privacy Policy — School Learners'
    };
    const bodies = {
      '/about': 'School Learners (schoollearners.in) provides free CBSE & NCERT solutions, revision notes, chapter summaries, and practice MCQs for Class 6 to 10 in English and Hindi Medium.',
      '/contact': 'Contact School Learners via email at schoollearners07@gmail.com or submit feedback at https://schoollearners.in/contact.',
      '/privacy-policy': 'School Learners requires zero login, saves study progress locally in your browser, and protects student privacy.'
    };
    return {
      status: 200,
      markdown: `# ${titles[cleanPath]}\n\n${bodies[cleanPath]}\n\n- URL: ${SITE_URL}${cleanPath}\n- Contact: schoollearners07@gmail.com\n`
    };
  }

  if (cleanPath === '/doubts') {
    const doubts = db.getDoubts({ limit: 50 });
    const lines = [
      '# Ask a Doubt — CBSE Student Q&A',
      '',
      `Total questions: ${doubts.length}`,
      ''
    ];
    for (const d of doubts) {
      lines.push(`## [${d.title}](${SITE_URL}/doubts/${d.slug})`);
      lines.push(`Asked by ${d.studentName} • Answers: ${d.answerCount}`);
      if (d.acceptedAnswer) lines.push(`> **Answer:** ${cleanMd(d.acceptedAnswer.answerText)}`);
      lines.push('');
    }
    return { status: 200, markdown: lines.join('\n') };
  }

  if (cleanPath.startsWith('/doubts/')) {
    const doubt = db.getDoubtByIdOrSlug(cleanPath.replace('/doubts/', ''));
    if (!doubt) return { status: 404, markdown: '# 404 Question Not Found\n\nThe requested doubt could not be found.\n' };
    const lines = [
      `# ${doubt.title}`,
      '',
      `Asked by **${doubt.studentName}** (${(doubt.createdAt || '').slice(0, 10)})`,
      ''
    ];
    if (doubt.details) lines.push(doubt.details, '');
    lines.push(`## Answers (${(doubt.answers || []).length})`, '');
    for (const a of doubt.answers || []) {
      lines.push(`- **${a.authorName}** (${a.authorRole}): ${a.answerText}`);
    }
    return { status: 200, markdown: lines.join('\n') };
  }

  if (parts[0] === 'class' && parts[1]) {
    const cls = catalog.classes.find((c) => c.id === parts[1]);
    if (!cls) return { status: 404, markdown: '# 404 Class Not Found\n' };

    if (parts.length === 2) {
      const lines = [`# ${cls.name} NCERT Solutions`, '', cls.tagline || '', ''];
      for (const s of cls.subjects) {
        lines.push(`## [${cls.name} ${s.name}](${SITE_URL}/class/${cls.id}/${s.id}) — ${s.book}`);
        for (const ch of s.chapters) {
          lines.push(`- [Chapter ${ch.number}: ${ch.title}](${SITE_URL}/class/${cls.id}/${s.id}/${ch.id})`);
        }
        lines.push('');
      }
      return { status: 200, markdown: lines.join('\n') };
    }

    if (parts[1] === '10' && parts[2] === 'pyq' && parts.length === 3) {
      return {
        status: 200,
        markdown: `# CBSE Class 10 Previous Year Question Papers (2022-2026)\n\nOfficial CBSE Class 10 Board & Compartment question papers sourced from cbse.gov.in.\n\n- URL: ${SITE_URL}/class/10/pyq\n`
      };
    }

    const subj = cls.subjects.find((s) => s.id === parts[2]);
    if (!subj) return { status: 404, markdown: '# 404 Subject Not Found\n' };

    if (parts.length === 3) {
      const lines = [`# NCERT Solutions for ${cls.name} ${subj.name} (${subj.book})`, '', subj.description || '', ''];
      for (const ch of subj.chapters) {
        lines.push(`- [Chapter ${ch.number}: ${ch.title}](${SITE_URL}/class/${cls.id}/${subj.id}/${ch.id}) — ${ch.summary}`);
      }
      return { status: 200, markdown: lines.join('\n') };
    }

    const payload = db.getChapterPayload(parts[1], parts[2], parts[3], medium);
    if (!payload) return { status: 404, markdown: '# 404 Chapter Not Found\n' };
    const ch = payload.chapter;
    const lines = [
      `# ${cls.name} ${subj.name} Chapter ${ch.number}: ${ch.title}`,
      '',
      ch.summary || '',
      '',
      '## NCERT Solutions',
      ''
    ];
    for (let i = 0; i < (ch.questions || []).length; i++) {
      const q = ch.questions[i];
      lines.push(`### Q${i + 1}. ${cleanMd(q.question)}`);
      if (q.answer) lines.push(`**Answer:** ${cleanMd(q.answer)}`);
      lines.push('');
    }
    return { status: 200, markdown: lines.join('\n') };
  }

  return { status: 404, markdown: '# 404 Page Not Found\n\nReturn to [School Learners](https://schoollearners.in/).\n' };
}

const INDEXNOW_KEY = 'sl2026schoollearnersindexnow';

function xmlEsc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildRssFeedXml(db) {
  const catalog = db.getCatalogPayload('en');
  const doubts = db.getDoubts({ limit: 30 });
  const nowRfc = new Date().toUTCString();
  const items = [];

  items.push({
    title: 'NCERT Solutions for Class 6 to 10 (All Subjects 2026-27)',
    link: `${SITE_URL}/`,
    desc: 'Free step-by-step NCERT Solutions, illustrated revision notes, summaries, and practice MCQs in English and Hindi Medium.',
    pubDate: nowRfc
  });

  items.push({
    title: 'CBSE Class 10 Previous Year Question Papers (2022-2026) PDF',
    link: `${SITE_URL}/class/10/pyq`,
    desc: 'Download official CBSE Class 10 Main Board, Second Board and Compartment question papers from cbse.gov.in.',
    pubDate: nowRfc
  });

  items.push({
    title: 'Ask a Doubt — Class 6 to 10 CBSE Student Q&A',
    link: `${SITE_URL}/doubts`,
    desc: 'Ask CBSE NCERT homework doubts by text or photo upload and read peer & teacher answers.',
    pubDate: nowRfc
  });

  for (const d of doubts) {
    items.push({
      title: d.title,
      link: `${SITE_URL}/doubts/${d.slug}`,
      desc: d.acceptedAnswer?.answerText || d.details || `Student doubt asked by ${d.studentName}`,
      pubDate: d.createdAt ? new Date(d.createdAt).toUTCString() : nowRfc
    });
  }

  for (const c of catalog.classes) {
    items.push({
      title: `${c.name} NCERT Solutions, Notes & Quizzes`,
      link: `${SITE_URL}/class/${c.id}`,
      desc: c.tagline,
      pubDate: nowRfc
    });
    for (const s of c.subjects) {
      items.push({
        title: `NCERT Solutions for ${c.name} ${s.name} (${s.book})`,
        link: `${SITE_URL}/class/${c.id}/${s.id}`,
        desc: s.description,
        pubDate: nowRfc
      });
    }
  }

  for (const f of catalog.featured || []) {
    items.push({
      title: `${f.cls.name} ${f.subj.name} Chapter ${f.ch.number}: ${f.ch.title}`,
      link: `${SITE_URL}/class/${f.cls.id}/${f.subj.id}/${f.ch.id}`,
      desc: f.ch.summary,
      pubDate: nowRfc
    });
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>School Learners — CBSE Class 6 to 10 NCERT Solutions &amp; Q&amp;A</title>',
    `    <link>${SITE_URL}/</link>`,
    `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Latest CBSE Class 6 to 10 NCERT Solutions, revision notes, summaries, PYQs, and student doubts.</description>',
    '    <language>en-in</language>',
    `    <lastBuildDate>${nowRfc}</lastBuildDate>`,
    ...items.slice(0, 100).map(
      (it) =>
        `    <item>\n      <title>${xmlEsc(it.title)}</title>\n      <link>${xmlEsc(it.link)}</link>\n      <guid isPermaLink="true">${xmlEsc(it.link)}</guid>\n      <pubDate>${xmlEsc(it.pubDate)}</pubDate>\n      <description>${xmlEsc(it.desc)}</description>\n    </item>`
    ),
    '  </channel>',
    '</rss>',
    ''
  ].join('\n');
}

async function submitUrlsToIndexNow(urlList = []) {
  const cleanUrls = [...new Set(urlList.filter((u) => typeof u === 'string' && u.startsWith(SITE_URL)))];
  if (!cleanUrls.length) return { ok: false, submitted: 0, status: 0, message: 'No valid URLs' };
  const body = JSON.stringify({
    host: 'schoollearners.in',
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: cleanUrls.slice(0, 10000)
  });
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body
  });
  const text = await res.text().catch(() => '');
  return {
    ok: res.status === 200 || res.status === 202,
    status: res.status,
    submitted: Math.min(cleanUrls.length, 10000),
    message: text || (res.ok ? 'Accepted by IndexNow (Bing, Yandex, ChatGPT Search)' : `HTTP ${res.status}`)
  };
}

module.exports = {
  INDEXNOW_KEY,
  buildMcpServerCard,
  handleMcpRpcRequest,
  buildLlmsTxt,
  renderMarkdownView,
  buildRssFeedXml,
  submitUrlsToIndexNow
};
