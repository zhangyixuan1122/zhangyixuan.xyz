import { sourceLinks } from '@/app/lib/site';

export type Evidence = {
  label: '公开来源' | '既有个人资料';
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
  summary: '张译轩带领一名保定三中科技队队员来到北京 AI 原点社区，与两名大学生组成 4 Climbing 团队。四人围绕“未竟之事”共同创作了科幻互动作品《智跃星峰》。',
  personalRole: '张译轩 · 带队参赛、参与创作',
  projectHref: '/projects/#zhiyue-xingfeng',
  evidence: { label: '既有个人资料', note: '团队奖项由张译轩本人提供' },
} satisfies ArchiveRecord;

export const awards: ArchiveRecord[] = [
  beijingHackathon,
  {
    id: 'aerospace-national-2026', period: '2026.08', category: '科技竞赛',
    title: '全国青少年航天创新大赛全国总决赛高中组一等奖',
    summary: '张译轩作为项目主要负责人，与协作成员付家瑄凭《面向月球/火星基地的AI资源管家系统》获奖。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.national, note: '教育公众号公开报道' },
  },
  {
    id: 'aerospace-regional-2026', period: '2026.07', category: '科技竞赛',
    title: '全国青少年航天创新大赛京津冀赛区选拔赛高中组一等奖',
    summary: '张译轩作为项目主要负责人，凭《面向月球/火星基地的AI资源管家系统》获奖，并晋级全国总决赛。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.regional, note: '教育公众号公开报道' },
  },
  {
    id: 'materials-finalist-2026', period: '2026.09', category: '科技竞赛',
    title: '全球AI+材料创新应用大赛优秀奖',
    summary: '《智材学伴——面向中学生的AI材料科学探究式学习平台》完成决赛现场答辩，作品获优秀奖（证书所载，团队项目）。2026年10月6日公开报道确认赛事认可。',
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
    evidence: { label: '既有个人资料', note: '尚未提供公开链接' },
  },
];

export const projects: ArchiveRecord[] = [
  {
    id: 'ai-resource-manager', period: '2026', category: 'AI × 航空航天',
    title: '面向月球/火星基地的AI资源管家系统',
    summary: '张译轩作为主要负责人和第一作者，面向未来深空基地资源受限场景，探索资源监测、风险判断、智能分析、调度建议与反馈构成的系统闭环。',
    personalRole: '主要负责人 / 第一作者：张译轩',
    evidence: { label: '公开来源', href: sourceLinks.national, note: '教育公众号公开报道' },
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
    id: 'student-union-publicity', period: '在校期间', category: '校园职务',
    title: '学生会宣传部部长',
    summary: '作为学生会宣传部部长参与校园宣传与活动组织。',
    evidence: { label: '既有个人资料', note: '校园经历记录' },
  },
  {
    id: 'science-festival', period: '在校期间', category: '科技活动',
    title: '参与学校科技节与科技市集活动',
    summary: '通过校内科技活动进行项目展示、科普交流与实践复盘。',
    evidence: { label: '既有个人资料', note: '校园科技活动记录' },
  },
  {
    id: 'long-term-practice', period: '长期实践', category: '科技实践',
    title: 'AI、智能体、航空航天、机器人与科技内容持续实践',
    summary: '围绕人工智能、智能系统、航空航天和机器人开展项目探索，并进行网站建设与科技内容整理。',
    evidence: { label: '既有个人资料', note: '长期实践记录' },
  },
  {
    id: 'innovation-camp', period: '2026.09', category: '科创学习',
    title: '参与AI+材料创新应用相关科创训练营',
    summary: '完成全球AI+材料创新应用大赛科创训练营课程与实践并取得结业证书；结业与竞赛奖项为不同记录。',
    evidence: { label: '公开来源', href: sourceLinks.materialsFinal, note: '2026.10.06 公开报道' },
  },
  {
    id: 'materials-salons', period: '2026.06 — 07', category: '科创学习',
    title: '参与AI+材料创新应用大赛技术沙龙',
    summary: '公开报道记录其于2026年6月、7月参与两期技术交流活动，了解人工智能科研基础设施、大模型应用及材料产业AI应用等方向。',
    evidence: { label: '公开来源', href: sourceLinks.materials, note: '教育公众号公开报道' },
  },
];

export const timeline: ArchiveRecord[] = [
  awards.find((item) => item.id === 'robotics-2024')!,
  awards.find((item) => item.id === 'aircraft-2025')!,
  awards.find((item) => item.id === 'baoding-innovation-2026')!,
  ...campusPractice.filter((entry) => entry.id === 'materials-salons'),
  awards.find((item) => item.id === 'aerospace-regional-2026')!,
  awards.find((item) => item.id === 'aerospace-national-2026')!,
  awards.find((item) => item.id === 'materials-finalist-2026')!,
  ...campusPractice.filter((entry) => entry.id === 'innovation-camp'),
  { id: 'thinkbridge-2026', period: '2026.12', category: 'AI教育', title: 'ThinkBridge AI 私人导师', summary: '公开共同推理协议设计及本地独立检测功能演示；教育成效仍待验证。', personalRole: '项目开发：张译轩', evidence: { label: '公开来源', href: sourceLinks.thinkBridgeCrp, note: 'GitHub 公开项目设计' } },
  beijingHackathon,
  ...campusPractice.filter((entry) => !entry.period.startsWith('20')),
];
