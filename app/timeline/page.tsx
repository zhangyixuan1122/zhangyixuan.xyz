import type { Metadata } from 'next';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { timeline, timelineSections } from '@/app/lib/archive';
import { canonicalUrl, createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `成长时间线｜${identity.name}`,
  description: '张译轩从机器人竞赛、飞行器挑战赛走向 AI 教育与航天项目的经历，收录清华大学现场答辩、两场黑客松、科技队与学生会工作。',
  path: '/timeline',
});

const images: Record<string, [string, string, string]> = {
  'beijing-hackathon-2026': ['beijing-hackathon-small','北京跨年黑客松颁奖合影','/awards/#beijing-hackathon-2026'],
  'thinkbridge-2026': ['thinkbridge','ThinkBridge 本地演示画面','/projects/#thinkbridge'],
};
export default function TimelinePage() {
  return (
    <SiteShell current="/timeline/">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: '张译轩的成长时间线', url: canonicalUrl('/timeline'),
        about: { '@id': canonicalUrl('/about')+'#person' },
        mainEntity: { '@type': 'ItemList', itemListElement: timeline.map((item,i) => ({
          '@type': 'ListItem', position: i+1, name: item.title, url: canonicalUrl('/timeline')+'#'+item.id,
        })) },
      }} />
      <PageHero eyebrow="TIMELINE" title="成长时间线">
        <p>2024 年，我参加了河北省青少年机器人竞赛。后来，我把问题从机器人带到月球基地、物理课堂和黑客松现场。</p>
      </PageHero>
      <nav className="jump" aria-label="按年份浏览">
        {timelineSections.map(g => <a href={'#'+g.key} key={g.key}>{g.label}</a>)}
      </nav>
      {timelineSections.map(group=>(
        <section className="year-block" key={group.key} id={group.key} aria-label={group.label}>
          <h2>{group.label}</h2>
          <div>
            {group.entries.map(item=>{
              const image=images[item.id];
              return (
                <article key={item.id} id={item.id} className="entry">
                  <div>
                    <p className="eyebrow">{item.period}　/　{item.category}</p>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <div className="entry-links">
                      {item.projectHref && <a href={item.projectHref}>{item.projectHref.startsWith('/articles')?'阅读笔记':'查看项目'} <ArrowRight size={15}/></a>}
                      {item.evidence.href ? <a href={item.evidence.href} target="_blank" rel="noreferrer">{item.evidence.label==='个人记录'?'个人参会记录':item.evidence.label==='项目档案'?'GitHub 记录':'查看来源'} <ArrowUpRight size={15}/></a> :
                        item.evidence.label==='现场照片'?<a href={'/awards/#'+item.id}>颁奖照片 <ArrowRight size={15}/></a>:<span>个人记录</span>}
                    </div>
                  </div>
                  {image && <a className="entry-shot" href={image[2]}><img loading="lazy" src={'/images/'+image[0]+'.webp'} alt={image[1]} /></a>}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </SiteShell>
  );
}
