export const CLASS_META_HI = {
  '6': {
    name: 'कक्षा 6',
    shortLabel: '6वीं',
    tagline: 'माध्यमिक स्तर की मजबूत नींव: संख्याएँ, मूल विज्ञान, भारत और उसके आगे का समाज एवं भाषाएँ।'
  },
  '7': {
    name: 'कक्षा 7',
    shortLabel: '7वीं',
    tagline: 'मूल अवधारणाओं का विस्तार: पूर्णांक, बीजगणित, ऊष्मा, अम्ल-क्षार और मध्यकालीन भारतीय इतिहास।'
  },
  '8': {
    name: 'कक्षा 8',
    shortLabel: '8वीं',
    tagline: 'हाई स्कूल की तैयारी: रैखिक समीकरण, क्षेत्रमिति, बल एवं दाब, और आधुनिक इतिहास।'
  },
  '9': {
    name: 'कक्षा 9',
    shortLabel: '9वीं',
    tagline: 'बोर्ड की नींव: बहुपद, यूक्लिड ज्यामिति, गति के नियम, परमाणु और समकालीन विश्व।'
  },
  '10': {
    name: 'कक्षा 10',
    shortLabel: '10वीं',
    tagline: 'CBSE बोर्ड परीक्षा में उत्कृष्टता: द्विघात समीकरण, त्रिकोणमिति, विद्युत, कार्बन यौगिक और अर्थशास्त्र।'
  }
};

export const SUBJECT_META_HI = {
  maths: {
    name: 'गणित',
    description: 'स्पष्ट चरण-दर-चरण हल, प्रमेय, सूत्र और बोर्ड परीक्षा अभ्यास प्रश्न।'
  },
  science: {
    name: 'विज्ञान',
    description: 'भौतिकी, रसायन और जीव विज्ञान के प्रयोग, अवधारणाएँ और प्रश्न-उत्तर।'
  },
  social: {
    name: 'सामाजिक विज्ञान',
    description: 'इतिहास, भूगोल, नागरिक शास्त्र और अर्थशास्त्र की संपूर्ण NCERT तैयारी।'
  },
  history: {
    name: 'इतिहास',
    description: 'भारत और समकालीन विश्व पर आधारित NCERT इतिहास के अध्याय व प्रश्न-उत्तर।'
  },
  geography: {
    name: 'भूगोल',
    description: 'समकालीन भारत: संसाधन, जलवायु, कृषि, उद्योग और जीवन रेखाएँ।'
  },
  civics: {
    name: 'नागरिक शास्त्र',
    description: 'लोकतांत्रिक राजनीति: संविधान, सत्ता की साझेदारी, संघवाद और लोकतंत्र।'
  },
  economics: {
    name: 'अर्थशास्त्र',
    description: 'आर्थिक विकास की समझ: क्षेत्रक, मुद्रा और साख, वैश्वीकरण व उपभोक्ता अधिकार।'
  },
  english: {
    name: 'अंग्रेजी',
    description: 'NCERT अंग्रेजी गद्य, कविता, मुख्य संदेश, प्रश्न-उत्तर और व्याकरण।'
  },
  hindi: {
    name: 'हिंदी',
    description: 'NCERT हिंदी गद्य, काव्य, भावार्थ, मुख्य प्रश्न-उत्तर और भाषा अभ्यास।'
  }
};

export const SUBJECT_OVERRIDES_HI = {
  '6/social': {
    name: 'सामाजिक विज्ञान',
    book: 'समाज का अध्ययन: भारत और उसके आगे (कक्षा 6 • 14 अध्याय)',
    description: 'भूगोल, इतिहास, सांस्कृतिक जड़ें, शासन और अर्थशास्त्र पर आधारित NCERT कक्षा 6 सामाजिक विज्ञान के सभी 14 अध्याय।'
  },
  '6/science': {
    name: 'विज्ञान',
    book: 'जिज्ञासा: NCERT कक्षा 6 विज्ञान (12 अध्याय)',
    description: 'NCERT कक्षा 6 विज्ञान पाठ्यपुस्तक "जिज्ञासा" के सभी 12 अध्यायों के संपूर्ण हल, चित्रों सहित नोट्स और अभ्यास क्विज़।'
  },
  '6/english': {
    name: 'अंग्रेजी',
    book: 'पूर्वी (Poorvi): NCERT कक्षा 6 अंग्रेजी (16 अध्याय)',
    description: 'NCERT कक्षा 6 अंग्रेजी पाठ्यपुस्तक "पूर्वी" (Poorvi) के सभी 16 अध्यायों के प्रश्न-उत्तर, सारांश (Summary) और अभ्यास MCQ क्विज़।'
  }
};

export function localizeClass(cls, medium = 'en') {
  if (!cls || medium !== 'hi') return cls;
  const hi = CLASS_META_HI[cls.id];
  if (!hi) return cls;
  return {
    ...cls,
    name: hi.name,
    shortLabel: hi.shortLabel,
    tagline: hi.tagline
  };
}

export function localizeSubject(classId, subj, medium = 'en') {
  if (!subj || medium !== 'hi') return subj;
  const override = SUBJECT_OVERRIDES_HI[`${classId}/${subj.id}`];
  const generic = SUBJECT_META_HI[subj.id];
  return {
    ...subj,
    name: override?.name || generic?.name || subj.name,
    book: override?.book || subj.book,
    description: override?.description || generic?.description || subj.description
  };
}

export function applyChapterTranslation(ch, chHi, medium = 'en') {
  if (!ch || medium !== 'hi') {
    return { ...ch, isTranslated: true };
  }
  if (!chHi) {
    return { ...ch, isTranslated: false };
  }

  const hiQMap = new Map((chHi.questions || []).map((q) => [q.id, q]));
  const localizedQuestions = (ch.questions || []).map((q) => {
    const qHi = hiQMap.get(q.id);
    if (!qHi) return q;
    return {
      ...q,
      exercise: qHi.exercise || q.exercise,
      question: qHi.question || q.question,
      concept: qHi.concept ?? q.concept,
      steps: qHi.steps || q.steps,
      parts: qHi.parts || q.parts,
      trueFalse: qHi.trueFalse || q.trueFalse,
      conclusionLabel: qHi.conclusionLabel || q.conclusionLabel,
      answer: qHi.answer || q.answer
    };
  });

  const localizedQuiz = Array.isArray(chHi.quiz) && chHi.quiz.length ? chHi.quiz : ch.quiz;

  return {
    ...ch,
    title: chHi.title || ch.title,
    summary: chHi.summary || ch.summary,
    formulas: chHi.formulas || ch.formulas,
    notes: chHi.notes || ch.notes || null,
    questions: localizedQuestions,
    quiz: localizedQuiz,
    isTranslated: true
  };
}
