import React, { useMemo, useState } from 'react';
import { Flame, BookOpen, Search, ChevronDown, ChevronUp, AlertTriangle, CalendarDays, Upload, CheckCircle2 } from 'lucide-react';

type SourceQuestion = { number: number; text: string; type: string; answer: string; };
type Focus = { id: number; title: string; level: string; form: string; core: string[]; prompt: string; };
const focus: Focus[] = [
  { id: 1, title: '二十届五中全会与“十五五”规划', level: '重点关注', form: '单选 + 分析题关注', core: ['把握“十五五”时期的战略定位、指导思想和重大原则。', '重点梳理高质量发展、科技自立自强、改革创新、人民生活品质、绿色发展和统筹发展与安全等目标。', '注意区分规划的战略定位、发展原则、主要目标与具体部署，做选择题时不要把不同层次的表述混为一谈。'], prompt: '可能从规划定位、发展原则、主要目标或中国式现代化的关系切入。' },
  { id: 2, title: '重要周年纪念：长征、建党、孙中山诞辰', level: '大题重点', form: '分析题关注', core: ['长征纪念：联系理想信念、独立自主、实事求是、群众路线和长征精神。', '建党周年：联系党的初心使命、百余年奋斗成就、党的领导与自我革命。', '孙中山诞辰纪念：联系近代中国民族民主革命、三民主义及其历史局限，注意放回具体历史背景分析。'], prompt: '若题目给出纪念活动、讲话或历史材料，先识别对应历史阶段，再结合历史意义与现实启示作答。' },
  { id: 3, title: '“四个法”中的生态环境法典与民族团结进步促进法', level: '重点关注', form: '单选 + 分析题关注', core: ['生态环境法典：围绕生态文明建设、法治保障、美丽中国建设和人与自然和谐共生理解其意义。', '民族团结进步促进法：围绕铸牢中华民族共同体意识、民族团结、国家统一和共同发展理解立法目的。', '复习法律类时注意区分立法目的、制度创新、适用对象和实施意义；不要仅凭“首次”字样判断答案。'], prompt: '用户提供的名师预测认为此类立法成果、意义可能成为考点；具体法律名称与施行信息应以正式文件为准。' },
  { id: 4, title: '中央一号文件与“三农”工作', level: '选择题重点', form: '单选 / 多选关注', core: ['围绕乡村全面振兴、粮食安全、农业农村现代化、农民增收和城乡融合整理关键词。', '把政策目标、工作举措、保障机制分开记忆。', '做题时留意“粮食安全”“耕地保护”“农业科技”“乡村产业”“基层治理”等概念的适用范围。'], prompt: '名师预测倾向关注选择题；建议将文件中的新提法与已有“三农”基本方针对照复习。' },
  { id: 5, title: '新质生产力与科技创新、产业创新融合', level: '大题重点', form: '分析题 + 选择题', core: ['科技创新是发展新质生产力的重要引擎，产业创新为科技成果转化和应用提供载体。', '推动科技创新和产业创新深度融合，强化企业科技创新主体地位，促进创新链、产业链、资金链、人才链协同。', '联系高质量发展、现代化产业体系、科技自立自强和发展新动能组织答案。'], prompt: '可从“为什么要融合”“怎样推动融合”“对高质量发展有何意义”三个层次准备。' },
  { id: 6, title: '香港与台湾：白皮书、五年规划与两岸交流', level: '重点关注', form: '分析题 + 选择题', core: ['香港方向：关注“一国两制”、国家发展大局、香港长期繁荣稳定及融入国家发展大局。', '台湾方向：坚持一个中国原则和“九二共识”，反对“台独”，推动两岸关系和平发展、推进祖国统一。', '区分港澳问题与台湾问题的性质、方针政策和法律基础，不要将表述互相套用。'], prompt: '名师预测提到香港白皮书、五年规划及两岸会面；具体事件内容须以正式发布信息为准。' },
  { id: 7, title: '全球治理白皮书、APEC与上合组织', level: '大题重点', form: '分析题 + 选择题', core: ['全球治理：联系真正的多边主义、国际法治、全球南方、全球治理体系改革和完善。', 'APEC：重点理解亚太合作、开放型世界经济、区域经济一体化及中国推动亚太合作的作用。', '上海合作组织：联系“上海精神”、安全合作、互利合作及构建更加紧密的命运共同体。'], prompt: '国际关系题要从材料中识别组织或倡议，再写合作原则、现实作用与中国主张，避免只堆砌口号。' },
  { id: 8, title: '双边关系：中美、中朝、中俄', level: '大题重点', form: '分析题关注', core: ['中美关系：重点联系中美关系的战略意义、相互尊重、和平共处、合作共赢及分歧管控。', '中俄关系：注意新时代全面战略协作伙伴关系、政治互信与合作基础。', '中朝关系：结合传统友好、睦邻友好与地区和平稳定理解。', '作答时必须根据题干具体材料落点，不能把三组双边关系的特点互相替换。'], prompt: '名师预测特别提示中美关系可能进入分析题；这是预测而非命题保证。' },
];

