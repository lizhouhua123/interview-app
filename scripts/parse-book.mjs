// 解析《世界500强企业面试全真题》markdown 为结构化 JSON
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BOOK_PATH = path.resolve(__dirname, '../book.md');
const OUT_PATH = path.resolve(__dirname, '../src/data/book.json');

const raw = fs.readFileSync(BOOK_PATH, 'utf-8');
// 统一换行
const lines = raw.replace(/\r\n/g, '\n').split('\n');

// 章节边界（基于正文标记，跳过目录区。正文从约 line 280 开始）
const CHAPTER_RANGES = [
  { id: 1, title: '基本素质', start: '员工基本素质全真题', end: '员工智商测试全真题' },
  { id: 2, title: '智商测试', start: '员工智商测试全真题', end: '员工工作能力全真题' },
  { id: 3, title: '工作能力', start: '员工工作能力全真题', end: '分类面试全真题' },
  { id: 4, title: '分类面试', start: '分类面试全真题', end: '职位面试全真题' },
  { id: 5, title: '职位面试', start: '职位面试全真题', end: '面试全程解析' },
  { id: 6, title: '名企面试解析', start: '面试全程解析', end: null },
];
// 正文内容从该行之后开始查找，跳过目录(CONTENTS)区
const BODY_START = 279;

function findLine(marker, from = BODY_START) {
  for (let i = from; i < lines.length; i++) {
    if (lines[i].includes(marker)) return i;
  }
  return -1;
}

