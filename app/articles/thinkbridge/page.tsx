import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity, sourceLinks } from '@/app/lib/site';

const path = '/articles/thinkbridge';
const title = 'ThinkBridge AI 私人导师：共同推理协议（CRP）与独立检测';
const description = `张译轩（${identity.brand}）的 ThinkBridge AI 教育项目：诊断、分级提示、撤去帮助后的独立检测；公开原型演示与真实学习效果验证计划。`;
const publishedTime = '2026-12-26';

export const metadata: Metadata = createArticleMetadata({ title, description, path, publishedTime, modifiedTime: '2027-01-02' });

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl(path)}#article`,
  headline: title,
  description,
  inLanguage: 'zh-CN',
  datePublished: publishedTime,
  dateModified: '2027-01-02',
  mainEntityOfPage: canonicalUrl(path),
  author: { '@type': 'Person', '@id': `${canonicalUrl('/about')}#person`, name: identity.name },
  publisher: { '@type': 'Person', name: identity.name },
  about: { '@type': 'Thing', name: 'ThinkBridge AI 私人导师' },
  isBasedOn: [sourceLinks.thinkBridgeCrp, sourceLinks.thinkBridgeDemo],
};

export default function ThinkBridgeArticle() {
  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <PageHero eyebrow="PROJECT RECORD · 12 · UPDATED 2027.01.02" title={title}>
        <p>{description}</p>
      </PageHero>
      <article className="reading-column">
        <p className="article-lede">ThinkBridge 的问题起点是：学生看懂 AI 生成的答案，不一定意味着能够独立解题。怎样提供适量帮助，并检验撤去帮助后的表现？</p>
        <h2>学习流程</h2>
        <p>共同推理协议（CRP）是项目中的交互设计。先诊断学生当前理解，再逐级提供提示；完成带练后使用新的独立检测题。系统区分首次作答、求助后作答和独立检测，使记录更容易解释。</p>
        <h2>当前公开成果</h2>
        <p>2026 年 12 月 24 日，我提交了一段 59 秒的本地演示。在高中物理静电场练习中，学生需要判断两个电场的方向。如果先独立给出答案，再看老师的提示，这两步应该被分别记录。否则，复盘时很难看出是哪一步解决了问题。</p>
        <figure className="product-shot"><a href={sourceLinks.thinkBridgeDemo} target="_blank" rel="noreferrer"><img src="/images/thinkbridge.webp" width="1280" height="800" alt="静电场习题与场强示意图" /></a><figcaption>ThinkBridge 访客模式 · <a href={sourceLinks.thinkBridgeDemo} target="_blank" rel="noreferrer">查看 59 秒演示 ↗</a></figcaption></figure>
        <p>12 月 30 日，ThinkBridge 通过 Hackbridge × neXus AI Hackathon 2027 第二阶段审核，进入第三阶段。<a href={sourceLinks.githubThinkBridge} target="_blank" rel="noreferrer">项目开发记录 ↗</a>里写下了这次进展。演示可以看到提示和检测如何衔接，实际学习效果还需要另行验证。</p>
        <h2>下一步验证</h2>
        <p>下一阶段拟完成真实模型联调，记录学习者在无提示情况下的新题作答，以及延迟复测结果。参与学习者的知情同意和隐私保护是进行实测的前提。</p>
        <h2>公开项目与讨论</h2>
        <p>项目档案、设计说明和本地演示可供查阅。有关教学效果的结论应以真实且可复查的数据为依据。</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC PROJECT LINKS</p>
          <a href={sourceLinks.githubThinkBridge} target="_blank" rel="noreferrer">ThinkBridge GitHub 项目档案 ↗</a>
          <a href={sourceLinks.thinkBridgeCrp} target="_blank" rel="noreferrer">共同推理协议 CRP 设计说明 ↗</a>
          <a href={sourceLinks.thinkBridgeDemo} target="_blank" rel="noreferrer">本地功能演示 Release ↗</a>
          <a href={sourceLinks.zhihuThinkBridge} target="_blank" rel="noreferrer">知乎：AI家教为什么不能只给答案？ ↗</a>
        </div>
      </article>
    </SiteShell>
  );
}
