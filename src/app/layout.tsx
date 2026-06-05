import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: '铸魂所 Soul Forge',
  description:
    '帮Agent写SOUL.md——不是人格测试，是行为审视工具。建立结构化行为配置档案。',
  keywords: [
    '铸魂所',
    'Soul Forge',
    'SOUL.md',
    'Agent',
    '行为配置',
    '行为审视',
  ],
  authors: [{ name: 'Soul Forge' }],
  openGraph: {
    title: '铸魂所 Soul Forge',
    description:
      '帮Agent写SOUL.md——不是人格测试，是行为审视工具。',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