// 去除 markdown 标记、HTML 标签、Markdown图片链接、多余空白
function clean(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ') // markdown 图片 ![alt](url)
    .replace(/!\[[^\]]*\]\s*:[^)\n]*/g, ' ') // 残留图片语法
    .replace(/<[^>]+>/g, ' ') // HTML 标签
    .replace(/^#+\s*/, '')
    .replace(/^[•·\-■◆□●•●\-]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// 提取章节正文区间
function getChapterRange(ch) {
  const startIdx = findLine(ch.start, BODY_START);
  if (startIdx === -1) return null;
  let endIdx = lines.length;
  if (ch.end) {
    const ei = findLine(ch.end, startIdx + 1);
    if (ei !== -1) endIdx = ei;
  }
  return { start: startIdx, end: endIdx };
}

// 解析第1-5章的标准 Q&A 结构
// 小节标题形如: "# 1. 说明人品的全真题" / "## 2. 说明责任的全真题"
// 题目形如: "例题 1: xxx" / "## 例题 2: xxx" / "例题1: xxx"
// 答案: "## 回答案例" 后到下一个 ## 之间
// 点评: "## 试题点评" 后到下一个 ## 之间
function parseQAChapter(range, chapterId) {
  const sections = [];
  const questions = [];
  let currentSection = null;
  let currentQuestion = null;
  let buffer = [];
  let bufferType = null; // 'answer' | 'comment' | 'question'

  const flushBuffer = () => {
    if (!currentQuestion || !bufferType) { buffer = []; return; }
    const text = buffer.join('\n').trim();
    if (bufferType === 'answer') currentQuestion.answer = text;
    else if (bufferType === 'comment') currentQuestion.comment = text;
    else if (bufferType === 'question') {
      // 题目补充内容
      if (text) currentQuestion.text += '\n' + text;
    }
    buffer = [];
    bufferType = null;
  };

  // 小节标题匹配: 行首 # 后跟 "数字. 标题"
  const sectionRe = /^#{1,2}\s*\d+[\.、]\s*(.+全真题|.+能力|.+职位|.+经验|.+背景|.+理解|.+优点|.+失败|.+规划)/;
  // 题目匹配: "例题 N: xxx" 或 "题 N: xxx"
  const qRe = /^#{0,3}\s*(?:例\s*题|题)\s*\d+\s*[:：．\.]\s*(.+)/;
  const answerRe = /^#{1,3}\s*回答案例/;
  const commentRe = /^#{1,3}\s*[*■]?\s*试题点评/;
  // 智商测试章节的参考答案
  const refAnswerRe = /^#{1,3}\s*(?:参考答案|答案解析|■\s*答案解析)/;
  const exampleParseRe = /^#{1,3}\s*例题解析/;

  for (let i = range.start; i < range.end; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // 跳过空行标记与页眉
    if (/^500\s*强企业面试全真题\s*$/.test(trimmed)) continue;

    const secMatch = trimmed.match(sectionRe);
    if (secMatch) {
      flushBuffer();
      currentSection = { title: clean(secMatch[1]), intro: '' };
      sections.push(currentSection);
      // 收集小节简介（题目前的段落）
      let introLines = [];
      for (let j = i + 1; j < range.end; j++) {
        const tl = lines[j].trim();
        if (!tl) continue;
        if (qRe.test(tl) || sectionRe.test(tl) || answerRe.test(tl) || commentRe.test(tl) || refAnswerRe.test(tl) || exampleParseRe.test(tl)) break;
        if (/^#{1,3}/.test(tl) && !qRe.test(tl)) break;
        introLines.push(tl);
      }
      currentSection.intro = introLines.join(' ').replace(/\s+/g, ' ').trim();
      continue;
    }

    const qMatch = trimmed.match(qRe);
    if (qMatch) {
      flushBuffer();
      currentQuestion = {
        id: `q${chapterId}_${questions.length + 1}`,
        chapterId,
        section: currentSection ? currentSection.title : '',
        text: clean(qMatch[1]),
        answer: '',
        comment: '',
      };
      questions.push(currentQuestion);
      // 收集题目后续内容直到遇到 ## 标记
      buffer = [];
      bufferType = 'question';
      continue;
    }

    if (answerRe.test(trimmed) || refAnswerRe.test(trimmed)) {
      flushBuffer();
      buffer = [];
      bufferType = 'answer';
      continue;
    }

    if (commentRe.test(trimmed)) {
      flushBuffer();
      buffer = [];
      bufferType = 'comment';
      continue;
    }

    if (exampleParseRe.test(trimmed)) {
      flushBuffer();
      buffer = [];
      bufferType = 'comment';
      continue;
    }

    // 遇到新的 ## 标题（非上述类型）时结束当前 buffer
    if (/^#{1,3}\s/.test(trimmed) && bufferType) {
      flushBuffer();
      continue;
    }

    if (bufferType) {
      buffer.push(trimmed);
    }
  }
  flushBuffer();

  // 清理题目文本与答案
  questions.forEach(q => {
    q.text = q.text.replace(/!\[[^\]]*\]\([^)]+\)/g, ' ').replace(/!\[[^\]]*\]\s*:[^)\n]*/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    q.answer = q.answer.replace(/!\[[^\]]*\]\([^)]+\)/g, ' ').replace(/!\[[^\]]*\]\s*:[^)\n]*/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    q.comment = q.comment.replace(/!\[[^\]]*\]\([^)]+\)/g, ' ').replace(/!\[[^\]]*\]\s*:[^)\n]*/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  });

  // 过滤掉文本过短的噪音题目，保留有实质内容的题目（即使无答案也保留）
  const valid = questions.filter(q => q.text && q.text.length > 4);
  // 为无答案题目填充占位提示
  valid.forEach(q => {
    if (!q.answer && !q.comment) q.answer = '（参考答案请查阅原书对应章节）';
  });

  return { sections, questions: valid };
}

