import { sourceLinks } from '@/app/lib/site';

export type Evidence = {
  label: '公开来源' | '个人记录' | '项目档案' | '现场照片';
  href?: string;
  note: string;
};

export type ArchiveRecord = {
  id: string;
  period: string;
  category: string;
  title: string;
  summary: string;
  personalRole?: string;
  projectHref?: string;
  evidence: Evidence;
};

export const beijingHackathon = {
  id: 'beijing-hackathon-2026',
  period: '2026.12.30–31',
  category: '黑客松',
  title: 'AI 创想跨年造物局黑客松团队二等奖',
  summary: '张译轩带领一名保定三中科技队队员来到北京 AI 原点社区，与两名大学生组成「星巡 4climbing」。四人围绕“未竟之事”共同创作了科幻互动作品《智跃星峰》。',
  personalRole: '张译轩 · 带队参赛、参与创作',
  projectHref: '/projects/#zhiyue-xingfeng',
  evidence: { label: '现场照片', note: '颁奖现场合影与作品海报' },
} satisfies ArchiveRecord;

export const awards: ArchiveRecord[] = [
  beijingHackathon,
  {
    id: 'aerospace-national-2026', period: '2026.08', category: '科技竞赛',
    title: '全国青少年航天创新大赛全国总决赛高中组一等奖',
    summary: '张译轩作为项目主要负责人，与协作成员付家瑄凭《面向月球/火星基地的AI资源管家系统》获奖。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.national, note: '保定三中公众号' },
  },
  {
    id: 'aerospace-regional-2026', period: '2026.07', category: '科技竞赛',
    title: '全国青少年航天创新大赛京津冀赛区选拔赛高中组一等奖',
    summary: '张译轩作为项目主要负责人，凭《面向月球/火星基地的AI资源管家系统》获奖，并晋级全国总决赛。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.regional, note: '保定三中公众号' },
  },
  {
    id: 'materials-finalist-2026', period: '2026.09', category: '科技竞赛',
    title: '全球AI+材料创新应用大赛优秀奖',
    summary: '《智材学伴——面向中学生的AI材料科学探究式学习平台》完成决赛现场答辩，作品获优秀奖（证书所载，团队项目）。我在清华大学介绍了虚拟材料实验的设计，并回答评委关于技术验证和课堂应用的问题。',
    personalRole: '项目开发与答辩：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.materialsFinal, note: '决赛公开报道；优秀奖见证书' },
  },
  {
    id: 'baoding-innovation-2026', period: '2026.03', category: '科技竞赛',
    title: '第40届保定市青少年科技创新大赛三等奖',
    summary: '张译轩作为项目主要负责人，与协作成员田运嘉、付家瑄以《广深组合型人工智能交通路网分析系统》获奖；名单列为集体项目。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.localInnovation, note: '公开 PDF 获奖项目名单' },
  },
  {
    id: 'aircraft-2025', period: '2025', category: '科技竞赛',
    title: '“亦航杯”全国中小学飞行器数智挑战赛全国银牌、团队优胜奖',
    summary: '张译轩带领保定三中科技队成员付家瑄、田运嘉在“协同运用赛道巅峰对决”获银牌；同团队在“协同运用赛道全能挑战”获优胜奖。',
    personalRole: '保定三中科技队队长 / 获奖成员：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.aircraft, note: '保定三中公众号原文' },
  },
  {
    id: 'robotics-2024', period: '2024', category: '科技竞赛',
    title: '第16届河北省青少年机器人竞赛二等奖',
    summary: '张译轩参加第16届河北省青少年机器人竞赛并获二等奖。',
    personalRole: '参赛成员：张译轩',
    evidence: { label: '个人记录', note: '本人参赛记录' },
  },
];

export const projects: ArchiveRecord[] = [
  {
    id: 'ai-resource-manager', period: '2026', category: 'AI × 航空航天',
    title: '面向月球/火星基地的AI资源管家系统',
    summary: '张译轩作为主要负责人和第一作者，面向未来深空基地资源受限场景，探索资源监测、风险判断、智能分析、调度建议与反馈构成的系统闭环。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.national, note: '保定三中公众号' },
  },
  {
    id: 'zhicai-xueban', period: '2026', category: 'AI × 材料科学 × 教育',
    title: '智材学伴——面向中学生的AI材料科学探究式学习平台',
    summary: '参加全球AI+材料创新应用大赛，完成清华大学现场答辩，作品获优秀奖（证书所载），并参加科创训练营。',
    personalRole: '项目开发与答辩：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.materialsFinal, note: '决赛与训练营公开报道' },
  },
  {
    id: 'traffic-network', period: '2026', category: '人工智能 × 交通系统',
    title: '广深组合型人工智能交通路网分析系统',
    summary: '张译轩作为主要负责人和第一作者完成的计算机科学与信息技术方向集体项目，获第40届保定市青少年科技创新大赛三等奖。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.localInnovation, note: '公开 PDF 获奖项目名单' },
  },
];

