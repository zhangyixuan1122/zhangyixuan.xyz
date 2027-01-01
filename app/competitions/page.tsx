import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { awards } from '@/app/lib/archive';
import { canonicalUrl, createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `科技竞赛｜${identity.name}`,
  description: `${identity.name}的科技竞赛记录，涵盖北京 AI 原点社区跨年黑客松、机器人、飞行器、航天创新和 AI 材料科学等赛事。`,
  path: '/competitions',
});

export default function CompetitionsPage() {
  return (
    <SiteShell current="/competitions/">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${identity.name}科技竞赛记录`, url: canonicalUrl('/competitions') }} />
      <PageHero eyebrow="ZHANG YIXUAN · COMPETITIONS" title="科技竞赛">
        <p>从机器人、飞行器，到航天大赛与跨年黑客松。这里记录了每次参赛的作品、分工和结果。</p>
      </PageHero>
      <section className="competition-list">
        {awards.map((item, index) => (
          <article className="competition-row" id={item.id} key={item.id}>
            <span className="record-index">0{index + 1}</span>
            <div><p className="eyebrow">{item.period} · {item.category}</p><h2>{item.title}</h2></div>
            <div>
              {item.personalRole && <p className="personal-role">{item.personalRole}</p>}
              <p>{item.summary}</p>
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
