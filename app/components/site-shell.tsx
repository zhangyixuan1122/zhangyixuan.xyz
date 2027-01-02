import type { ReactNode } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X, ArrowUp } from 'lucide-react';

import { identity, sourceLinks } from '@/app/lib/site';

const primary = [
  ['/', '首页'],
  ['/projects/', '项目'],
  ['/timeline/', '经历'],
  ['/articles/', '文章'],
  ['/about/', '关于'],
];
const sections = [
  ['/research/', '研究方向'],
  ['/competitions/', '科技竞赛'],
  ['/awards/', '荣誉证书'],
  ['/media/', '媒体报道'],
  ['/campus/', '校园实践'],
  ['/contact/', '公开平台'],
];

function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${identity.name} ${identity.brand} 首页`}>
      {identity.brand}<span>.</span>
    </a>
  );
}

export function SiteHeader({ current }: { current: string }) {
  return (
    <header className="site-header" id="top">
      <a className="skip" href="#main">
        跳至正文
      </a>
      <Brand />
      <nav className="site-nav" aria-label="主导航">
        {primary.map(([url, name]) => (
          <a
            href={url}
            key={url}
            aria-current={current === url ? 'page' : undefined}
          >
            {name}
          </a>
        ))}
        <button
          type="button"
          popoverTarget="directory"
          aria-current={
            sections.some(([url]) => url === current) ? 'true' : undefined
          }
        >
          更多 <ChevronDown size={15} />
        </button>
      </nav>
      <a
        className="github"
        href={sourceLinks.github}
        target="_blank"
        rel="noreferrer"
      >
        GitHub <ArrowUpRight size={17} />
      </a>
      <button
        className="menu-button"
        type="button"
        popoverTarget="directory"
        aria-label="打开导航"
      >
        <Menu />
      </button>
      <nav id="directory" popover="auto" aria-label="网站目录">
        <div>
          <strong>网站目录</strong>
          <button
            type="button"
            popoverTarget="directory"
            popoverTargetAction="hide"
            aria-label="关闭导航"
          >
            <X size={21} />
          </button>
        </div>
        {primary.map(([url, name]) => (
          <a
            className="small-nav"
            aria-current={current === url ? 'page' : undefined}
            key={url}
            href={url}
          >
            {name}
          </a>
        ))}
        {sections.map(([url, name]) => (
          <a href={url} key={url} aria-current={current === url ? 'page' : undefined}>
            {name}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            {identity.name} · {identity.englishName}
          </p>
        </div>
        <nav aria-label="主要栏目">
          {primary.map(([url, name]) => (
            <a href={url} key={url}>
              {name}
            </a>
          ))}
        </nav>
        <nav aria-label="更多栏目">
          {sections.map(([url, name]) => (
            <a href={url} key={url}>
              {name}
            </a>
          ))}
        </nav>
        <nav aria-label="社交平台">
          {[
            [sourceLinks.github, 'GitHub'],
            [sourceLinks.gitee, 'Gitee'],
            [sourceLinks.zhihu, '知乎'],
          ].map(([url, name]) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {name} <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-end">
        <span>© 张译轩 · {identity.brand}</span>
        <a href="#top">
          回到顶部 <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

export function SiteShell({
  children,
  current = '/articles/',
}: {
  children: ReactNode;
  current?: string;
}) {
  return (
    <div className="site-shell">
      <SiteHeader current={current} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const date = eyebrow.match(/20\d\d\.\d\d\.\d\d/);
  return (
    <section className="page-hero">
      <p className="byline">
        {date ? (
          <>
            <a href="/articles/">文章</a>　/　张译轩　·　
            {eyebrow.includes('UPDATED') ? '更新于 ' : ''}
            {date[0]}
          </>
        ) : (
          <a href="/about/">张译轩　/　Zhang Yixuan</a>
        )}
      </p>
      <h1>{title}</h1>
      <div className="page-intro">{children}</div>
    </section>
  );
}
