/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Building2, 
  Users, 
  Settings, 
  Globe2, 
  Cpu, 
  Hotel, 
  ShoppingBag, 
  CheckCircle2, 
  Zap,
  ArrowRight,
  AlertCircle,
  BarChart3,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Briefcase,
  ExternalLink,
  Info
} from 'lucide-react';

const stats = [
  { label: '服务企业', value: '24万+', desc: '累计覆盖黔南各场景' },
  { label: '服务居民', value: '400万+', desc: '数字化生活深度渗透' },
  { label: '研发投入', value: '3亿+', desc: '华创云信多方力量投入' },
  { label: '荣誉奖项', value: '26项', desc: '其中国家级8项、省级18项' },
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 scroll-smooth">
      {/* Scroll Progress */}
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 origin-left z-[100]" style={{ scaleX }} />

      {/* Header / Nav */}
      <header className="fixed top-0 w-full z-[90] bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Globe2 size={22} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">黔南云码通公司 <span className="text-slate-400 font-normal text-sm ml-2">数字化转型专题介绍</span></h1>
          </div>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-500">
            <a href="#position" className="hover:text-blue-600 transition-colors">定位使命</a>
            <a href="#results" className="hover:text-blue-600 transition-colors">主要成效</a>
            <a href="#problems" className="hover:text-blue-600 transition-colors">面临挑战</a>
            <a href="#works" className="hover:text-blue-600 transition-colors">重点工作</a>
          </nav>
        </div>
      </header>

      {/* Hero / Cover */}
      <section className="pt-40 pb-24 px-6 relative overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-20" />
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold mb-8 uppercase tracking-widest border border-blue-100"
          >
            <Zap size={14} /> 数字城市运营商 · 州级大数据公司转型
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-10"
          >
            赋能全域数字转型 <br />
            <span className="text-blue-600">重塑黔南数联未来</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 max-w-2xl leading-relaxed mb-12"
          >
            2021年4月由华创云信与黔南州国资共同设立，定位为黔南全域数字化转型基础设施开发建设主体，致力于打造连接本地产业、企业、居民及政府的黔南数联网。
          </motion.p>
          <div className="flex flex-wrap gap-4">
            <a href="#works" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
              查看 2026 重点工作
            </a>
            <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
              下载完整介绍手册
            </button>
          </div>
        </div>
      </section>

      {/* Section 1: Position & Mission */}
      <section id="position" className="py-24 px-6 max-w-6xl mx-auto border-b border-slate-100">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <span className="text-blue-600 font-bold text-sm tracking-widest uppercase block mb-4">01 / Position</span>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">公司定位与使命</h3>
              <p className="text-slate-500 leading-relaxed">改变传统项目承包模式，采用“运营驱动”策略，构建州级数字化底座。</p>
            </div>
          </div>
          <div className="lg:w-2/3 space-y-12">
            <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Settings className="text-blue-600" /> 创新监管服务模式
              </h4>
              <p className="text-slate-600 leading-relaxed">统一支持各类监管服务平台的低成本、快速建设，实现数据跨系统互通与业务协同，充分释放数据要素价值。</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200">
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="text-blue-600" /> 组织本地产业互联运营
              </h4>
              <p className="text-slate-600 leading-relaxed">聚合本地商品与服务资源，建立统一资源池，支撑各类平台高效运营、数字化联盟构建及本地交易市场建设。</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200">
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Briefcase className="text-blue-600" /> 修复营商生态、推动回流
              </h4>
              <p className="text-slate-600 leading-relaxed">为商户及劳动者提供公私域运营工具，打破头部互联网企业虹吸效应，降低经营成本，推动本地交易结算与资金回流。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Achievements */}
      <section id="results" className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-20">
            <span className="text-blue-400 font-bold text-sm tracking-widest uppercase block mb-4">02 / Achievements</span>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">主要成效</h3>
            <p className="text-slate-400 max-w-2xl text-lg">累计投入研发运营已超 3 亿元，常驻黔南 100 人，获得省部级以上荣誉 26 项。</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {stats.map((s, i) => (
              <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-4xl font-bold text-white mb-2">{s.value}</div>
                <div className="text-blue-400 font-bold text-sm mb-2">{s.label}</div>
                <div className="text-slate-500 text-xs">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="space-y-10">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
                <h4 className="text-2xl font-bold mb-6 text-blue-400">政府平台与工程建设</h4>
                <ul className="space-y-6 text-slate-300">
                  <li className="flex gap-4">
                    <CheckCircle2 className="shrink-0 text-emerald-400" />
                    <span>服务全州 15 个部门，高效推进成品油监管、政策找企、“一网统管”等工程落地。</span>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle2 className="shrink-0 text-emerald-400" />
                    <span>平台升级：旅游产业数智互联、成品油一体化监管平台已升级为省级平台。</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 p-10 rounded-[2.5rem] border border-white/20">
                <h4 className="text-2xl font-bold mb-6 text-blue-400">本地生活“贵人家园”</h4>
                <p className="text-slate-300 mb-8 leading-relaxed">提供商城、工会、招工、外卖、出行等服务。截止目前日活用户达 1.5 万余人。</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-xl">
                    <div className="text-2xl font-bold">61.15 W</div>
                    <div className="text-xs text-slate-500 uppercase">注册个人用户</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl">
                    <div className="text-2xl font-bold">24.2 W</div>
                    <div className="text-xs text-slate-500 uppercase">注册企业用户</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-blue-600 p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-10">
              <div className="shrink-0 w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
                <Cpu size={40} />
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-4">旅游产业互联生态</h4>
                <p className="text-blue-50 leading-relaxed font-medium">通过“建标准、汇数据、聚商品、推应用”，顺利完成省级旅游大模型黔南试点。累计推送涉旅主体 3598 家、涉旅商品 4628 个，有力支撑“黄小西”上线运营。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Problems */}
      <section id="problems" className="py-24 px-6 bg-slate-50 border-y border-slate-200 shadow-inner">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <span className="text-red-600 font-bold text-sm tracking-widest uppercase block mb-4">03 / Challenges</span>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">存在问题与思考</h3>
              <p className="text-slate-500 leading-relaxed mb-6">尽管底座已投入运营，但实效发挥仍受限于需求错配与设计断层，导致系统“不好用”、“不见效”。</p>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex gap-4 text-red-800 text-sm font-medium">
                <AlertCircle className="shrink-0" />
                这些问题正在削弱底座的整体评价，亟待通过“大模型赋能生态”化解。
              </div>
            </div>
            <div className="lg:w-2/3 grid gap-6">
              {[
                { title: "自建模式形成数据孤岛", content: "部分职能部门沿用自建模式且未连通底座，导致重复投资与互联失效。" },
                { title: "缺乏主动需求，能力闲置", content: "数字底座能力未能充分与业务结合，导致数据价值无法释放。" },
                { title: "缺乏长效运营", content: "需求多为短期项目，造成平台“建而不用”，产生资源浪费。" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 p-8 bg-white rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
                  <div className="absolute left-0 top-0 w-1.5 h-full bg-red-400 opacity-20 group-hover:bg-red-500 transition-colors" />
                  <div className="shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600 font-bold">{idx + 1}</div>
                  <div>
                    <h5 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h5>
                    <p className="text-slate-600 leading-relaxed">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Key Works (The Big Section) */}
      <section id="works" className="py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <span className="text-blue-600 font-bold text-sm tracking-widest uppercase block mb-4">04 / Future Strategy</span>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">2026 重点工作规划</h3>
            <div className="h-2 w-32 bg-blue-600 rounded-full mb-8" />
            <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
              以技术赋能、数字普惠为目标，打造以大模型为核心的应用赋能生态，重点推进五大方向。
            </p>
          </div>

          <div className="space-y-16">
            {/* Work 1: Tourism */}
            <div className="group">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-black text-slate-200 group-hover:text-blue-100 transition-colors leading-none">01</span>
                <h4 className="text-3xl font-bold text-slate-900">深化旅游大模型试点应用</h4>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <p className="text-slate-600 text-lg leading-relaxed">推广应用“黄小西”智能体集群，通过 AI 升级旅游互联生态为运营生态，形成共赢格局。</p>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                      <h5 className="font-bold mb-3 flex items-center gap-2"><Hotel size={18} className="text-blue-600" /> 打造酒店智能体</h5>
                      <p className="text-sm text-slate-500 leading-relaxed italic">解决咨询压力大、跟进效率低、服务水平不齐问题，赋能企业“经营自己及周边”。</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                      <h5 className="font-bold mb-3 flex items-center gap-2"><Globe2 size={18} className="text-blue-600" /> “黄小西”县域智能体</h5>
                      <p className="text-sm text-slate-500 leading-relaxed italic">支持各区县根据自身习俗开展自主运营，解决同质化运营问题，实现运营权回归。</p>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 p-8 rounded-[2rem] border border-blue-100 h-full flex flex-col justify-between">
                  <div>
                    <h6 className="font-bold text-blue-900 mb-2 whitespace-nowrap">试点进度 (Progress)</h6>
                    <ul className="text-sm text-blue-700/80 space-y-3">
                      <li className="flex gap-2">● 酒店智能体：龙里、都匀、荔波试点中</li>
                      <li className="flex gap-2">● 景区/县域智能体：开发中</li>
                      <li className="flex gap-2">● 年内：完成推广及上线运营</li>
                    </ul>
                  </div>
                  <div className="mt-8 text-2xl font-black text-blue-200">FOCUSING TOURISM</div>
                </div>
              </div>
            </div>

            {/* Work 2: Life Service */}
            <div className="pt-16 border-t border-slate-100 group">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-black text-slate-200 group-hover:text-blue-100 transition-colors leading-none">02</span>
                <h4 className="text-3xl font-bold text-slate-900">重构本地生活数字服务生态</h4>
              </div>
              <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-4xl">通过技术平权实现商业平权，推广“贵人家园”智能体集群，提升中小微企业私域经营能力，修复受损生态。</p>
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="p-8 bg-blue-600 text-white rounded-[2rem] shadow-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-xl mb-6 flex items-center justify-center"><ShoppingBag /></div>
                  <h5 className="text-xl font-bold mb-4">“商户”智能体</h5>
                  <p className="text-blue-100 text-sm leading-relaxed">帮助中小微快速构建自主数字店铺，支持全渠道分发与自动匹配，破解对外部平台佣金依赖。</p>
                </div>
                <div className="p-8 bg-slate-900 text-white rounded-[2rem]">
                  <div className="w-12 h-12 bg-white/10 rounded-xl mb-6 flex items-center justify-center"><Users /></div>
                  <h5 className="text-xl font-bold mb-4">“劳动者”智能体</h5>
                  <p className="text-slate-400 text-sm leading-relaxed">建立可信认证与数字名片，达成线上担保交收，精准对接闲置劳动力与市场需求。</p>
                </div>
                <div className="p-8 bg-white border border-slate-200 rounded-[2rem] shadow-sm">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl mb-6 flex items-center justify-center text-blue-600"><Settings /></div>
                  <h5 className="text-xl font-bold mb-4 text-slate-900">“居民”服务智能体</h5>
                  <p className="text-slate-500 text-sm leading-relaxed">打造本地出行、外卖、零工市场等场景，解决大数据“杀熟”与收费不透明问题。</p>
                </div>
              </div>
              <div className="mt-8 p-6 bg-slate-50 rounded-2xl inline-flex items-center gap-4 border border-slate-200">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-bold text-slate-600">进度更新：10月底上线试点 / 年内发布推广</span>
              </div>
            </div>

            {/* Work 3: Grassroots Reduction */}
            <div className="pt-16 border-t border-slate-100">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/2">
                   <div className="flex items-center gap-4 mb-8">
                    <span className="text-4xl font-black text-slate-200 transition-colors leading-none">03</span>
                    <h4 className="text-3xl font-bold text-slate-900">AI 驱动基层服务与治理减负</h4>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">打造“基层减负智能体”，提供任务拆解、智能分派、执行引导、自动记录等功能，解决数据反复收集等沉重负担。</p>
                  <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-600">龙里冠山街道试点成效</span>
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">验证通过</span>
                    </div>
                    <div className="flex items-end gap-2">
                       <span className="text-5xl font-black text-slate-900 leading-none">3天</span>
                       <span className="text-slate-500 font-medium">完成 1693 户采集记录</span>
                    </div>
                    <p className="text-sm text-slate-500 underline underline-offset-4 decoration-emerald-300">效率相比 8 月纸质方式 (29户) 提升显著，获基层高度认可。</p>
                  </div>
                </div>
                <div className="md:w-1/2 w-full">
                  <div className="aspect-video bg-slate-100 rounded-[2.5rem] p-10 flex flex-col justify-center items-center text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-30"><Rocket size={120} /></div>
                    <h5 className="text-xl font-bold mb-4 relative z-10">赋能基层一线辅助工具</h5>
                    <div className="space-y-3 relative z-10 max-w-sm">
                      <div className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 text-sm font-medium">智能任务分派系统</div>
                      <div className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 text-sm font-medium">事件处置 AI 助手</div>
                      <div className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 text-sm font-medium">工作记录自动调度</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Work 4 & 5 Card style */}
            <div className="grid md:grid-cols-2 gap-8 pt-16 border-t border-slate-100">
              <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-200 relative overflow-hidden group">
                 <div className="flex items-center gap-4 mb-6">
                    <span className="text-2xl font-black text-slate-200 leading-none">04</span>
                    <h4 className="text-2xl font-bold text-slate-900">巩固监管服务平台成效</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed mb-8">聚焦治理转型，深化大模型驱动与底座数据支撑，打造人工智能+治理的多样化应用场景，支持政府部门高效治理。</p>
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 bg-white rounded-full text-xs font-bold border border-slate-200">需求导向</span>
                    <span className="px-4 py-1.5 bg-white rounded-full text-xs font-bold border border-slate-200">场景融合</span>
                  </div>
              </div>
              <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-200 relative overflow-hidden group">
                 <div className="flex items-center gap-4 mb-6">
                    <span className="text-2xl font-black text-slate-200 leading-none">05</span>
                    <h4 className="text-2xl font-bold text-slate-900">打造开放兼容数字生态</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed mb-8">作为领先城市运营商，持续引入薪太软、思特奇等各类服务商，为其项目落地提供技术、数据及智能体应用支撑。</p>
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 bg-white rounded-full text-xs font-bold border border-slate-200">资源共享</span>
                    <span className="px-4 py-1.5 bg-white rounded-full text-xs font-bold border border-slate-200">区域协同</span>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-slate-900 text-white pt-24 pb-12 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 rotate-6">
            <Globe2 size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest">黔南云码通公司 (Qianyun Tong)</h2>
          <p className="text-slate-400 max-w-sm mb-12">服务全域数字化转型，让数据要素在黔南大地焕发无限生机。</p>
          
          <div className="flex flex-wrap justify-center gap-10 mb-20 opacity-40">
            <span className="text-xl font-bold uppercase tracking-widest">Qiannan State-Owned</span>
            <span className="text-xl font-bold uppercase tracking-widest">Hwachuang Cloud</span>
            <span className="text-xl font-bold uppercase tracking-widest">Digital City Operator</span>
          </div>

          <div className="w-full pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-500 text-xs font-medium">© 2026 黔南云码通公司. All rights reserved. 版权所有.</div>
            <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Safety</a>
              <a href="#" className="hover:text-white transition-colors">Connect</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
