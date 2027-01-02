import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { beijingHackathon } from '@/app/lib/archive';
import { canonicalUrl, createMetadata, identity, personSchema, sourceLinks } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `关于 ${identity.name}｜公开人物档案`,
  description: `${identity.name}（${identity.englishName} / ${identity.brand}）的个人档案，记录全国青少年航天创新大赛一等奖、智材学伴、ThinkBridge 与北京跨年黑客松作品《智跃星峰》。`,
  path: '/about',
});

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${canonicalUrl('/about')}#profile`,
  url: canonicalUrl('/about'),
  mainEntity: { ...personSchema, '@context': undefined },
};

export default function AboutPage() {
  return (
    <SiteShell current="/about/">
      <JsonLd data={profileSchema} />
      <PageHero eyebrow="PROFILE PAGE · VERIFIED IDENTITY" title="关于我">
        <p>我是张译轩，在保定市第三中学读高中，担任科技队队长、学生会宣传部部长。</p>
      </PageHero>

      <section className="profile-grid">
        <aside className="profile-card">
          <img className="about-image" src="/images/apollo-17.webp" alt="阿波罗 17 号月面考察，图片来自 NASA" /><a className="photo-credit" href="/projects/#photographs">月面考察 · NASA</a>
          <dl>
            <div><dt>中文姓名</dt><dd>{identity.name}</dd></div>
            <div><dt>English name</dt><dd>{identity.englishName}</dd></div>
            <div><dt>校园职务</dt><dd>{identity.title}<br />学生会宣传部部长</dd></div>
            <div><dt>个人定位</dt><dd>高中生科技创新实践者</dd></div>
            <div><dt>学校</dt><dd>{identity.school}</dd></div>
            <div><dt>关注方向</dt><dd>人工智能 / 航空航天 / 智能系统</dd></div>
          </dl>
        </aside>
        <article className="long-copy">
          <h2>从机器人到月球基地</h2>
          <p>我叫张译轩，Zhang Yixuan。2024 年我参加了河北省青少年机器人竞赛，后来又带着科技队的同学参加飞行器数智挑战赛。做这些项目时，我喜欢琢磨机器接收到信息之后，该怎样决定下一步做什么。</p>
          <p>在《广深组合型人工智能交通路网分析系统》里，我们关注的是城市道路。到了《面向月球/火星基地的AI资源管家系统》，问题变成了如何在补给困难的环境里分配有限的水、电和氧气。</p>
          <p>作为资源管家项目的主要负责人和第一作者，我参与了整体规划、软件开发、AI 模块设计和展示答辩。2026 年，作品先后获得全国青少年航天创新大赛京津冀赛区选拔赛和全国总决赛高中组一等奖。</p>
          <h2>把问题带回课堂</h2>
          <p>做《智材学伴》时，我把注意力转向中学生怎样通过虚拟实验了解材料科学。我在清华大学完成了全球 AI+材料创新应用大赛的决赛答辩，作品获优秀奖。同期我还参加了科创训练营并取得结业证书。</p>
          <p>在 ThinkBridge 里，我继续追问一个学习中的问题。学生看懂 AI 的解题过程后，再给一道类似的题，能自己做出来吗？我已经公开了本地原型演示，实际教学效果还有待验证。</p>
          <h2>和不同年龄的伙伴组队</h2>
          <p>2026 年 12 月 30 日至 31 日，我带领一名保定三中科技队队员参加北京 AI 原点社区的跨年黑客松。我们与两名大学生组成 4 Climbing 团队，围绕“未竟之事”创作《智跃星峰》，获得团队二等奖（本人记录）。</p>
          <div className="source-inline">
            <a href={sourceLinks.regional} target="_blank" rel="noreferrer">京津冀赛区公开报道 ↗</a>
            <a href={sourceLinks.national} target="_blank" rel="noreferrer">全国总决赛公开报道 ↗</a>
            <a href={sourceLinks.materials} target="_blank" rel="noreferrer">AI+材料大赛学校初赛报道 ↗</a>
            <a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">初赛搜狐转载报道 ↗</a>
            <a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">AI+材料大赛决赛与训练营报道 ↗</a>
            <a href={sourceLinks.localInnovation} target="_blank" rel="noreferrer">保定市科创大赛获奖名单（PDF） ↗</a>
            <a href={sourceLinks.github} target="_blank" rel="noreferrer">GitHub · {identity.brand} ↗</a>
            <a href={sourceLinks.gitee} target="_blank" rel="noreferrer">Gitee · {identity.brand} ↗</a>
            <a href={sourceLinks.zhihu} target="_blank" rel="noreferrer">知乎 · 张译轩 · {identity.brand} ↗</a>
            <a href="/articles/thinkbridge/">ThinkBridge 项目说明 →</a>
            <a href={beijingHackathon.projectHref}>黑客松作品《智跃星峰》 →</a>
            <a href="/timeline/">完整时间线 →</a>
            <a href="/research/">研究与探索 →</a>
          </div>
        </article>
      </section>

    </SiteShell>
  );
}
