import type { Metadata } from 'next';

import { PageHero, SiteShell } from '@/app/components/site-shell';
import { beijingHackathon } from '@/app/lib/archive';
import { createMetadata, identity, sourceLinks } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `项目｜${identity.name}的核心项目档案`,
  description: `张译轩（${identity.brand}）的项目档案，收录跨年黑客松作品《智跃星峰》、ThinkBridge AI 私人导师、智材学伴、AI资源管家系统与AI交通路网项目。`,
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <SiteShell current="/projects/">
      <PageHero eyebrow="ZHANG YIXUAN · PROJECT ARCHIVE" title="项目">
        <p>月球基地的电力如何分配？撤掉 AI 的提示后，学生能自己解题吗？这些问题是我做项目的起点。</p>
      </PageHero>

      <section className="project-detail-hero" id="ai-resource-manager">
        <a className="project-plate" href="#photographs" aria-label="查看配图来源"><img alt="月球地平线上方的地球" src="/images/earthrise.webp" loading="eager" /></a>
        <div>
          <p className="eyebrow">01　航空航天</p>
          <h2>{identity.project}</h2>
          <p className="personal-role">主要负责人 / 第一作者：张译轩</p>
          <p>
            一个面向未来月球、火星基地的智能资源管理仿真系统。项目从资源受限与安全优先的深空基地运行情境出发，探索资源监测、风险判断、智能分析与调度建议构成的工作闭环。
          </p>
          <div className="source-inline">
            <a href={sourceLinks.regional} target="_blank" rel="noreferrer">查看赛区报道 ↗</a>
            <a href={sourceLinks.national} target="_blank" rel="noreferrer">查看全国赛报道 ↗</a>
            <a href={sourceLinks.githubResourceManager} target="_blank" rel="noreferrer">GitHub 项目档案 ↗</a>
            <a href={sourceLinks.giteeLab} target="_blank" rel="noreferrer">Gitee · {identity.brand} ↗</a>
            <a href={sourceLinks.zhihuResourceManager} target="_blank" rel="noreferrer">知乎项目说明 ↗</a>
          </div>
        </div>
      </section>

      <section className="system-map" aria-labelledby="system-title">
        <div className="section-heading">
          <p className="eyebrow">系统设计</p>
          <h2 id="system-title">从监测到反馈的资源管理闭环</h2>
          <p>下列内容根据公开报道整理，不代表对系统性能作超出公开材料的承诺。</p>
        </div>
        <ol className="system-flow">
          <li><span>01</span><strong>资源监测</strong><p>关注电力、水、氧气、温度、湿度、光照等关键资源状态。</p></li>
          <li><span>02</span><strong>风险判断</strong><p>当资源出现异常或短缺时，识别需要关注的风险。</p></li>
          <li><span>03</span><strong>智能分析</strong><p>结合不同功能区域的重要程度，辅助解释资源状态与风险。</p></li>
          <li><span>04</span><strong>调度建议</strong><p>在优先保障生命安全与核心系统运行的前提下，生成资源调度建议。</p></li>
          <li><span>05</span><strong>信息反馈</strong><p>形成可追踪的管理闭环，为后续理解与迭代提供信息基础。</p></li>
        </ol>
      </section>

      <section className="detail-grid">
        <article className="detail-card">
          <p className="eyebrow">应用场景</p>
          <h3>深空基地的资源约束</h3>
          <p>公开报道描述的系统以生命维持、能源、植物培养、实验与控制等功能区域为场景，讨论未来深空基地的资源管理问题。</p>
        </article>
        <article className="detail-card">
          <p className="eyebrow">个人分工</p>
          <h3>项目主导与协作记录</h3>
          <p>公开报道记载：张译轩作为项目负责人，承担整体规划、技术路线设计、软件系统开发、人工智能模块设计及项目展示答辩等工作。协作成员付家瑄参与系统测试、项目完善、材料整理和展示。</p>
        </article>
        <article className="detail-card">
          <p className="eyebrow">延伸阅读</p>
          <h3>项目设计笔记</h3>
          <p><a href="/articles/resource-manager-thinking/">当资源不够用时，系统应该先考虑什么？阅读我的项目思考 →</a></p>
        </article>
      </section>

      <section className="secondary-project" id="zhicai-xueban" aria-labelledby="project-two-title">
        <a className="project-plate" href="#photographs" aria-label="查看配图来源"><img alt="陨石薄片的偏光显微影像" src="/images/vesta-cover.webp" loading="lazy" /></a>
        <div>
          <p className="eyebrow">02　材料科学教育</p>
          <h2 id="project-two-title">智材学伴——面向中学生的AI材料科学探究式学习平台</h2>
          <p className="personal-role">主要负责人 / 第一作者：张译轩</p>
          <p>该作品进入2026年全球AI+材料创新应用大赛决赛，在清华大学完成展示与现场答辩，并获得优秀奖（证书所载）及赛事认可。公开报道记录了课程检索、AI辅助答疑和虚拟材料实验等设计；未公开的教学效果不作推断。</p>
          <dl className="project-facts">
            <div><dt>方向</dt><dd>AI + 材料科学 + 教育</dd></div>
            <div><dt>公开状态</dt><dd>决赛答辩完成 / 优秀奖</dd></div>
            <div><dt>来源</dt><dd>2026.10.06 公开报道及证书</dd></div>
          </dl>
          <div className="source-inline"><a href="/articles/zhicai-xueban/">完整项目记录 →</a><a href={sourceLinks.materials} target="_blank" rel="noreferrer">学校初赛报道 ↗</a><a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">初赛搜狐转载 ↗</a><a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">决赛报道 ↗</a><a href={sourceLinks.githubMaterials} target="_blank" rel="noreferrer">GitHub 档案 ↗</a></div>
        </div>
      </section>

      <section className="secondary-project" aria-labelledby="project-three-title">
        <a className="project-plate" href="#photographs" aria-label="查看配图来源"><img alt="从国际空间站俯瞰巴黎的城市灯光" src="/images/paris.webp" loading="lazy" /></a>
        <div>
          <p className="eyebrow">03　智能交通</p>
          <h2 id="project-three-title">广深组合型人工智能交通路网分析系统</h2>
          <p className="personal-role">主要负责人 / 第一作者：张译轩</p>
          <p>公开获奖项目名单将该作品列为计算机科学与信息技术方向的集体项目。张译轩作为项目主要负责人，与协作成员田运嘉、付家瑄获得第40届保定市青少年科技创新大赛三等奖。</p>
          <dl className="project-facts">
            <div><dt>方向</dt><dd>计算机科学与信息技术</dd></div>
            <div><dt>公开成果</dt><dd>第40届保定市青少年科技创新大赛三等奖</dd></div>
            <div><dt>协作信息</dt><dd>集体项目；成员信息见公开名单</dd></div>
          </dl>
          <a className="text-link" href={sourceLinks.localInnovation} target="_blank" rel="noreferrer">打开获奖项目名单（PDF） <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="secondary-project" aria-labelledby="thinkbridge-title">
        <div className="project-question">看懂了，<br/>就会做了吗？</div>
        <div>
          <p className="eyebrow">04　AI 教育</p>
          <h2 id="thinkbridge-title">ThinkBridge — AI 私人导师</h2>
          <p className="personal-role">项目开发：张译轩 / {identity.brand}</p>
          <p>帮助学生从看懂答案走向独立解题：先诊断，提供分级提示，撤去帮助后独立检测，再记录学习反馈。项目处于原型验证阶段，实际教学效果仍待验证。</p>
          <div className="source-inline">
            <a href="/articles/thinkbridge/">项目与验证记录 →</a>
            <a href={sourceLinks.githubThinkBridge} target="_blank" rel="noreferrer">GitHub 档案 ↗</a>
            <a href={sourceLinks.thinkBridgeCrp} target="_blank" rel="noreferrer">CRP 公开设计 ↗</a>
          </div>
        </div>
      </section>

      <section className="secondary-project" id="zhiyue-xingfeng" aria-labelledby="zhiyue-title">
        <a className="project-plate" href="#photographs" aria-label="查看配图来源"><img alt="火星沙丘的轨道影像" src="/images/meridiani.webp" loading="lazy" /></a>
        <div>
          <p className="eyebrow">05　北京黑客松 · {beijingHackathon.period}</p>
          <h2 id="zhiyue-title">智跃星峰</h2>
          <p className="personal-role">{beijingHackathon.personalRole}</p>
          <p>在北京 AI 原点社区举办的“原点之光·科技奇妙夜”跨年黑客松上，张译轩带着一名保定三中科技队队员，与两名大学生组成 4 Climbing 团队。</p>
          <p>四人用一款科幻互动游戏回应赛题“未竟之事”。在“折环街”，玩家擦拭玻璃，找回城市往日的影像。到了地下控制室，玩家必须做出选择。城市最后的能源，该用来保存过去的记忆，还是留给未来？</p>
          <dl className="project-facts">
            <div><dt>赛事</dt><dd>AI 创想跨年造物局黑客松</dd></div>
            <div><dt>作品形式</dt><dd>科幻互动游戏</dd></div>
            <div><dt>参赛结果</dt><dd>团队二等奖（本人提供）</dd></div>
          </dl>
          <div className="source-inline">
            <a href={`/awards/#${beijingHackathon.id}`}>查看团队荣誉 →</a>
            <a href="https://www.ccaiclass.com/events" target="_blank" rel="noreferrer">活动日历 · 赛程与主题 ↗</a>
          </div>
        </div>
      </section>

      <section className="note-panel">
        <p className="eyebrow">GITEE · PUBLIC ARCHIVES</p>
        <h2>国内公开技术档案</h2>
        <p>下列 Gitee 仓库与 GitHub 共同构成张译轩的公开技术身份与项目说明入口。仓库仅收录适宜公开的内容。</p>
        <div className="source-inline"><a href={sourceLinks.giteeProfile} target="_blank" rel="noreferrer">张译轩公开档案 ↗</a><a href={sourceLinks.giteeLab} target="_blank" rel="noreferrer">{identity.brand} ↗</a><a href={sourceLinks.giteeWebsite} target="_blank" rel="noreferrer">个人官网源代码 ↗</a></div>
      </section>
      <section className="note-panel"><p className="eyebrow">PUBLIC PORTFOLIO</p><p><a href={sourceLinks.githubPortfolio} target="_blank" rel="noreferrer">查看完整 GitHub 科技作品集 ↗</a></p></section>
      <details className="photo-sources" id="photographs" open>
        <summary>题图来源</summary>
        <p>配图用于说明项目主题，均为公开的科学影像。</p>
        <ul>
          <li><a href="https://science.nasa.gov/resource/harrison-jack-schmitt-busy-on-the-moon-apollo-17/">阿波罗 17 号，月面考察</a> · NASA</li>
          <li><a href="https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/">地出</a> · NASA / Bill Anders</li>
          <li><a href="https://science.nasa.gov/photojournal/rocks-from-vesta-part-1-eucrites/">陨石薄片</a> · NASA / JPL-Caltech / Hap McSween (University of Tennessee), Andrew Beck &amp; Tim McCoy (Smithsonian Institution)</li>
          <li><a href="https://science.nasa.gov/earth/earth-observatory/paris-at-night-88348/">巴黎夜景</a> · NASA Earth Observatory / ISS Crew Earth Observations</li>
          <li><a href="https://science.nasa.gov/photojournal/two-color-dunes-in-meridiani-terra/">火星沙丘</a> · NASA / JPL-Caltech / University of Arizona</li>
        </ul>
      </details>
    </SiteShell>
  );
}
