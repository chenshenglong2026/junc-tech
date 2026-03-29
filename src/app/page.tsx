import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Rocket, Users, Award, TrendingUp, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '君成科技 - 专业数字化解决方案提供商',
  description: '深圳君成数字科技有限公司致力于以持续的技术创新赋能客户的内生成长，通过数字化能力提升企业经营管理效率，以数据和智能算法为核心促进企业业务增长。',
};

export default function Home() {
  const stats = [
    { number: '500+', label: '服务客户' },
    { number: '1000+', label: '成功案例' },
    { number: '50+', label: '专业团队' },
    { number: '99.9%', label: '客户满意度' },
  ];

  const services = [
    {
      title: '软件开发',
      description: '提供定制化软件开发服务，包括企业应用、移动应用、Web应用等全栈开发解决方案。',
      icon: <Rocket className="w-6 h-6" />,
    },
    {
      title: '云计算服务',
      description: '提供云架构设计、云迁移、云运维等全方位云计算服务，帮助企业降本增效。',
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      title: '人工智能',
      description: '提供AI解决方案，包括机器学习、自然语言处理、计算机视觉等前沿技术应用。',
      icon: <Award className="w-6 h-6" />,
    },
    {
      title: '技术咨询',
      description: '提供专业的IT咨询服务，帮助企业制定数字化转型战略，优化技术架构。',
      icon: <Users className="w-6 h-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  以可靠的AI技术，释放企业生产力，共创美好世界
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  致力于以持续的技术创新赋能客户的内生成长，通过数字化能力提升企业经营管理效率，以数据和智能算法为核心促进企业业务增长，成为企业加速发展的助推器。
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2">
                  开始合作 <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline">
                  了解更多
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden group">
                {/* 装饰性背景元素 */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-amber-400/15 to-orange-400/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-radial from-amber-500/5 to-transparent rounded-full"></div>
                </div>
                
                {/* 品牌标识内容 */}
                <div className="relative z-10 text-center space-y-6 p-8">
                  {/* Logo容器 */}
                  <div className="w-36 h-36 mx-auto bg-white rounded-2xl flex items-center justify-center p-5 shadow-xl border border-slate-100 group-hover:shadow-2xl transition-shadow duration-500">
                    <Image
                      src="/logo.png"
                      alt="君成科技"
                      width={120}
                      height={120}
                      className="object-contain"
                    />
                  </div>
                  
                  {/* 品牌名称 */}
                  <div className="space-y-3">
                    <h2 className="text-3xl font-bold text-foreground tracking-wide">君成科技</h2>
                    <div className="flex items-center justify-center gap-3">
                      <span className="w-8 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-amber-500/50"></span>
                      <p className="text-base text-muted-foreground tracking-widest font-medium">专业 · 创新 · 可靠</p>
                      <span className="w-8 h-px bg-gradient-to-l from-transparent via-amber-500/50 to-amber-500/50"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">关于我们</h2>
            <p className="text-lg text-muted-foreground">
              我们是一支充满激情的技术团队，致力于通过创新技术为企业赋能
            </p>
          </div>
          
          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* 企业使命卡片 */}
            <div className="group relative overflow-hidden bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700">
              {/* 装饰性背景 */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-500/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-orange-500/10 to-transparent rounded-full blur-2xl"></div>
              
              <div className="relative z-10 space-y-5">
                {/* 图标和标题 */}
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-amber-500 shadow-lg">
                    <Rocket className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">企业使命</h3>
                </div>
                
                {/* 分隔线 */}
                <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                
                {/* 内容 */}
                <p className="text-lg text-muted-foreground leading-relaxed">
                  以可靠的AI技术，释放企业生产力，共创美好世界。
                </p>
              </div>
            </div>
            
            {/* 企业愿景卡片 */}
            <div className="group relative overflow-hidden bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700">
              {/* 装饰性背景 */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-500/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-orange-500/10 to-transparent rounded-full blur-2xl"></div>
              
              <div className="relative z-10 space-y-5">
                {/* 图标和标题 */}
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-amber-500 shadow-lg">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">企业愿景</h3>
                </div>
                
                {/* 分隔线 */}
                <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                
                {/* 内容 */}
                <p className="text-lg text-muted-foreground leading-relaxed">
                  成为全球最具价值的AI公司，携手企业伙伴，共同迈向繁荣的智能文明。
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">专业的技术团队</h3>
                <p className="text-muted-foreground leading-relaxed">
                  我们拥有超过50名资深工程师和技术专家，在软件开发、云计算、人工智能等领域拥有丰富的项目经验。团队成员来自国内外知名科技公司，具备扎实的技术功底和创新能力。
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">客户至上的服务理念</h3>
                <p className="text-muted-foreground leading-relaxed">
                  我们始终将客户需求放在首位，深入理解客户业务场景，提供量身定制的解决方案。从项目启动到交付，我们保持透明沟通，确保项目按时高质量交付。
                </p>
              </div>
              <Button className="gap-2">
                了解我们的团队 <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="group relative overflow-hidden bg-muted/30 rounded-2xl p-6 space-y-2 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="text-4xl font-bold text-primary">10+</div>
                  <div className="text-muted-foreground">年行业经验</div>
                </div>
              </div>
              <div className="group relative overflow-hidden bg-muted/30 rounded-2xl p-6 space-y-2 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="text-4xl font-bold text-primary">500+</div>
                  <div className="text-muted-foreground">成功项目</div>
                </div>
              </div>
              <div className="group relative overflow-hidden bg-muted/30 rounded-2xl p-6 space-y-2 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="text-4xl font-bold text-primary">24/7</div>
                  <div className="text-muted-foreground">技术支持</div>
                </div>
              </div>
              <div className="group relative overflow-hidden bg-muted/30 rounded-2xl p-6 space-y-2 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="text-4xl font-bold text-primary">100%</div>
                  <div className="text-muted-foreground">承诺交付</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">我们的服务</h2>
            <p className="text-lg text-muted-foreground">
              提供全方位的技术解决方案，满足您的数字化转型需求
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="group relative overflow-hidden border-border hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">联系我们</h2>
            <p className="text-lg text-muted-foreground">
              期待与您合作，共同探索数字化未来
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors duration-300">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">邮箱</h3>
                    <p className="text-muted-foreground">chensl@junzcorp.com</p>
                  </div>
                </div>
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors duration-300">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">电话</h3>
                    <p className="text-muted-foreground">15611258870</p>
                  </div>
                </div>
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors duration-300">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">地址</h3>
                    <p className="text-muted-foreground">深圳市南⼭区软件产业基地</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      姓名
                    </label>
                    <Input id="name" placeholder="您的姓名" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      邮箱
                    </label>
                    <Input id="email" type="email" placeholder="您的邮箱" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    主题
                  </label>
                  <Input id="subject" placeholder="咨询主题" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    留言
                  </label>
                  <Textarea id="message" placeholder="请输入您的留言..." rows={5} />
                </div>
                <Button className="w-full">发送消息</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
