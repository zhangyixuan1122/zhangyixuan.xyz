import type { Metadata } from 'next';

import { PageHero, SiteShell } from '@/app/components/site-shell';
import { campusPractice, exchanges } from '@/app/lib/archive';
import { createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `校园与长期科技实践｜${identity.name}`,
  description: `${identity.name}作为保定三中科技队队长的校园职务、科技节活动与长期科技实践记录。`,
  path: '/campus',
});

export default function CampusPage() {
  return (
    <SiteShell current="/campus/">
      <PageHero eyebrow="ZHANG YIXUAN · CAMPUS · LONG-TERM PRACTICE" title="校园实践与交流">
        <p>在保定三中，我和科技队的伙伴一起做项目，也参与学生会宣传和校园科技活动。</p>
      </PageHero>
      <section className="archive-grid" aria-label="校园与长期实践记录">
        {[...campusPractice, ...exchanges].map((item, index) => (
          <article className="record-card" key={item.id}>
            <span className="record-index">0{index + 1}</span><p className="eyebrow">{item.period} · {item.category}</p>
            <h2>{item.title}</h2><p>{item.summary}</p>
            <div className="record-footer"><span className="source-pill">{item.evidence.label}</span>{item.evidence.href ? <a href={item.evidence.href} className="text-link" target="_blank" rel="noreferrer">{item.evidence.label === '个人记录' ? '个人档案' : '阅读报道'} ↗</a> : <span className="record-note">{item.evidence.note}</span>}</div>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
