import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '君成科技',
    template: '%s | 君成科技',
  },
  description:
    '深圳君成数字科技有限公司致力于以持续的技术创新赋能客户的内生成长，通过数字化能力提升企业经营管理效率，以数据和智能算法为核心促进企业业务增长。',
  keywords: [
    '君成科技',
    '君成数字科技',
    '数字化解决方案',
    '软件开发',
    '云计算',
    '人工智能',
    '数字化转型',
    '技术咨询',
  ],
  authors: [{ name: '君成科技', url: 'https://juncheng.tech' }],
  generator: 'Coze Code',
  openGraph: {
    title: '君成科技 | 专业数字化解决方案提供商',
    description:
      '深圳君成数字科技有限公司致力于以持续的技术创新赋能客户的内生成长，通过数字化能力提升企业经营管理效率，以数据和智能算法为核心促进企业业务增长。',
    siteName: '君成科技',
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
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
