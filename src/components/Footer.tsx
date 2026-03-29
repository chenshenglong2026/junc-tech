import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: '产品介绍', href: '#services' },
      { label: '解决方案', href: '#solutions' },
      { label: '案例展示', href: '#cases' },
    ],
    company: [
      { label: '关于我们', href: '#about' },
      { label: '团队介绍', href: '#team' },
      { label: '加入我们', href: '#careers' },
    ],
    support: [
      { label: '帮助中心', href: '#help' },
      { label: '联系客服', href: '#contact' },
      { label: '反馈建议', href: '#feedback' },
    ],
  };

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="君成科技"
                width={32}
                height={32}
                className="object-contain"
              />
              <span className="font-bold text-xl text-foreground">君成科技</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              致力于以持续的技术创新赋能客户的内生成长，通过数字化能力提升企业经营管理效率，以数据和智能算法为核心促进企业业务增长，成为企业加速发展的助推器。
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">产品</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">公司</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">支持</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} 深圳君成数字科技有限公司. 保留所有权利.
          </p>
          <div className="flex gap-6">
            <Link
              href="#privacy"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
            >
              隐私政策
            </Link>
            <Link
              href="#terms"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
            >
              服务条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
