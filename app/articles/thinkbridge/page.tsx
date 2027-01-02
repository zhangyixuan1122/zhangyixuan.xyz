import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity, sourceLinks } from '@/app/lib/site';

const path = '/articles/thinkbridge';
const title = 'ThinkBridge AI 私人导师：共同推理协议（CRP）与独立检测';
const description = `张译轩（${identity.brand}）的 ThinkBridge AI 教育项目：诊断、分级提示、撤去帮助后的独立检测；公开原型演示与真实学习效果验证计划。`;
const publishedTime = '2026-12-26';

export const metadata: Metadata = createArticleMetadata({ title, description, path, publishedTime });

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl(path)}#article`,
  headline: title,
  description,
  inLanguage: 'zh-CN',
  datePublished: publishedTime,
  dateModified: publishedTime,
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
      <PageHero eyebrow="PROJECT RECORD · 12 · 2026.12.26" title={title}>
        <p>{description}</p>
      </PageHero>
      <article className="reading-column">
        <p className="article-lede">ThinkBridge 的问题起点是：学生看懂 AI 生成的答案，不一定意味着能够独立解题。怎样提供适量帮助，并检验撤去帮助后的表现？</p>
        <h2>学习流程</h2>
        <p>共同推理协议（CRP）是项目中的交互设计。先诊断学生当前理解，再逐级提供提示；完成带练后使用新的独立检测题。系统区分首次作答、求助后作答和独立检测，使记录更容易解释。</p>
        <h2>当前公开成果</h2>
        <p>2026年12月，项目完成一轮本地功能演示，约59秒的录屏已提交广州 neXus AI 黑客松检查点2。公开演示展示了独立检测和求助后的回答等状态。截至12月26日仍待审核。演示证明流程已可运行，不代表真实学生的成绩已提高。</p>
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
