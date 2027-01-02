import type { Metadata } from 'next';

import { PageHero, SiteShell } from '@/app/components/site-shell';
import { createMetadata, sourceLinks } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: '媒体与公开报道｜张译轩',
  description: '围绕张译轩个人科技创新路径的公开报道、公开 PDF 获奖名单与项目索引。',
  path: '/media',
});

const reports = [
  {
    date: '2026.08.20', label: '搜狐 · 总决赛报道',
    title: '杭州全国总决赛，AI 资源管家获高中组一等奖',
    summary: '报道收录了展位照片、基地任务总览和 AI 分析界面，也介绍了我负责的技术设计、开发和答辩工作。',
    href: sourceLinks.nationalReprint,
  },
  {
    date: '2026.07.12', label: '搜狐 · 京津冀赛区报道',
    title: '全国青少年航天创新大赛京津冀赛区一等奖',
    summary: '从赛区走向全国总决赛，了解我和队友如何设计月球、火星基地的资源管理仿真系统。',
    href: sourceLinks.regionalReprint,
  },
  {
    date: '2026.10.06',
    label: '搜狐 · 决赛与训练营',
    title: '走进清华，走向前沿！全球AI+材料创新应用大赛决赛记录',
    summary: '公开报道确认张译轩在清华大学完成《智材学伴》决赛答辩，作品获得认可，并参加科创训练营取得结业证书。具体奖项以证书为准。',
    href: sourceLinks.materialsFinal,
  },
  {
    date: '2026.09.12',
    label: '今日头条 · 个人写作',
    title: '我为什么关注 AI 与航空航天：一名高中生的科技创新实践',
    summary: '作者自己的公开实践记录，不作为第三方报道或获奖核验来源。',
    href: sourceLinks.toutiaoProfileArticle,
  },
  {
    date: '2026.09.12',
    label: '今日头条 · 个人写作',
    title: '从资源管理问题出发：月球/火星基地 AI 资源管家系统的设计思路',
    summary: '作者对代表项目的公开思考；竞赛事实以学校和赛事公开报道为准。',
    href: sourceLinks.toutiaoResourceManager,
  },
  {
    date: '2026.09.12',
    label: '今日头条 · 个人写作',
    title: '科技队队长的项目复盘：高中生如何把兴趣变成持续实践',
    summary: '个人项目推进与持续学习的公开复盘。',
    href: sourceLinks.toutiaoTeamPractice,
  },
  {
    date: '2026.08.25',
    label: '搜狐 · 转载',
    title: '站上清华舞台！保定三中学子入围全球AI材料创新应用大赛决赛！',
    summary: '搜狐转载的初赛入围及训练营、技术沙龙记录。',
    href: sourceLinks.materialsPreliminaryReprint,
  },
  {
    date: '2026.08.25',
    label: '微信公众号 · 原文',
    title: '站上清华舞台！保定三中学子入围全球AI材料创新应用大赛决赛！',
    summary: '原文记录张译轩以《智材学伴——面向中学生的AI材料科学探究式学习平台》通过初赛、入围决赛，并记录其后续参加科创训练营和技术沙龙。',
    href: sourceLinks.materials,
  },
  {
    date: '2026.08.20',
    label: '微信公众号 · 原文',
    title: '逐梦苍穹，摘得荣光！保定三中学子勇夺全国青少年航天创新大赛全国总决赛高中组一等奖！',
    summary: '原文记录张译轩作为项目负责人，凭《面向月球/火星基地的AI资源管家系统》获全国总决赛高中组一等奖，并介绍其项目主导工作与协作分工。',
    href: sourceLinks.national,
  },
  {
    date: '2026.07.12',
    label: '微信公众号 · 原文',
    title: '喜报！保定三中学子勇夺全国青少年航天创新大赛京津冀赛区决赛一等奖！',
    summary: '原文记录张译轩主导《面向月球/火星基地的AI资源管家系统》，获航天科技创新赛高中组一等奖，并晋级全国总决赛。',
    href: sourceLinks.regional,
  },
  {
    date: '2025.12.17',
    label: '保定三中 · 微信公众号',
    title: '【喜报】翱翔蓝天 智创未来——我校代表队在全国飞行器数智挑战赛中斩获佳绩',
    summary: '保定三中公众号原文记录张译轩带领科技队成员在全国飞行器数智挑战赛中获得银牌，并在另一赛道获得优胜奖。',
    href: sourceLinks.aircraft,
  },
  {
    date: '2026.03.26',
    label: '获奖名单 · PDF',
    title: '第40届保定市青少年科技创新大赛获奖项目名单',
    summary: '名单第14页载明：《广深组合型人工智能交通路网分析系统》为集体项目，张译轩作为项目主要负责人，与协作成员获三等奖。',
    href: sourceLinks.localInnovation,
  },
];

export default function MediaPage() {
  return (
    <SiteShell current="/media/">
      <PageHero eyebrow="ZHANG YIXUAN · MEDIA INDEX" title="报道与公开资料">
        <p>学校报道、赛事名单和我在站外发表的文章，按来源分组。</p>
      </PageHero>
      <nav className="jump" aria-label="按来源浏览"><a href="#press">报道与名单</a><a href="#writing">个人写作</a></nav>
      {[false,true].map(personal => <section key={String(personal)} className="media-list" id={personal?'writing':'press'}>
        <h2 className="media-group">{personal?'个人写作':'报道与名单'}</h2>
        {reports.filter(item=>item.label.includes("个人写作") === personal).sort((a,b) => b.date.localeCompare(a.date)).map((report, index) => (
          <article className="media-row" key={report.href}>
            <div className="media-meta"><span>{String(index+1).padStart(2,'0')}</span><time>{report.date}</time></div>
            <div>
              <p className="eyebrow">{report.label}</p>
              <h3>{report.title}</h3>
              <p>{report.summary}</p>
              <a className="text-link" href={report.href} target="_blank" rel="noreferrer">打开原始页面 <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </section>)}

    </SiteShell>
  );
}
