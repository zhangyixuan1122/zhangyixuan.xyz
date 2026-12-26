import type { Metadata } from 'next';
import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity } from '@/app/lib/site';

const path = '/articles/technology-team-practice';
const title = "科技队队长的项目复盘：高中生如何把兴趣变成持续实践";
const description = "张译轩结合科技队组织与项目推进经历，记录如何从一个感兴趣的方向开始，逐步形成长期科技创新实践。";
const publishedTime = '2026-09-13';
export const metadata: Metadata = createArticleMetadata({title, description, path, publishedTime});
const articleSchema = {
  '@context': 'https://schema.org', '@type': 'Article',
  headline: title, description, datePublished: publishedTime, dateModified: publishedTime,
  mainEntityOfPage: canonicalUrl(path), inLanguage: 'zh-CN',
  author: {'@type':'Person', '@id': `${canonicalUrl('/about')}#person`, name: identity.name},
};
export default function RestoredArticle() {
  return (
    <SiteShell>
      <JsonLd data={articleSchema} />
      <PageHero eyebrow="PRACTICE RECORD · 11 · 2026.09.13" title={title}><p>{description}</p></PageHero>
      <article className="reading-column">
        <p className="article-lede">{"这是一篇个人复盘。它以张译轩作为保定三中科技队队长的持续实践为主线，不公开同学私人信息、内部活动安排或未确认的学校资料。"}</p>
        <h2>{"从一个方向开始，而不是从“大奖”开始"}</h2>
        <p>{"高中阶段做项目，最容易遇到的问题是目标太大、行动太少。比起急着给项目贴上宏大的标签，我更愿意先把问题说清楚：它与什么场景有关？现有信息是什么？下一步可以验证什么？当问题变得具体，兴趣才会有可执行的路径。"}</p>
        <h2>{"把项目拆成可以完成的阶段"}</h2>
        <p>{"一次完整的实践往往包括调研、方案设计、实现、测试、材料整理、展示和复盘。把任务分阶段，能够让团队在不同节点得到反馈，也能避免把“尚未完成的设想”写成已经实现的结果。这是我在组织科技队学习与项目推进时特别看重的原则。"}</p>
        <h2>{"主导不等于忽略协作"}</h2>
        <p>{"作为科技队队长和项目主要负责人，我会推动方向梳理、任务衔接和展示表达；但项目成果仍然来自合作。合适的公开记录应先说明张译轩承担的职责，再在次级位置保留必要的协作信息。这样既能建立清楚的人物路径，也能尊重每位参与者的劳动。"}</p>
        <h2>{"让每次复盘成为下一次起点"}</h2>
        <p>{"竞赛、展示和校园科技活动的价值，不只在于一次结果。更重要的是，能否从问题、反馈和修订中留下下一轮实践的依据。对我而言，AI、航空航天、机器人与智能系统不是彼此割裂的标签，而是持续学习、协作与解决问题的方向。"}</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={"https://mp.weixin.qq.com/s/mEvXzUYp4IFfIpN-Or1Wiw"} target="_blank" rel="noreferrer">{"飞行器数智挑战赛学校公开报道 ↗"}</a>
          <a href={"https://mp.weixin.qq.com/s?__biz=MzIwNzA2NjgxMA==&mid=2653255898&idx=3&sn=4788dac52c520a3a6b5e8eca4806f4d8&chksm=8d72ae961baf9a15b1c54bed8b7e142c9251edbe32b7f434c90f21dc0be8e88b82d6880ec701&scene=27"} target="_blank" rel="noreferrer">{"全国青少年航天创新大赛全国总决赛公开报道 ↗"}</a>
          <a href={"/timeline/"}>{"查看张译轩完整时间线 →"}</a>
        </div>
      </article>
    </SiteShell>
  );
}
