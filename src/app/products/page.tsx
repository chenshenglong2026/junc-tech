import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Brain, Cloud, Database, Shield, Zap, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: '产品中心 - 君成科技',
  description: '君成科技提供AI智能平台、云计算服务、数据中台等企业级产品，助力企业数字化转型。',
};

export default function ProductsPage() {
  const products = [
    {
      id: 'ai-platform',
      title: 'AI智能平台',
      subtitle: '企业级AI解决方案',
      description: '基于先进的深度学习技术，为企业提供智能客服、智能推荐、智能决策等AI能力，助力企业智能化升级。',
      features: ['自然语言处理', '计算机视觉', '智能决策引擎', '模型训练平台'],
      icon: <Brain className="w-8 h-8" />,
      color: 'from-amber-500/20 to-orange-500/20',
    },
    {
      id: 'cloud-service',
      title: '云计算服务',
      subtitle: '弹性可扩展的云基础设施',
      description: '提供安全可靠的云计算服务，包括云服务器、云存储、云数据库等，帮助企业降低IT成本，提升运营效率。',
      features: ['弹性计算', '对象存储', '云数据库', '负载均衡'],
      icon: <Cloud className="w-8 h-8" />,
      color: 'from-amber-400/20 to-amber-500/20',
    },
    {
      id: 'data-platform',
      title: '数据中台',
      subtitle: '一站式数据管理平台',
      description: '提供数据采集、存储、处理、分析全流程服务，帮助企业构建数据资产，实现数据驱动决策。',
      features: ['数据集成', '数据治理', '数据分析', '数据可视化'],
      icon: <Database className="w-8 h-8" />,
      color: 'from-orange-400/20 to-orange-500/20',
    },
    {
      id: 'security-platform',
      title: '安全防护平台',
      subtitle: '全方位安全解决方案',
      description: '提供网络安全、数据安全、应用安全等多层次防护，保障企业信息安全，满足合规要求。',
      features: ['威胁检测', '漏洞扫描', '数据加密', '访问控制'],
      icon: <Shield className="w-8 h-8" />,
      color: 'from-yellow-500/20 to-amber-500/20',
    },
    {
      id: 'low-code-platform',
      title: '低代码平台',
      subtitle: '快速构建企业应用',
      description: '通过可视化拖拽方式，快速构建企业应用，降低开发门槛，提升开发效率，加速业务创新。',
      features: ['可视化开发', '流程引擎', '表单设计', '移动端适配'],
      icon: <Zap className="w-8 h-8" />,
      color: 'from-amber-600/20 to-orange-600/20',
    },
    {
      id: 'iot-platform',
      title: '物联网平台',
      subtitle: '万物互联解决方案',
      description: '提供设备接入、数据采集、远程监控等物联网能力，帮助企业实现设备智能化管理和运营。',
      features: ['设备管理', '数据采集', '远程监控', '边缘计算'],
      icon: <Globe className="w-8 h-8" />,
      color: 'from-amber-300/20 to-yellow-500/20',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold">产品中心</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              全方位的企业级产品矩阵，助力企业数字化转型
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="group relative hover:shadow-xl transition-all duration-300 border-border overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className={`h-2 bg-gradient-to-r ${product.color}`} />
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform duration-300">
                      {product.icon}
                    </div>
                  </div>
                  <CardTitle className="text-2xl mt-4">{product.title}</CardTitle>
                  <CardDescription className="text-base font-medium text-primary/80">
                    {product.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">核心功能</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button variant="link" className="p-0 h-auto text-primary group/link">
                    了解详情 
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            找到适合您的解决方案
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            我们的专业团队将为您提供定制化的产品解决方案，助力企业快速发展
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact">
              <Button size="lg" className="gap-2">
                立即咨询 <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              预约演示
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
