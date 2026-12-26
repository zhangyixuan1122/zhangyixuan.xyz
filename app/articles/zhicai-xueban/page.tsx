import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity, sourceLinks } from '@/app/lib/site';

const path = '/articles/zhicai-xueban';
const title = '智材学伴：全球AI+材料创新应用大赛决赛与训练营记录';
const description = '张译轩的智材学伴项目完成清华大学现场决赛答辩，获全球AI+材料创新应用大赛优秀奖，并参加科创训练营取得结业证书。';
const publishedTime = '2026-09-09';
const modifiedTime = '2026-12-26';

export const metadata: Metadata = createArticleMetadata({ title, description, path, publishedTime, modifiedTime });

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  inLanguage: 'zh-CN',
  datePublished: publishedTime,
  dateModified: modifiedTime,
  mainEntityOfPage: canonicalUrl(path),
  author: { '@type': 'Person', '@id': `${canonicalUrl('/about')}#person`, name: identity.name },
  publisher: { '@type': 'Person', name: identity.name },
  about: { '@type': 'Thing', name: '智材学伴——面向中学生的AI材料科学探究式学习平台' },
  isBasedOn: [sourceLinks.materials, sourceLinks.materialsFinal],
};

export default function ZhicaiXuebanArticle() {
  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <PageHero eyebrow="PROJECT RECORD · 03 · UPDATED 2026.12.26" title={title}>
        <p>{description}</p>
      </PageHero>
      <article className="reading-column">
        <p className="article-lede">2026年8月，智材学伴通过初赛。9月，张译轩在清华大学参加项目展示和现场答辩。10月6日的公开报道确认了决赛成果与训练营经历。</p>
        <h2>项目关注的问题</h2>
        <p>项目面向中学生，尝试把人工智能、材料科学与探究式学习结合起来。公开报道介绍了知识检索、辅助答疑、虚拟材料实验及学习记录等功能。这里仅记录公开资料已经描述的设计，不据此推断实际学习成效。</p>
        <h2>决赛及荣誉</h2>
        <p>2026年9月29日，赛事闭幕活动在清华大学举行。公开报道确认作品获得赛事认可；个人荣誉证书载明张译轩所在小组获优秀奖。此为参赛团队作品荣誉，并非清华大学学历或录取记录。</p>
        <h2>科创训练营</h2>
        <p>同一报道确认张译轩参加科创训练营，完成课程和实践并取得结业证书。训练营结业与竞赛获奖是两项不同的经历。</p>
        <h2>后续记录</h2>
        <p>公开项目档案将继续区分已完成工作、项目设计思路及尚待验证的学习效果。</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={sourceLinks.materials} target="_blank" rel="noreferrer">初赛入围学校公开报道 ↗</a>
          <a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">初赛搜狐转载公开报道 ↗</a>
          <a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">决赛及训练营公开报道（2026.10.06） ↗</a>
          <a href={sourceLinks.githubMaterials} target="_blank" rel="noreferrer">智材学伴 GitHub 公开项目档案 ↗</a>
        </div>
      </article>
    </SiteShell>
  );
}
