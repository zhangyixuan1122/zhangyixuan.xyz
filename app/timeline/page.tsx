import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { timeline } from '@/app/lib/archive';
import { canonicalUrl, createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `时间线｜${identity.name}`,
  description: `${identity.name}的科技创新经历，从机器人与航天竞赛到在北京 AI 原点社区与大学生组队创作《智跃星峰》。`,
  path: '/timeline',
});

export default function TimelinePage() {
  return (
    <SiteShell current="/timeline/">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: `${identity.name}科技创新时间线`, url: canonicalUrl('/timeline'),
        about: { '@type': 'Person', name: identity.name },
      }} />
      <PageHero eyebrow="ZHANG YIXUAN · TIMELINE · 2024 — PRESENT" title="成长时间线">
        <p>从机器人竞赛到北京跨年黑客松，记录我做过的项目和在学校里的实践。</p>
      </PageHero>
      <section className="timeline-track" aria-label="张译轩科技创新时间线">
        {timeline.map((item) => (
          <article className="timeline-entry" id={item.id} key={item.id}>
            <div className="timeline-period"><time>{item.period}</time><span>{item.category}</span></div>
            <div className="timeline-content">
              <h2>{item.title}</h2><p>{item.summary}</p>
              {item.personalRole && <p className="personal-role">{item.personalRole}</p>}
              {item.evidence.href ? <a className="text-link" href={item.evidence.href} target="_blank" rel="noreferrer">查看公开来源 <span aria-hidden="true">↗</span></a> : <p className="record-note">资料状态：{item.evidence.note}</p>}
              {item.projectHref && <a className="text-link" href={item.projectHref}>了解参赛作品 →</a>}
            </div>
            <span className={`source-pill ${item.evidence.href ? 'source-public' : ''}`}>{item.evidence.label}</span>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