const clusters = [
  { title: '党的建设与党的历史', details: '党的领导、党的优秀特质、初心使命、全面从严治党、正确政绩观、重要周年纪念。' },
  { title: '“十五五”规划与高质量发展', details: '战略定位、指导原则、发展目标、现代化产业体系、扩大内需、科技创新与新质生产力。' },
  { title: '法治建设与民族团结', details: '全面依法治国、生态环境法治、民族团结进步、铸牢中华民族共同体意识。' },
  { title: '农业农村与区域协调', details: '中央一号文件、“三农”工作、乡村振兴、粮食安全、雄安新区与区域协调发展。' },
  { title: '生态文明与国家安全', details: '美丽中国、生态环境治理、绿色低碳发展、统筹发展和安全。' },
  { title: '国际关系与全球治理', details: '全球治理倡议、国际法治、APEC、上海合作组织及中美、中俄、中朝关系。' },
];

export const CurrentAffairsView: React.FC = () => {
  const [category, setCategory] = useState<'prediction' | 'compact'>('prediction');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<number | null>(1);
  const [sourceQuestions, setSourceQuestions] = useState<SourceQuestion[]>([]);
  const [sourceName, setSourceName] = useState('');
  const [questionType, setQuestionType] = useState('全部');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [importError, setImportError] = useState('');
  const importHandbook = async (file?: File) => {
    if (!file) return;
    try {
      const doc = new DOMParser().parseFromString(await file.text(), 'text/html');
      const hs = Array.from(doc.querySelectorAll('h3'));
      const qh = hs.find(x => (x.textContent || '').replace(/\\s/g, '').includes('一、题目'));
      const ah = hs.find(x => (x.textContent || '').replace(/\\s/g, '').includes('二、参考答案'));
      if (!qh || !ah || !(qh.compareDocumentPosition(ah) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        setImportError('未找到“习题 190—一、题目—二、参考答案”结构，请选择完整的背诵手册 HTML。'); return;
      }
      const between = (start: Element, end: Element, selector: string) => Array.from(doc.querySelectorAll(selector)).filter(el =>
        Boolean(start.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        Boolean(el.compareDocumentPosition(end) & Node.DOCUMENT_POSITION_FOLLOWING));
      const qheads = between(qh, ah, 'h4').filter(x => /单项选择题|多项选择题/.test(x.textContent || ''));
      const ansheads = between(ah, doc.body.lastElementChild || ah, 'h4').filter(x => /单项选择题|多项选择题/.test(x.textContent || ''));
      const collect = (heading: Element, end: Element) => {
        const nodes = Array.from(doc.querySelectorAll('li,p')).filter(el =>
          !el.parentElement?.closest('li') &&
          Boolean(heading.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) &&
          Boolean(el.compareDocumentPosition(end) & Node.DOCUMENT_POSITION_FOLLOWING));
        const out: SourceQuestion[] = []; let cur: SourceQuestion | null = null;
        nodes.forEach(el => {
          const txt = (el.textContent || '').replace(/\\s+/g, ' ').trim(); if (!txt) return;
          const m = txt.match(/^(\\d+)\\s*[.、．]\\s*(.*)$/);
          if (m) { if (cur) out.push(cur); cur = { number: Number(m[1]), text: m[2], type: /单项选择题/.test(heading.textContent || '') ? '单选题' : '多选题', answer: '' }; }
          else if (cur && /^[A-D][.、．]/.test(txt)) cur.text += '\\n' + txt;
          else if (cur && !/^第?\d+\s*[.、．]/.test(txt)) cur.text += '\\n' + txt;
        });
        if (cur) out.push(cur); return out;
      };
      const answers = ansheads.map(heading => {
        const map: Record<number,string> = {};
        const next = Array.from(doc.querySelectorAll('h3,h4')).find(el => Boolean(heading.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
        if (next) between(heading, next, 'table').forEach(table => Array.from(table.querySelectorAll('td,th')).forEach(cell => {
          const m = (cell.textContent || '').trim().match(/^(\\d+)\\s*[.、．]\\s*([A-D]+)$/); if (m) map[+m[1]] = m[2];
        }));
        return map;
      });
      const parsed = qheads.flatMap((heading, i) => {
        const next = Array.from(doc.querySelectorAll('h3,h4')).find(el => Boolean(heading.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
        if (!next) return [];
        return collect(heading, next).map(item => ({...item, answer: answers[i]?.[item.number] || ''}));
      });
      if (parsed.length < 100 || parsed.some(x => !x.answer)) { setImportError('导入结果不完整（读取到 ' + parsed.length + ' 道题），请确认文件完整且包含末尾答案表。'); return; }
      setSourceQuestions(parsed); setSourceName(file.name); setImportError(''); setRevealed({});
    } catch { setImportError('读取失败，请重新选择背诵手册 HTML 原文件。'); }
  };
  const visibleQuestions = sourceQuestions.filter(x => (questionType === '全部' || x.type === questionType) &&
    (!query.trim() || (x.number + ' ' + x.text + ' ' + x.answer).toLowerCase().includes(query.trim().toLowerCase())));
  const visibleFocus = useMemo(() => focus.filter(item => !query.trim() || [item.title, item.level, item.form, ...item.core].join(' ').toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const visibleClusters = useMemo(() => clusters.filter(item => !query.trim() || [item.title, item.details].join(' ').toLowerCase().includes(query.trim().toLowerCase())), [query]);

  return <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6">
    <header className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-5 dark:border-rose-900 dark:from-rose-950/40 dark:via-stone-900 dark:to-amber-950/20 sm:p-6">
      <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300"><Flame size={19}/><span className="text-xs font-black tracking-wide">2027 考研政治 · 独立分类</span></div>
      <h1 className="mt-2 text-2xl font-black">时政浓缩题与名师押题</h1>
      <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300">把《背诵手册》190题浓缩版相关知识脉络与本次提供的“八大时政预测”分开整理。押题只作为复习优先级参考，不代表命题保证；涉及具体会议、法律和国际活动的最新信息，考前以正式文件为准。</p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full border border-rose-200 bg-white px-3 py-1.5 text-rose-700 dark:border-rose-800 dark:bg-stone-900 dark:text-rose-300">八大预测专题</span><span className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">190题知识脉络</span><span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">预测与确定考点分开</span></div>
    </header>

    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-stone-900">
        <button onClick={() => setCategory('prediction')} className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${category === 'prediction' ? 'bg-rose-600 text-white' : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'}`}>名师押题 · 八大时政</button>
        <button onClick={() => setCategory('compact')} className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${category === 'compact' ? 'bg-rose-600 text-white' : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'}`}>背诵手册 · 时政题库</button>
      </div>
      <label className="flex min-w-0 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2.5 dark:border-stone-800 dark:bg-stone-900 sm:w-72"><Search size={16} className="shrink-0 text-stone-400"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索专题或关键词" className="min-w-0 flex-1 bg-transparent text-sm outline-none"/></label>
    </div>

    {category === 'prediction' ? <section className="space-y-3">
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200"><AlertTriangle size={17} className="mt-1 shrink-0"/><span><b>复习使用方式：</b>优先背熟每个专题的核心逻辑，再结合正式材料补充事实；“大题重点 / 选择题重点”是根据你提供的名师预测整理的标签，不是官方概率。</span></div>
      {visibleFocus.map(item => <article key={item.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <button onClick={() => setExpanded(expanded === item.id ? null : item.id)} className="flex w-full items-start gap-3 p-4 text-left sm:p-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-sm font-black text-rose-800 dark:bg-rose-950 dark:text-rose-200">{String(item.id).padStart(2, '0')}</span>
          <span className="min-w-0 flex-1"><span className="block font-bold leading-6 text-stone-900 dark:text-stone-100">{item.title}</span><span className="mt-1 flex flex-wrap gap-2"><span className="rounded-full bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">{item.level}</span><span className="rounded-full bg-stone-100 px-2 py-1 text-[11px] text-stone-600 dark:bg-stone-800 dark:text-stone-300">{item.form}</span></span></span>
          {expanded === item.id ? <ChevronUp size={18} className="mt-1 shrink-0 text-stone-400"/> : <ChevronDown size={18} className="mt-1 shrink-0 text-stone-400"/>}
        </button>
        {expanded === item.id && <div className="space-y-4 border-t border-stone-100 px-4 py-4 dark:border-stone-800 sm:px-5">
          <div><h3 className="mb-2 text-xs font-black uppercase tracking-wider text-stone-500">核心复习点</h3><ul className="space-y-2">{item.core.map((line, index) => <li key={index} className="flex gap-2 text-sm leading-6 text-stone-700 dark:text-stone-200"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500"/><span>{line}</span></li>)}</ul></div>
          <div className="rounded-xl bg-stone-50 p-3 dark:bg-stone-800/70"><div className="mb-1 text-xs font-black text-stone-500">考场切入提示</div><p className="text-sm leading-6 text-stone-700 dark:text-stone-200">{item.prompt}</p></div>
        </div>}
      </article>)}
      {!visibleFocus.length && <p className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-500">没有匹配的押题专题。</p>}
    </section> : <section className="space-y-3">
      <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-900 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-200"><div className="mb-1 flex items-center gap-2 font-black"><BookOpen size={16}/>背诵手册 · 时政题目与末尾答案</div>已核对资料库中的《背诵手册.html》：“习题190”部分实际可识别到46道单选题和147道多选题，共193道题目记录，末尾有对应答案表。导入原文件后，题目与答案从同一文件读取，不猜题、不补答案。</div>
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-sky-300 bg-white p-4 text-sm font-bold text-sky-800 hover:bg-sky-50 dark:border-sky-800 dark:bg-stone-900 dark:text-sky-300"><Upload size={17}/>{sourceName || '选择背诵手册 HTML 原文件'}<input type="file" accept=".html,.htm,text/html" className="hidden" onChange={e => importHandbook(e.target.files?.[0])}/></label>
      {importError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{importError}</p>}
      {sourceQuestions.length > 0 ? <>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-600 dark:text-stone-300"><span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-600"/>已读取 {sourceQuestions.length} 道题，答案表匹配完整</span><span>当前 {visibleQuestions.length} 道</span></div>
        <div className="flex flex-wrap gap-2">{['全部','单选题','多选题'].map(t => <button key={t} onClick={() => setQuestionType(t)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${questionType === t ? 'bg-sky-700 text-white' : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-200'}`}>{t}</button>)}<button onClick={() => setRevealed({})} className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">全部遮住答案</button></div>
        {visibleQuestions.map(item => { const key = item.type + '-' + item.number; return <article key={key} className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"><div className="mb-2 flex gap-2 text-xs"><span className="rounded-md bg-sky-100 px-2 py-1 font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200">{item.type}</span><span className="text-stone-500">第 {item.number} 题</span></div><p className="whitespace-pre-line text-sm leading-7 text-stone-800 dark:text-stone-100">{item.text}</p><button onClick={() => setRevealed(prev => ({...prev,[key]:!prev[key]}))} className="mt-3 rounded-lg border border-stone-200 px-3 py-2 text-xs font-bold dark:border-stone-700">{revealed[key] ? '隐藏答案' : '显示答案'}</button>{revealed[key] && <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">参考答案：{item.answer}</div>}</article>})}
        {!visibleQuestions.length && <p className="p-8 text-center text-sm text-stone-500">没有匹配的题目。</p>}
      </> : <div className="rounded-xl border border-dashed border-stone-300 p-4 text-sm leading-6 text-stone-500 dark:border-stone-700"><CalendarDays size={16} className="mr-1 inline"/>请先从资料库下载《背诵手册.html》到设备，再在此导入。导入后支持搜索、单选/多选筛选和逐题遮挡答案；文件仅在本地浏览器解析。</div>}
    </section>}
  </div>;
};
