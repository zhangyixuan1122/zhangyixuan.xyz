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
    image: 'earthrise-cover',
    field: '航空航天',
    summary: '基地供电不足时，哪些设备应该先得到电力？',
  },
  {
    name: '智材学伴',
    href: '/projects/#zhicai-xueban',
    image: 'vesta-cover',
    field: '材料科学',
    summary: '让中学生在虚拟实验里探索材料的性质。',
  },
  {
    name: 'ThinkBridge',
    href: '/projects/#thinkbridge',
    image: 'thinkbridge',
    field: 'AI 教育',
    summary: '撤去提示，换一道题，我还能自己做出来吗？',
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
            我在保定三中读高中，担任<span>科技队队长</span>和<span>学生会宣传部部长</span>。我和伙伴们做过月球基地的 AI 资源管家，也把物理课上的难题做成了交互练习。
          </p>
          <div className="open-links">
            <a className="ink-link" href="#work">
              看我的项目 <ArrowDown size={17} />
            </a>
            <a className="plain-link" href="/timeline/">
              我的经历 <ArrowUpRight size={17} />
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
                  src={`/images/${item.image}.webp`}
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
          ThinkBridge 为原型截图，另两张题图来自 <a href="/projects/#photographs">NASA 影像档案</a>
        </p>
      </section>
      <section className="spotlight" aria-labelledby="hackathon-title">
        <a className="mini-poster" href={beijingHackathon.projectHref}>
          <img src="/images/xingfeng-poster-small.webp" width="800" height="1131" loading="lazy" alt="智跃星峰项目海报，查看作品详情" />
        </a>
        <div>
          <p className="eyebrow">2026.12.30 — 31　/　北京 · AI 原点社区</p>
          <h2 id="hackathon-title">智跃星峰</h2>
          <p className="poster-quote">回到过去，还是走向未知？</p>
          <p>在跨年黑客松上，我带着一位科技队队员，与两名大学生组队。我们用脚步和手势讲了一个关于选择的故事。玩家走过不同的星球，想办法读懂陌生的语言，最后决定把一座城市的能源留给谁。</p>
          <div className="entry-links">
            <a href={beijingHackathon.projectHref}>看作品与海报 <ArrowRight size={17}/></a>
            <a href={'/awards/#'+beijingHackathon.id}>团队二等奖 <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>
      <section className="columns">
        <div>
          <div className="section-head">
            <h2>经历选读</h2>
            <a href="/timeline/">完整时间线 <ArrowRight size={18} /></a>
          </div>
          <article>
            <time dateTime="2026-12-30">2026.12.30</time>
            <h3><a href="/timeline/#hackbridge-checkpoint">ThinkBridge 通过第二阶段审核</a></h3>
            <p>在 Hackbridge × neXus AI Hackathon 2027，我用一段 59 秒的演示展示了如何分别记录独立作答与求助后的作答。</p>
          </article>
          <article>
            <time dateTime="2026-09">2026.09</time>
            <h3><a href="/articles/zhicai-xueban/">带着《智材学伴》到清华大学答辩</a></h3>
            <p>我向评委介绍中学生如何在虚拟实验里探索材料的性质，作品获全球 AI+材料创新应用大赛优秀奖。</p>
          </article>
          <article id="verified-title">
            <time dateTime="2026-08">2026.08</time>
            <h3>
              <a href="/awards/">全国青少年航天创新大赛总决赛一等奖</a>
            </h3>
            <p>
              我负责《{identity.project}》的整体设计、软件开发和现场答辩，是项目第一作者。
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
