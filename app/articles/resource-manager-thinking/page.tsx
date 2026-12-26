import type { Metadata } from 'next';
import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { canonicalUrl, createArticleMetadata, identity } from '@/app/lib/site';

const path = '/articles/resource-manager-thinking';
const title = "从资源管理问题出发：月球/火星基地 AI 资源管家系统的项目思考";
const description = "张译轩围绕《面向月球/火星基地的AI资源管家系统》记录个人项目思考，以及资源监测、风险判断和任务协同之间的关系。";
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
      <PageHero eyebrow="PRACTICE RECORD · 10 · 2026.09.13" title={title}><p>{description}</p></PageHero>
      <article className="reading-column">
        <p className="article-lede">{"本页是张译轩对代表项目的个人项目笔记。它不公开未发布的数据、代码或内部材料，也不作超出公开报道的性能承诺。"}</p>
        <h2>{"为什么从资源管理切入"}</h2>
        <p>{"在月球或火星基地这样的想象场景里，资源从来不是孤立的数字。电力、水、氧气和环境状态会与生命维持、设备运行和任务安排相互影响。项目的起点因此不是做一个单纯的仪表盘，而是思考怎样让人更容易看见这些关联。"}</p>
        <h2>{"信息、风险与任务需要放在一起"}</h2>
        <p>{"公开报道介绍了项目对资源状态、风险判断、智能分析和调度建议的关注。我的理解是，系统面对的不是“有没有数据”，而是“在什么情况下、哪些变化值得优先关注”。当条件有限时，安全与核心任务的优先级必须被清楚呈现，后续的判断才有依据。"}</p>
        <h2>{"项目负责人应承担什么"}</h2>
        <p>{"作为项目主要负责人、第一作者，我参与了整体规划、技术路线设计、软件系统开发、人工智能模块设计和展示答辩。这个角色并不意味着项目脱离协作：测试、材料整理和展示完善等工作同样需要团队共同完成。准确记录个人职责与协作事实，是项目公开表达的一部分。"}</p>
        <h2>{"把系统思维留给下一次迭代"}</h2>
        <p>{"这项实践让我更关注“监测—判断—建议—反馈”之间的闭环。它既是一个深空基地的项目设想，也是一种处理复杂问题的学习方法。未来如有适宜公开的新材料，会在不涉及隐私、未公开代码和内部资料的前提下继续补充。"}</p>
        <div className="article-sources">
          <p className="eyebrow">PUBLIC SOURCES</p>
          <a href={"https://mp.weixin.qq.com/s?__biz=MzIwNzA2NjgxMA==&mid=2653255179&idx=6&sn=39fdaa7e406845542e39ed7c5fbc0b66&chksm=8d1c36634fedd7e2bb636b0246a0bde608e29d1aabbcfa097f3a7602d99dfe8a649c70cde1e8&scene=27"} target="_blank" rel="noreferrer">{"全国青少年航天创新大赛京津冀赛区公开报道 ↗"}</a>
          <a href={"https://mp.weixin.qq.com/s?__biz=MzIwNzA2NjgxMA==&mid=2653255898&idx=3&sn=4788dac52c520a3a6b5e8eca4806f4d8&chksm=8d72ae961baf9a15b1c54bed8b7e142c9251edbe32b7f434c90f21dc0be8e88b82d6880ec701&scene=27"} target="_blank" rel="noreferrer">{"全国青少年航天创新大赛全国总决赛公开报道 ↗"}</a>
          <a href={"/projects/"}>{"查看官网项目档案 →"}</a>
        </div>
      </article>
    </SiteShell>
  );
}
