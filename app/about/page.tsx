import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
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
          <a href="/awards/#beijing-hackathon-2026"><img className="about-image" src="/images/beijing-hackathon-small.webp" width="800" height="533" alt="北京跨年黑客松颁奖合影" /></a>
          <a className="photo-credit" href="/awards/#beijing-hackathon-2026">北京 · 星巡 4climbing 团队颁奖现场 ↗</a>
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
          <p>作为资源管家项目的主要负责人和第一作者，我负责整体规划、软件开发、AI 模块设计和展示答辩。2026 年，作品先后获得全国青少年航天创新大赛京津冀赛区选拔赛和全国总决赛高中组一等奖。</p>
          <h2>把问题带回课堂</h2>
          <p>做《智材学伴》时，我把注意力转向中学生怎样通过虚拟实验了解材料科学。我在清华大学完成了全球 AI+材料创新应用大赛的决赛答辩，作品获优秀奖。同期我还参加了科创训练营并取得结业证书。</p>
          <p>2026 年 6 月 13 日和 7 月 11 日，我参加了两期 AI+材料技术沙龙。第一期在清华大学材料学院举行，讨论科研基础设施和大模型应用。第二期讲到了钢铁生产与高通量实验。<a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">技术沙龙记录 ↗</a></p><p>在 ThinkBridge 里，我继续追问一个学习中的问题。学生看懂 AI 的解题过程后，再给一道类似的题，能自己做出来吗？我把高中物理静电场作为第一组练习。12 月 30 日，项目通过 Hackbridge × neXus AI Hackathon 2027 第二阶段审核。<a href="/articles/thinkbridge/">查看原型和验证进度 →</a></p>
          <h2>和不同年龄的伙伴组队</h2>
          <p>2026 年 12 月 30 日至 31 日，我带领一名保定三中科技队队员参加北京 AI 原点社区的跨年黑客松。我们与两名大学生组成「星巡 4climbing」，围绕“未竟之事”创作了《智跃星峰》，获得团队二等奖。<a href="/projects/#zhiyue-xingfeng">看作品海报 →</a></p>
          <h2>在校园里讲清楚一个项目</h2>
          <p>在学校科技节和科技市集，我和队友向同学介绍作品。在学生会宣传部，我也参与校园宣传和活动组织。把一套系统讲给第一次接触它的人听，是我做项目之外的另一项练习。</p>
          <p>我还参加过 HICOOL 峰会和 2026 世界机器人大会。两次参会经历都收在我的<a href={sourceLinks.githubPortfolio} target="_blank" rel="noreferrer">个人交流记录 ↗</a>中。</p>
          <div className="source-inline">
            <a href="/timeline/">完整时间线 →</a><a href="/media/">学校与媒体报道 →</a><a href="/campus/">校园实践 →</a>
            <a href={sourceLinks.github} target="_blank" rel="noreferrer">GitHub · {identity.brand} ↗</a>
            <a href={sourceLinks.gitee} target="_blank" rel="noreferrer">Gitee ↗</a>
            <a href={sourceLinks.zhihu} target="_blank" rel="noreferrer">知乎 ↗</a>
          </div>
        </article>
      </section>

    </SiteShell>
  );
}
