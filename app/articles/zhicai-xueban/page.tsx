import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity, sourceLinks } from '@/app/lib/site';

const path = '/articles/zhicai-xueban';
const title = '智材学伴：全球AI+材料创新应用大赛决赛与训练营记录';
const description = '张译轩的智材学伴项目完成清华大学现场决赛答辩，获全球AI+材料创新应用大赛优秀奖，并参加科创训练营取得结业证书。';
const publishedTime = '2026-09-09';
const modifiedTime = '2027-01-02';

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
      <PageHero eyebrow="PROJECT RECORD · 03 · UPDATED 2027.01.02" title={title}>
        <p>{description}</p>
      </PageHero>
      <article className="reading-column">
        <p className="article-lede">如果只能读一段关于材料性质的文字，我会想，能不能自己改一个条件，看看实验结果会不会跟着变？这是我设计《智材学伴》时关心的问题。</p>
        <h2>两次技术沙龙</h2>
        <p>2026 年 6 月 13 日，我在清华大学材料学院参加第一期技术沙龙，主题涉及科研基础设施与大模型。7 月 11 日的第二期把问题带到了钢铁行业，还谈到了高通量实验与图谱检索技术 GraphRAG。</p>
        <h2>把实验带到屏幕上</h2>
        <p>《智材学伴》把课程检索、AI 答疑、虚拟实验和学习记录放在一起。比如想比较两种材料，学生可以先说出自己的猜测，查找依据，再用虚拟实验观察差异。最后回过头看，原先的解释有没有站得住脚的证据？</p>
        <h2>从入围到现场答辩</h2>
        <p>8 月，项目通过初赛。9 月，我在清华大学进行决赛展示，介绍平台的设计、AI 如何参与答疑、虚拟实验怎么做，并围绕技术验证和课堂应用回答评委提问。</p>
        <p>9 月 29 日，颁奖仪式暨闭幕式在清华大学主楼举行。我们的作品获得优秀奖。<a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">决赛报道</a>提到，我是该届“AI+教学”赛道获奖名单中唯一的中学生。</p>
        <h2>科创训练营</h2>
        <p>赛事期间，我还参加了科创训练营，学习怎样介绍项目和说明应用价值，完成课程与实践并取得结业证书。回到课堂，最值得继续观察的一个问题是，学生能否用自己的话解释一次实验结果。</p>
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
