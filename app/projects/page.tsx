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

      <nav className="jump" aria-label="跳转到项目">
        <a href="#ai-resource-manager">资源管家</a><a href="#zhicai-xueban">智材学伴</a>
        <a href="#traffic-network">交通路网</a><a href="#thinkbridge">ThinkBridge</a><a href="#zhiyue-xingfeng">智跃星峰</a>
      </nav>
      <section className="project-detail-hero" id="ai-resource-manager">
        <a className="project-plate" href="#photographs" aria-label="查看配图来源"><img alt="月球地平线上方的地球" src="/images/earthrise.webp" loading="eager" /></a>
        <div>
          <p className="eyebrow">01　航空航天</p>
          <h2>{identity.project}</h2>
          <p className="personal-role">主要负责人 / 第一作者：张译轩</p>
          <p>
            如果基地供电突然不足，哪些实验可以暂停？哪些设备必须持续运转？我在仿真系统中把基地分为生命维持舱、能源舱、植物培养舱、实验舱和控制中心，按任务的紧迫程度安排资源。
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
          <h2 id="system-title">一次供电紧张时，系统能做什么？</h2>
          <p>以电力为例，判断供电是否充足只是第一步。接下来还要解释为什么要优先保障某个舱室。</p>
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
          <p>在月球和火星，补给无法随时抵达。一次调度要同时考虑眼前的用电需求和接下来可能出现的资源短缺。</p>
        </article>
        <article className="detail-card">
          <p className="eyebrow">个人分工</p>
          <h3>从软件开发到杭州答辩</h3>
          <p>我负责规划技术路线、编写软件、设计 AI 模块和答辩。队友参与测试、整理材料和展示。我们在杭州举行的全国总决赛中获得高中组一等奖。</p>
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
          <p>该作品进入2026年全球AI+材料创新应用大赛决赛，获优秀奖。我在清华大学现场展示了课程检索、AI 辅助答疑与虚拟材料实验，并围绕技术验证和未来的课堂应用回答评委提问。</p>
          <dl className="project-facts">
            <div><dt>方向</dt><dd>AI + 材料科学 + 教育</dd></div>
            <div><dt>公开状态</dt><dd>决赛答辩完成 / 优秀奖</dd></div>
            <div><dt>来源</dt><dd>2026.10.06 公开报道及证书</dd></div>
          </dl>
          <div className="source-inline"><a href="/articles/zhicai-xueban/">完整项目记录 →</a><a href={sourceLinks.materials} target="_blank" rel="noreferrer">学校初赛报道 ↗</a><a href={sourceLinks.materialsPreliminaryReprint} target="_blank" rel="noreferrer">初赛搜狐转载 ↗</a><a href={sourceLinks.materialsFinal} target="_blank" rel="noreferrer">决赛报道 ↗</a><a href={sourceLinks.githubMaterials} target="_blank" rel="noreferrer">GitHub 档案 ↗</a></div>
        </div>
      </section>

      <section className="secondary-project" id="traffic-network" aria-labelledby="project-three-title">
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

      <section className="secondary-project" id="thinkbridge" aria-labelledby="thinkbridge-title">
        <figure className="product-shot">
          <a href={sourceLinks.thinkBridgeDemo} target="_blank" rel="noreferrer">
            <img src="/images/thinkbridge.webp" width="1280" height="800" loading="lazy" alt="ThinkBridge 静电场练习界面，打开 GitHub 演示" />
          </a>
          <figcaption>高中物理 · 静电场练习　/　访客模式录屏</figcaption>
        </figure>
        <div>
          <p className="eyebrow">04　AI 教育</p>
          <h2 id="thinkbridge-title">ThinkBridge — AI 私人导师</h2>
          <p className="personal-role">项目开发：张译轩 / {identity.brand}</p>
          <p>我从高中物理的静电场开始。练习时，AI 先问学生怎么判断电场方向，再逐步给出提示。换一道新题后，提示撤掉，系统把独立首答和求助后的作答分开记录。</p><p>2026 年 12 月 30 日，ThinkBridge 通过 Hackbridge × neXus AI Hackathon 2027 第二阶段审核。公开演示展示了本地原型的操作过程，学习效果仍待验证。</p>
          <div className="source-inline">
            <a href={sourceLinks.thinkBridgeDemo} target="_blank" rel="noreferrer">59 秒功能演示 ↗</a><a href="/articles/thinkbridge/">项目与验证记录 →</a>
            <a href={sourceLinks.githubThinkBridge} target="_blank" rel="noreferrer">GitHub 档案 ↗</a>
            <a href={sourceLinks.thinkBridgeCrp} target="_blank" rel="noreferrer">CRP 公开设计 ↗</a>
          </div>
        </div>
      </section>

      <section className="secondary-project" id="zhiyue-xingfeng" aria-labelledby="zhiyue-title">
        <figure className="poster-print">
          <a href="/images/xingfeng-poster.webp" target="_blank" rel="noreferrer">
            <img width="1600" height="2263" src="/images/xingfeng-poster.webp" loading="lazy" alt="《智跃星峰》海报。回到过去，还是走向未知？点击查看大图" />
          </a>
          <figcaption>星巡 4climbing · 作品海报　<a href="/images/xingfeng-poster.webp" target="_blank" rel="noreferrer">放大查看 ↗</a></figcaption>
        </figure>
        <div>
          <p className="eyebrow">05　北京黑客松 · {beijingHackathon.period}</p>
          <h2 id="zhiyue-title">智跃星峰</h2>
          <p className="personal-role">{beijingHackathon.personalRole}</p>
          <p>在北京 AI 原点社区，我带领一名保定三中科技队队员，与两位大学生组成「星巡 4climbing」。我们围绕“未竟之事”创作了这款科幻互动游戏。</p>
          <p>玩家靠迈步探索星球，用手势指认事物，尝试破译异星语言。在“折环街”，玩家擦拭玻璃，找回城市往日的影像。到了地下控制室，玩家必须做出选择。城市最后的能源，该用来保存过去的记忆，还是留给未来？</p>
          <dl className="project-facts">
            <div><dt>赛事</dt><dd>AI 创想跨年造物局黑客松</dd></div>
            <div><dt>作品形式</dt><dd>科幻互动游戏</dd></div>
            <div><dt>参赛结果</dt><dd>团队二等奖</dd></div>
          </dl>
          <div className="source-inline">
            <a href={`/awards/#${beijingHackathon.id}`}>查看颁奖合影 →</a>
            <a href="https://www.ccaiclass.com/events" target="_blank" rel="noreferrer">活动日历 · 赛程与主题 ↗</a>
          </div>
        </div>
      </section>

      <section className="note-panel">
        <p className="eyebrow">GITEE · PUBLIC ARCHIVES</p>
        <h2>国内公开技术档案</h2>
        <p>我的项目笔记和网站源码也可以在 Gitee 浏览。</p>
        <div className="source-inline"><a href={sourceLinks.giteeProfile} target="_blank" rel="noreferrer">张译轩公开档案 ↗</a><a href={sourceLinks.giteeLab} target="_blank" rel="noreferrer">{identity.brand} ↗</a><a href={sourceLinks.giteeWebsite} target="_blank" rel="noreferrer">个人官网源代码 ↗</a></div>
      </section>
      <section className="note-panel"><p className="eyebrow">PUBLIC PORTFOLIO</p><p><a href={sourceLinks.githubPortfolio} target="_blank" rel="noreferrer">查看完整 GitHub 科技作品集 ↗</a></p></section>
      <details className="photo-sources" id="photographs" open>
        <summary>题图来源</summary>
        <p>《智跃星峰》使用参赛作品海报，ThinkBridge 使用公开演示截图。下列科学影像用于说明项目主题。</p>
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
