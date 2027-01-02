import type { Metadata } from 'next';

import { JsonLd } from '@/app/components/schema';
import { PageHero, SiteShell } from '@/app/components/site-shell';
import { projects, thinkBridge } from '@/app/lib/archive';
import { canonicalUrl, createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `研究与探索｜${identity.name}`,
  description: `${identity.name}作为项目主要负责人和第一作者，围绕人工智能、航空航天、机器人与智能系统开展的研究性实践。`,
  path: '/research',
});

const researchProjects = [thinkBridge, ...projects];

export default function ResearchPage() {
  return (
    <SiteShell current="/research/">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: `${identity.name}研究与探索`, url: canonicalUrl('/research'),
        about: ['人工智能', '航空航天', '材料科学教育'],
      }} />
      <PageHero eyebrow="ZHANG YIXUAN · RESEARCH" title="研究方向">
        <p>当电力有限时，基地应该先给哪里供电？当学生卡在一道题上时，AI 应该提示到哪一步？这些是我在项目中反复思考的问题。</p>
      </PageHero>
      <section className="archive-grid" aria-label="研究项目记录">
        {researchProjects.map((item, index) => (
          <article className="record-card" key={item.id}>
            <span className="record-index">0{index + 1}</span>
            <p className="eyebrow">{item.category}</p>
            <h2>{item.title}</h2>{item.personalRole && <p className="personal-role">{item.personalRole}</p>}<p>{item.summary}</p>
            <div className="record-footer">
              <span className={`source-pill ${item.evidence.href ? 'source-public' : ''}`}>{item.evidence.label}</span>
              {item.evidence.href ? <a className="text-link" href={item.evidence.href} target="_blank" rel="noreferrer">查看来源 <span aria-hidden="true">↗</span></a> : <span className="record-note">{item.evidence.note}</span>}
            </div>
          </article>
        ))}
      </section>
      <section className="note-panel"><a href="/articles/thinkbridge/">更多探索 · ThinkBridge 中的分级提示与独立检测 →</a></section>
    </SiteShell>
  );
}
