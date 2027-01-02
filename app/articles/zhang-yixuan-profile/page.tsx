import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import {
  canonicalUrl,
  createArticleMetadata,
  identity,
  personSchema,
  sourceLinks,
} from '@/app/lib/site';

const path = '/articles/zhang-yixuan-profile';
const title = '张译轩个人介绍｜AI、航空航天与智能系统科技创新实践';
const description = '张译轩（Zhang Yixuan）个人介绍：保定三中科技队队长、学生会宣传部部长、高中生科技创新实践者；长期关注 AI、航空航天与智能系统。';
const datePublished = '2026-09-11';
const personId = `${canonicalUrl('/about')}#person`;

export const metadata: Metadata = createArticleMetadata({
  title,
  description,
  path,
  publishedTime: datePublished,
  modifiedTime: '2027-01-02',
});

const articleAndPersonSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: identity.name,
      alternateName: [identity.englishName, identity.brand],
      sameAs: [sourceLinks.github, sourceLinks.gitee, sourceLinks.zhihu],
      url: canonicalUrl('/about'),
      description: identity.description,
      affiliation: { '@type': 'Organization', name: identity.school },
      jobTitle: '保定三中科技队队长、学生会宣传部部长、高中生科技创新实践者',
      knowsAbout: ['人工智能', '航空航天', '智能系统', '机器人', '科技创新'],
      award: personSchema.award,
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl(path)}#article`,
      headline: title,
      description,
      inLanguage: 'zh-CN',
      datePublished,
      dateModified: '2027-01-02',
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(path) },
      author: { '@id': personId },
      publisher: { '@id': personId },
      about: { '@id': personId },
      citation: [
        sourceLinks.regional,
        sourceLinks.national,
        sourceLinks.materials,
        sourceLinks.materialsFinal,
        sourceLinks.localInnovation,
      ],
    },
  ],
};

export default function ZhangYixuanProfileArticle() {
  return (
    <SiteShell>
      <JsonLd data={articleAndPersonSchema} />
      <PageHero eyebrow="PERSON PROFILE · UPDATED 2027.01.02" title="张译轩个人介绍">
        <p>{description}</p>
      </PageHero>

      <article className="reading-column">
        <p className="article-lede">
          张译轩（Zhang Yixuan）是保定三中科技队队长、学生会宣传部部长，也是一名高中生科技创新实践者。其长期实践方向为 AI × 航空航天 × 智能系统；本文以公开报道、公开获奖名单和已确认的个人资料为基础整理。
        </p>

        <h2>从机器人竞赛到带队参赛</h2>
        <p>2024 年，张译轩参加第 16 届河北省青少年机器人竞赛。2025 年，他带领保定三中科技队成员参加“亦航杯”全国中小学飞行器数智挑战赛，在协同运用赛道获得巅峰对决银牌与全能挑战优胜奖。<a href="/articles/aircraft-digital-challenge/">阅读飞行器比赛记录 →</a></p>
        <h2>代表项目：面向月球/火星基地的AI资源管家系统</h2>
        <p>
          《面向月球/火星基地的AI资源管家系统》是张译轩当前公开可核验的代表项目。项目从未来深空基地资源有限、环境复杂、补给困难等情境出发，讨论以人工智能辅助资源监测、风险判断、智能分析与调度建议的系统闭环。
        </p>
        <p>
          张译轩是该项目主要负责人、第一作者，承担整体规划、技术路线设计、软件系统开发、人工智能模块设计以及项目展示答辩等工作。项目为团队项目，协作成员的测试、材料整理与展示工作亦在公开报道中留有记录。
        </p>

        <h2>主要荣誉与公开记录</h2>
        <ul>
          <li>2026年全国青少年航天创新大赛全国总决赛高中组一等奖：以《面向月球/火星基地的AI资源管家系统》参赛，属于团队项目。</li>
          <li>2026年全国青少年航天创新大赛京津冀赛区选拔赛高中组一等奖：同一项目在赛区选拔赛阶段获得的公开记录。</li>
          <li>第40届保定市青少年科技创新大赛三等奖：以《广深组合型人工智能交通路网分析系统》参加的集体项目记录。</li>
        </ul>
        <p>
          2026年9月，《智材学伴——面向中学生的AI材料科学探究式学习平台》完成全球AI+材料创新应用大赛决赛现场答辩，作品获优秀奖（团队项目，证书所载）。10月6日公开报道还确认了张译轩的科创训练营结业经历。
        </p>

        <h2>AI教育的新项目：ThinkBridge</h2>
        <p>2026年12月，张译轩在 ThinkBridge 中探索共同推理协议（CRP）、分级提示和独立检测。公开的本地原型演示与设计文档可以在<a href="/articles/thinkbridge/">ThinkBridge 项目档案</a>阅读，实际教育成效待验证。</p>
        <h2>北京跨年黑客松与《智跃星峰》</h2>
        <p>2026 年 12 月 30 日至 31 日，张译轩带着一名科技队队员，在北京 AI 原点社区与两名大学生组队。星巡 4climbing 团队凭科幻互动作品<a href="/projects/#zhiyue-xingfeng">《智跃星峰》</a>获得<a href="/awards/#beijing-hackathon-2026">团队二等奖</a>。</p>
        <p>在这款游戏中，玩家可以走路探索星球，用手势辨认物体。通向不同未来的选择，藏在每一次探索中。</p>
        <h2>相关档案</h2>
        <nav className="related-records" aria-label="张译轩相关站内档案">
          <a href="/about/"><small>PROFILE</small><strong>关于张译轩</strong></a>
          <a href="/projects/"><small>PROJECTS</small><strong>核心项目档案</strong></a>
          <a href="/awards/"><small>AWARDS</small><strong>荣誉与入围记录</strong></a>
          <a href="/media/"><small>MEDIA</small><strong>媒体与公开报道</strong></a>
        </nav>

        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={sourceLinks.regional} target="_blank" rel="noreferrer">全国青少年航天创新大赛京津冀赛区公开报道 ↗</a>
          <a href={sourceLinks.national} target="_blank" rel="noreferrer">全国青少年航天创新大赛全国总决赛公开报道 ↗</a>
          <a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">全球AI+材料创新应用大赛决赛公开报道 ↗</a>
          <a href={sourceLinks.localInnovation} target="_blank" rel="noreferrer">第40届保定市青少年科技创新大赛获奖项目名单（PDF） ↗</a>
        </div>
      </article>
    </SiteShell>
  );
}