export const campusPractice: ArchiveRecord[] = [
  {
    id: 'science-captain', period: '在校期间', category: '校园职务',
    title: '保定三中科技队队长',
    summary: '我带着科技队的同学参加飞行器数智挑战赛，也和队员一起到北京参加跨年黑客松。两次经历中，我都要和伙伴商量分工，把各自负责的部分放到同一场展示里。',
    projectHref: '/articles/aircraft-digital-challenge/',
    evidence: { label: '公开来源', href: sourceLinks.aircraft, note: '保定三中公众号' },
  },
  {
    id: 'student-union-publicity', period: '在校期间', category: '校园职务',
    title: '学生会宣传部部长',
    summary: '作为学生会宣传部部长参与校园宣传与活动组织。',
    evidence: { label: '个人记录', note: '校园经历记录' },
  },
  {
    id: 'science-festival', period: '在校期间', category: '科技活动',
    title: '参与学校科技节与科技市集活动',
    summary: '在学校科技节和科技市集上，我向同学介绍作品，讲解项目想解决的问题和设计思路。',
    evidence: { label: '个人记录', note: '校园科技活动记录' },
  },
  {
    id: 'long-term-practice', period: '长期实践', category: '科技实践',
    title: '把项目写成公开笔记',
    summary: '我把项目的设计思路、演示和遇到的问题整理到个人网站与 GitHub。每次更新时，我都会区分已经演示过的功能和还需要测试的想法。',
    evidence: { label: '个人记录', note: '长期实践记录' },
  },
  {
    id: 'innovation-camp', period: '2026.09', category: '科创学习',
    title: '参与AI+材料创新应用相关科创训练营',
    summary: '我在训练营中和其他参赛者讨论怎样向听众解释项目、说明它的应用价值。完成课程和实践后，我取得了结业证书。',
    evidence: { label: '公开来源', href: sourceLinks.materialsFinal, note: '2026.10.06 公开报道' },
  },
  {
    id: 'materials-salons', period: '2026.06 — 07', category: '科创学习',
    title: '参与AI+材料创新应用大赛技术沙龙',
    summary: '6 月 13 日，我在清华大学材料学院参加第一期技术沙龙，了解大模型如何用于科研。7 月 11 日的第二期聚焦钢铁行业、高通量实验和图谱检索。',
    evidence: { label: '公开来源', href: sourceLinks.materialsPreliminaryReprint, note: '技术沙龙报道' },
  },
];

export const thinkBridge: ArchiveRecord = {
  id: 'thinkbridge-2026', period: '2026.12.24', category: 'AI 教育',
  title: '发布 ThinkBridge 的第一段公开演示',
  summary: '我用高中物理静电场的题目演示了两次作答。学生先跟着提示练习，再独立做一道新题。演示时长 59 秒，记录的是访客模式下的本地原型。',
  projectHref: '/projects/#thinkbridge',
  evidence: { label: '项目档案', href: sourceLinks.thinkBridgeDemo, note: 'GitHub 公开演示' },
};
export const hackbridge: ArchiveRecord = {
  id: 'hackbridge-checkpoint', period: '2026.12.30', category: '黑客松',
  title: 'Hackbridge × neXus AI Hackathon 2027',
  summary: '我参与开发的 ThinkBridge 通过第二阶段审核，进入第三阶段。这个节点记录的是参赛进度，尚无最终名次。',
  personalRole: '张译轩 · ThinkBridge 项目开发',
  projectHref: '/articles/thinkbridge/',
  evidence: { label: '项目档案', href: sourceLinks.githubThinkBridge, note: '2026 年 12 月 30 日项目进度' },
};
export const exchanges: ArchiveRecord[] = [
  {
    id: 'world-robot-conference', period: '2026', category: '技术交流',
    title: '世界机器人大会',
    summary: '我参加了 2026 世界机器人大会，与参会者交流机器人技术。',
    evidence: { label: '个人记录', href: sourceLinks.githubPortfolio, note: 'GitHub 个人参会记录' },
  },
  {
    id: 'hicool', period: '交流活动', category: '技术交流',
    title: 'HICOOL 峰会',
    summary: '除了参加科技竞赛，我还以参会者的身份到 HICOOL 峰会参加技术交流。',
    evidence: { label: '个人记录', href: sourceLinks.githubPortfolio, note: 'GitHub 个人参会记录' },
  },
];

const projectByAward: Record<string, string> = {
  'aerospace-national-2026': '/projects/#ai-resource-manager',
  'aerospace-regional-2026': '/projects/#ai-resource-manager',
  'materials-finalist-2026': '/projects/#zhicai-xueban',
  'baoding-innovation-2026': '/projects/#traffic-network',
  'aircraft-2025': '/articles/aircraft-digital-challenge/',
};
export const competitions: ArchiveRecord[] = [beijingHackathon, hackbridge, ...awards.slice(1)
  .map(item => ({...item, projectHref: projectByAward[item.id]}))
  .sort((a,b) => b.period.localeCompare(a.period))];
const byId = (id: string) => [...competitions, ...campusPractice].find(item => item.id === id)!;
export const timelineSections: {key: string; label: string; entries: ArchiveRecord[]}[] = [
  { key: 'year-2026', label: '2026', entries: [
    beijingHackathon, hackbridge, thinkBridge,
    byId('materials-finalist-2026'), byId('innovation-camp'),
    {
      id: 'materials-shortlist', period: '2026.08', category: '材料科学',
      title: '《智材学伴》入围全球 AI+材料创新应用大赛决赛',
      summary: '我为中学生设计了一个材料科学学习平台，把课程检索、AI 答疑和虚拟实验放在一起。通过初赛后，我继续为现场答辩做准备。',
      projectHref: '/projects/#zhicai-xueban',
      evidence: { label: '公开来源', href: sourceLinks.materials, note: '保定三中公众号' },
    } satisfies ArchiveRecord,
    byId('aerospace-national-2026'), byId('aerospace-regional-2026'),
    byId('materials-salons'), byId('baoding-innovation-2026'), exchanges[0],
  ] },
  { key: 'year-2025', label: '2025', entries: [byId('aircraft-2025')] },
  { key: 'year-2024', label: '2024', entries: [byId('robotics-2024')] },
  { key: 'practice', label: '校园与交流', entries: [
    ...campusPractice.filter(item => !item.period.startsWith('20')), exchanges[1],
  ] },
];
export const timeline = timelineSections.flatMap(group => group.entries);
