import type { Metadata } from 'next';

import { PageHero, SiteShell } from '@/app/components/site-shell';
import { createMetadata, identity, sourceLinks } from '@/app/lib/site';

export const metadata: Metadata = createMetadata({
  title: '联系与信息更新',
  description: '张译轩个人官网的联系与资料更新原则：仅通过经本人确认的公开渠道发布联系信息。',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <SiteShell current="/contact/">
      <PageHero eyebrow="CONTACT" title="公开平台">
        <p>我把项目文档放在 GitHub 和 Gitee，也在知乎和今日头条写项目笔记。</p>
      </PageHero>
      <section className="contact-grid" aria-label="公开主页与文章">
        {[
          ['GitHub', `${identity.brand} · 项目与开发记录`, sourceLinks.github],
          ['Gitee', '技术档案与官网源码', sourceLinks.gitee],
          ['知乎', '张译轩 · 项目思考', sourceLinks.zhihu],
          ['今日头条', '我的 AI 与航空航天实践', sourceLinks.toutiaoProfileArticle],
        ].map(([name, note, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer"><strong>{name}</strong><span>{note}</span><span aria-hidden="true">↗</span></a>
        ))}
      </section>
      <p className="note-panel">本站只提供公开平台入口，不公开私人联系方式和在校日程。</p>
    </SiteShell>
  );
}
