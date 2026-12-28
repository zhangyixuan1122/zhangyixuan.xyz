import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity, sourceLinks } from '@/app/lib/site';

const path = '/articles/public-project-records';
const title = '把项目讲清楚：张译轩的公开档案记录方法';
const description = '以智材学伴为例，说明张译轩如何记录项目事实、个人职责和公开来源。';
const publishedTime = '2026-09-14';
const modifiedTime = '2026-12-28';

export const metadata = createArticleMetadata({ title, description, path, publishedTime, modifiedTime });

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
  citation: [sourceLinks.materials, sourceLinks.materialsPreliminaryReprint, sourceLinks.materialsFinal],
};

export default function PublicProjectRecordsArticle() {
  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <PageHero eyebrow="PUBLIC RECORD · UPDATED 2026.12.28" title={title}>
        <p>{description}</p>
      </PageHero>
      <article className="reading-column">
        <p className="article-lede">这篇张译轩的个人笔记记录项目档案的写法。赛事结果和项目功能以公开材料为准。</p>
        <h2>先核对项目状态</h2>
        <p>《智材学伴——面向中学生的AI材料科学探究式学习平台》在2026年8月的公开报道中是“通过初赛、入围决赛”。后续公开报道和证书记录了现场答辩、团队优秀奖与科创训练营结业。把不同时间的证据放在一起，才能准确呈现项目进展。</p>
        <h2>说明自己的工作，也保留协作信息</h2>
        <p>作为项目主要负责人、第一作者，张译轩参与整体规划、技术路线、开发与展示。个人档案应说明这些职责，同时保留团队协作和指导支持，不把团队成果写成单独完成。</p>
        <h2>给技术描述留出核验空间</h2>
        <p>项目名称和报道摘要不足以证明每项功能的实际效果。公开页面可以写已经披露的设计和演示，学习成效、系统指标与未公开代码则需要相应证据，再决定是否发布。</p>
        <h2>让读者找到原始材料</h2>
        <p>官网文章汇集个人视角和公开链接。读者可以从学校报道了解初赛记录，从后续报道核对决赛与训练营信息，再阅读项目档案中的职责和方法说明。</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={sourceLinks.materials} target="_blank" rel="noreferrer">保定三中初赛公开报道 ↗</a>
          <a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">搜狐初赛转载报道 ↗</a>
          <a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">决赛与训练营公开报道 ↗</a>
          <a href="https://github.com/ZYXStudio/zyxlab/blob/main/articles/public-project-records.md" target="_blank" rel="noreferrer">GitHub 文章档案 ↗</a>
        </div>
      </article>
    </SiteShell>
  );
}

