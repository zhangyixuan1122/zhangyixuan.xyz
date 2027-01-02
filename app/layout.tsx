import type { Metadata } from 'next';
import './globals.css';

import { JsonLd } from '@/app/components/schema';
import { identity, personSchema, siteUrl } from '@/app/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${identity.name} ${identity.englishName}｜${identity.brand}`,
    template: `%s｜${identity.name}`,
  },
  description: identity.description,
  keywords: [
    identity.name,
    identity.englishName,
    '人工智能',
    '航空航天',
    '科技创新',
    '智能系统',
    '青少年科技创新',
    '机器人竞赛',
    identity.brand,
    'ThinkBridge',
    'AI教育',
    '智材学伴',
    '科学探究',
  ],
  authors: [{ name: identity.name }],
  creator: identity.name,
  publisher: identity.name,
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
  },
  verification: {
    other: {
      'baidu-site-verification': 'codeva-G5aYe0msUn',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: `${identity.name} | ${identity.englishName}`,
    title: `${identity.name} ${identity.englishName}｜${identity.brand} · AI教育与科技创新`,
    description: identity.description,
    images: [{
      url: '/og.png?v=studio',
      width: 1200,
      height: 630,
      alt: `张译轩 Zhang Yixuan · ${identity.brand}，配图为 NASA 阿波罗 17 号月面考察`,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${identity.name} ${identity.englishName}｜${identity.brand}`,
    description: identity.description,
    images: ['/og.png?v=studio'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <JsonLd data={personSchema} />
        {children}
      </body>
    </html>
  );
}
