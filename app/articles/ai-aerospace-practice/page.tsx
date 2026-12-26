import type { Metadata } from 'next';
import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity } from '@/app/lib/site';

const path = '/articles/ai-aerospace-practice';
const title = "从兴趣到实践：张译轩的 AI 与航空航天科技创新路径";
const description = "张译轩以个人学习与项目实践为主线，记录自己持续关注人工智能、航空航天与智能系统的原因和方法。";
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
      <PageHero eyebrow="PRACTICE RECORD · 09 · 2026.09.13" title={title}><p>{description}</p></PageHero>
      <article className="reading-column">
        <p className="article-lede">{"这是一篇由张译轩撰写的个人实践记录。它解释学习兴趣如何转化为项目行动；涉及竞赛事实时，以学校和赛事公开材料为准。"}</p>
        <h2>{"从“好奇”到一个具体问题"}</h2>
        <p>{"人工智能和航空航天最吸引我的地方，不只是技术名称本身，而是它们都要求人面对复杂系统：信息很多、条件有限、不同任务彼此影响。真正开始做项目后，我逐渐明白，兴趣需要落到一个可以被讨论和验证的问题上，才能成为持续的实践。"}</p>
        <h2>{"在不同场景中练习同一种能力"}</h2>
        <p>{"从机器人、飞行器数智挑战赛，到人工智能和航空航天相关项目，我反复练习的是同一件事：把一个大问题拆成目标、信息、约束和反馈。项目方向会变化，但调研、协作、展示和复盘的过程，会不断训练观察与表达能力。"}</p>
        <h2>{"把探索写进可公开的记录"}</h2>
        <p>{"《面向月球/火星基地的AI资源管家系统》是这条实践路径上的代表项目。作为项目主要负责人、第一作者，我在其中参与整体规划、技术路线、系统开发和展示答辩。项目不是对未来基地运行的定论，而是一次从资源管理与智能协同角度展开的学习和思考。"}</p>
        <h2>{"长期实践比一次展示更重要"}</h2>
        <p>{"科技竞赛带来展示机会，也让我更重视持续迭代。一次反馈可以指出方案的边界，一次复盘可以留下下一步的线索。未来我会继续围绕 AI、航空航天、机器人和智能系统学习，并把每一项适合公开的实践，沉淀为可核验、可交流的个人档案。"}</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={"https://mp.weixin.qq.com/s/mEvXzUYp4IFfIpN-Or1Wiw"} target="_blank" rel="noreferrer">{"飞行器数智挑战赛学校公开报道 ↗"}</a>
          <a href={"https://mp.weixin.qq.com/s?__biz=MzIwNzA2NjgxMA==&mid=2653255179&idx=6&sn=39fdaa7e406845542e39ed7c5fbc0b66&chksm=8d1c36634fedd7e2bb636b0246a0bde608e29d1aabbcfa097f3a7602d99dfe8a649c70cde1e8&scene=27"} target="_blank" rel="noreferrer">{"全国青少年航天创新大赛京津冀赛区公开报道 ↗"}</a>
          <a href={"https://mp.weixin.qq.com/s?__biz=MzIwNzA2NjgxMA==&mid=2653255898&idx=3&sn=4788dac52c520a3a6b5e8eca4806f4d8&chksm=8d72ae961baf9a15b1c54bed8b7e142c9251edbe32b7f434c90f21dc0be8e88b82d6880ec701&scene=27"} target="_blank" rel="noreferrer">{"全国青少年航天创新大赛全国总决赛公开报道 ↗"}</a>
        </div>
      </article>
    </SiteShell>
  );
}
