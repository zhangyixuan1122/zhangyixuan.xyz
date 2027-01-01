import type { Metadata } from 'next';

import { PageHero, SiteShell } from '@/app/components/site-shell';
import { awards } from '@/app/lib/archive';
import { createMetadata, identity } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: `荣誉｜${identity.name}`,
  description: `${identity.name}作为科技队队长、项目负责人和第一作者的科技竞赛荣誉与入围记录。`,
  path: '/awards',
});

export default function AwardsPage() {
  const publicAwards = awards.filter((item) => item.evidence.href);
  const personalRecords = awards.filter((item) => !item.evidence.href);

  return (
    <SiteShell current="/awards/">
      <PageHero eyebrow="ZHANG YIXUAN · AWARDS" title="荣誉与证书">
        <p>按来源区分公开报道和个人记录。两张航天大赛证书可点击放大。</p>
      </PageHero>
      <section className="record-section" aria-labelledby="public-awards-title">
        <div className="section-heading"><p className="eyebrow">赛事资料</p><h2 id="public-awards-title">公开报道与名单</h2></div>
        <div className="awards-timeline">
          {publicAwards.map((item, index) => <article className="award-card" key={item.id}>
            <span className="award-index">0{index + 1}</span><div className="award-stage"><p className="eyebrow">{item.category}</p><h2>{item.title}</h2><p>{item.period}</p></div>
            <div className="award-result"><h3>{item.evidence.note}</h3>{item.personalRole && <p className="personal-role">{item.personalRole}</p>}<p>{item.summary}</p><a className="text-link" href={item.evidence.href} target="_blank" rel="noreferrer">核验公开来源 <span aria-hidden="true">↗</span></a></div>
          </article>)}
        </div>
      </section>
      <section className="certificate-section" aria-labelledby="certificate-title">
        <div className="section-heading"><p className="eyebrow">已隐去编号与二维码</p><h2 id="certificate-title">航天大赛证书影像</h2><p>展示版本已遮挡证书编号与二维码；奖项、参赛组别、学生姓名、学校及赛区信息保持可见。</p></div>
        <div className="certificate-grid">
          <figure><a href="/certificates/aerospace-regional-first-prize-redacted.png" target="_blank" rel="noreferrer" aria-label="放大查看证书"><img src="/certificates/aerospace-regional-first-prize-redacted.png" alt="全国青少年航天创新大赛选拔赛京津冀赛区高中组一等奖证书，已遮挡证书编号与二维码" loading="lazy" /></a><figcaption><strong>京津冀赛区选拔赛</strong><span>高中组一等奖 · 2026</span></figcaption></figure>
          <figure><a href="/certificates/aerospace-national-first-prize-redacted.png" target="_blank" rel="noreferrer" aria-label="放大查看证书"><img src="/certificates/aerospace-national-first-prize-redacted.png" alt="全国青少年航天创新大赛总决赛高中组一等奖证书，已遮挡证书编号与二维码" loading="lazy" /></a><figcaption><strong>全国总决赛</strong><span>高中组一等奖 · 2026</span></figcaption></figure>
        </div>
      </section>
      <section className="record-section personal-record-section" aria-labelledby="personal-awards-title">
        <div className="section-heading"><p className="eyebrow">本人提供</p><h2 id="personal-awards-title">个人记录</h2><p>下列奖项由张译轩本人提供，暂无公开获奖名单链接。</p></div>
        <div className="archive-grid compact-grid">
          {personalRecords.map((item, index) => (
            <article className="record-card" id={item.id} key={item.id}>
              <span className="record-index">0{index + 1}</span>
              <p className="eyebrow">{item.period}</p>
              <h2>{item.title}</h2>
              {item.personalRole && <p className="personal-role">{item.personalRole}</p>}
              <p>{item.summary}</p>
              {item.projectHref && <a className="text-link" href={item.projectHref}>了解参赛作品 →</a>}
              <div className="record-footer"><span className="source-pill">{item.evidence.label}</span><span className="record-note">{item.evidence.note}</span></div>
            </article>
          ))}
        </div>
      </section>

    </SiteShell>
  );
}