// 解析第6章：名企面试解析（文章式 + 经典题）
function parseChapter6(range) {
  const companies = [];
  let current = null;
  let buffer = [];
  let bufferType = null;

  const flush = () => {
    if (!current || !bufferType) { buffer = []; return; }
    const text = buffer.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (!text) { buffer = []; bufferType = null; return; }
    if (bufferType === 'intro') current.intro += (current.intro ? '\n\n' : '') + text;
    else if (bufferType === 'tips') current.tips.push(text);
    else if (bufferType === 'flow') current.flow += (current.flow ? '\n\n' : '') + text;
    else if (bufferType === 'qa') {
      // 经典面试题：尝试拆分为题目+答案
      current.questions.push({ text, answer: '', comment: '' });
    }
    buffer = [];
    bufferType = null;
  };

  // 公司标题: "# 微软公司面试全程解析" / "## 6. 沃尔玛面试全程解析"
  const companyRe = /^#{1,2}\s*(?:\d+[\.、]\s*)?([\u4e00-\u9fa5A-Za-z0-9·]+(?:公司)?\s*面试全程解析)/;
  const subRe = /^#{2,3}\s+(.+)$/;
  const tipKeywords = /贴心提示|支招|注意事项|贴士/;
  const flowKeywords = /面试.*流程|招聘.*流程|面试特点|招聘特点|招聘人才|招聘.*标准|人才标准|简介|企业文化|招聘员工.*条件/;
  const qaKeywords = /经典面试题|经典面试例题|面试例题|经典题|面试题|笔试经典题|电话面试|直接面试|经典面试问题|极有可能出现的问题|核心问题|英语面试例题|二面经典|三面经典|一面经典|考察.*例题/;

  for (let i = range.start; i < range.end; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) { if (bufferType) buffer.push(''); continue; }
    if (/^500\s*强企业面试全真题\s*$/.test(trimmed)) continue;

    const cMatch = trimmed.match(companyRe);
    if (cMatch) {
      flush();
      current = {
        id: `c${companies.length + 1}`,
        name: clean(cMatch[1]).replace(/面试全程解析/, '').trim(),
        title: clean(cMatch[1]),
        intro: '',
        flow: '',
        tips: [],
        questions: [],
      };
      companies.push(current);
      buffer = [];
      bufferType = 'intro';
      continue;
    }

    if (!current) continue;

    const sm = trimmed.match(subRe);
    if (sm) {
      flush();
      const heading = clean(sm[1]);
      if (tipKeywords.test(heading)) { bufferType = 'tips'; }
      else if (flowKeywords.test(heading)) { bufferType = 'flow'; }
      else if (qaKeywords.test(heading)) { bufferType = 'qa'; }
      else { bufferType = 'intro'; buffer.push(`【${heading}】`); }
      continue;
    }

    if (bufferType) buffer.push(trimmed);
  }
  flush();

  // 将企业经典题转化为题目
  const questions = [];
  companies.forEach(c => {
    c.questions.forEach((q, idx) => {
      questions.push({
        id: `q6_${c.name}_${idx + 1}`,
        chapterId: 6,
        section: c.name,
        text: q.text,
        answer: q.answer,
        comment: q.comment || `来源：${c.name}面试`,
      });
    });
  });

  return { companies, questions };
}

// 主流程
function main() {
  const book = { chapters: [], questions: [], tips: [] };

  for (const ch of CHAPTER_RANGES) {
    const range = getChapterRange(ch);
    if (!range) { console.warn(`章节未找到: ${ch.title}`); continue; }
    if (ch.id === 6) {
      const { companies, questions } = parseChapter6(range);
      book.chapters.push({ id: ch.id, title: ch.title, sections: companies.map(c => ({ title: c.name, intro: c.intro })), companies });
      book.questions.push(...questions);
      // 企业 tips 转为技巧卡片
      companies.forEach(c => {
        c.tips.forEach(t => {
          book.tips.push({ id: `tip_${book.tips.length + 1}`, source: c.name, category: '名企支招', content: t });
        });
      });
    } else {
      const { sections, questions } = parseQAChapter(range, ch.id);
      book.chapters.push({ id: ch.id, title: ch.title, sections });
      book.questions.push(...questions);
    }
  }

  // 从各章小节简介中提取通用技巧
  book.chapters.forEach(ch => {
    if (ch.id === 6) return;
    ch.sections.forEach(s => {
      if (s.intro && s.intro.length > 20) {
        book.tips.push({ id: `tip_${book.tips.length + 1}`, source: ch.title, category: '章节导读', content: s.intro });
      }
    });
  });

  // 统计
  const stats = {};
  book.chapters.forEach(ch => {
    stats[ch.id] = book.questions.filter(q => q.chapterId === ch.id).length;
  });
  book.stats = { totalQuestions: book.questions.length, totalTips: book.tips.length, byChapter: stats };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(book, null, 2), 'utf-8');
  console.log('解析完成:');
  console.log(`  总题数: ${book.stats.totalQuestions}`);
  console.log(`  技巧卡片: ${book.stats.totalTips}`);
  Object.entries(stats).forEach(([id, n]) => {
    const ch = book.chapters.find(c => c.id == id);
    console.log(`  第${id}章 ${ch ? ch.title : ''}: ${n} 题`);
  });
  console.log(`  输出: ${OUT_PATH}`);
}

main();
