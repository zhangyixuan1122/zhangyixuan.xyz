import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { SiteShell } from '@/app/components/site-shell';
import { SkyGallery } from '@/app/components/sky-gallery';
import { beijingHackathon } from '@/app/lib/archive';
import { createMetadata, identity, sourceLinks } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `张译轩 Zhang Yixuan｜${identity.brand} · AI、航空航天与智能系统`,
  description: identity.description,
});

const selected = [
  {
    name: '月球与火星基地的 AI 资源管家',
    href: '/projects/#ai-resource-manager',
    image: 'earthrise',
    field: '航空航天',
    summary: '基地供电不足时，哪些设备应该先得到电力？',
  },
  {
    name: '智材学伴',
    href: '/projects/#zhicai-xueban',
    image: 'vesta',
    field: '材料科学',
    summary: '让中学生在虚拟实验里探索材料的性质。',
  },
  {
    name: '智跃星峰',
    href: beijingHackathon.projectHref,
    image: 'meridiani',
    field: '交互叙事',
    summary: '在四种未来文明里，玩家的选择会留下什么？',
  },
];

const notes = [
  [
    '2026.12.28',
    '我怎样记录一次项目里做过的事',
    '/articles/public-project-records/',
  ],
  ['2026.12.26', 'ThinkBridge，撤去 AI 提示之后', '/articles/thinkbridge/'],
  [
    '2026.09.13',
    '从一个兴趣开始，和科技队一起做项目',
    '/articles/technology-team-practice/',
  ],
];

export default function Home() {
  return (
    <SiteShell current="/">
      <section className="opening" aria-labelledby="name">
        <div className="introduction">
          <h1 id="name">
            {identity.name}
            <em>{identity.englishName}</em>
          </h1>
          <p>
            我在保定三中读高中，是科技队队长，也是<span>学生会宣传部部长。</span>我喜欢研究怎样用 AI 管理月球基地的资源，也在尝试让 AI
            帮助同学独立解题。
          </p>
          <div className="open-links">
            <a className="ink-link" href="#work">
              看我的项目 <ArrowDown size={17} />
            </a>
            <a className="plain-link" href="/about/">
              关于我 <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <SkyGallery />
      </section>
      <section id="work" className="shelf">
        <div className="section-head">
          <h2>精选项目</h2>
          <a href="/projects/">
            全部项目 <ArrowRight size={18} />
          </a>
        </div>
        <div className="selection">
          {selected.map((item) => (
            <a key={item.href} href={item.href}>
              <div className="cover">
                <img
                  alt=""
                  width="720"
                  height="465"
                  src={`/images/${item.image}-cover.webp`}
                />
              </div>
              <small>{item.field}　/　2026</small>
              <h3>
                {item.name}
                <ArrowUpRight size={20} />
              </h3>
              <p>{item.summary}</p>
            </a>
          ))}
        </div>
        <p className="credits">
          题图来自 <a href="/projects/#photographs">NASA 影像档案</a>
        </p>
      </section>
      <section className="columns">
        <div>
          <div className="section-head">
            <h2>近况</h2>
            <a href="/timeline/">
              时间线 <ArrowRight size={18} />
            </a>
          </div>
          <article id="hackathon-title">
            <time dateTime="2026-12-31">2026.12.31</time>
            <h3>
              <a href={beijingHackathon.projectHref}>在北京参加跨年黑客松</a>
            </h3>
            <p>
              我带着一名科技队队员，和两名大学生组成 4 Climbing 团队，在北京 AI
              原点社区完成了科幻互动作品《智跃星峰》。
            </p>
          </article>
          <article id="verified-title">
            <time dateTime="2026-08">2026.08</time>
            <h3>
              <a href="/awards/">全国青少年航天创新大赛总决赛一等奖</a>
            </h3>
            <p>
              我作为主要负责人和第一作者参与的《{identity.project}
              》获得高中组一等奖。
              <a href={sourceLinks.national} target="_blank" rel="noreferrer">
                查看报道
              </a>
            </p>
          </article>
        </div>
        <div>
          <div className="section-head">
            <h2>项目笔记</h2>
            <a href="/articles/">
              全部文章 <ArrowRight size={18} />
            </a>
          </div>
          {notes.map(([date, title, url]) => (
            <a key={url} className="note-link" href={url}>
              <time>{date}</time>
              <h3>
                {title}
                <ArrowUpRight size={18} />
              </h3>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
