import { HelpCircle, Sparkles, MapPin, Utensils, ExternalLink, Shuffle, Navigation } from 'lucide-react';
import React from 'react';

export default function ProductsTab() {
  return (
    <div className="space-y-8 py-6 font-sans text-black relative">
      {/* Title block */}
      <div className="space-y-2 text-center md:text-left animate-[fade-in_0.3s_ease-out]">
        <h1 className="text-4xl font-extrabold tracking-tight leading-none text-black flex flex-wrap items-center justify-center md:justify-start gap-3">
          Vibe{' '}
          <div className="relative inline-block px-3 py-1">
            <span className="absolute -inset-1 bg-[#42eba8] border-4 border-black shadow-[3px_3px_0px_0px_#000] rotate-1"></span>
            <span className="relative text-black font-black">Workshop</span>
          </div>
        </h1>
        <p className="text-sm text-gray-500 font-mono tracking-wide">
          为了让生活和工作简单、有趣一点点，和AI大聪明聊出来一些代码边角料。
        </p>
      </div>

      {/* Featured App Showcase: 等会儿吃啥？ */}
      <div className="border-4 border-black bg-[#ffe62e] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_#000] relative overflow-hidden transition-all duration-300 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000]">
        {/* Subtle grid background for the card */}
        <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

        {/* Decorative elements - floating geometric badge */}
        <div className="absolute top-4 right-4 bg-black text-white font-mono text-xs font-bold px-3 py-1 uppercase rotate-3 shadow-[2px_2px_0_0_#fff] select-none z-10 hidden sm:block">
          📍 LBS POWERED
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main info side */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black text-xs font-black uppercase tracking-wide shadow-[2px_2px_0_0_#000]">
                <Sparkles className="h-3.5 w-3.5 text-pink-500 animate-spin" />
                Featured Product / 强力推荐
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-none text-black">
                等会儿吃啥？🍕
              </h2>
              <p className="text-black font-bold text-sm lg:text-base leading-relaxed max-w-lg">
                大路通天，纠结半天？这款专为吃货量身定制的 AI LBS 盲盒小工具！基于你的实时地理位置，一键自动秒算并推荐周边的各种美味佳肴。
              </p>
            </div>

            {/* Badges / Micro-tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              <div className="bg-white border-2 border-black px-2.5 py-1 text-xs font-bold font-mono tracking-wider flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-red-500 fill-red-100" /> 地理位置秒级搜索
              </div>
              <div className="bg-[#bfecff] border-2 border-black px-2.5 py-1 text-xs font-bold font-mono tracking-wider flex items-center gap-1">
                <Shuffle className="h-3.5 w-3.5 text-blue-600" /> 100% 随机美食盲盒
              </div>
              <div className="bg-[#fff0b2] border-2 border-black px-2.5 py-1 text-xs font-bold font-mono tracking-wider flex items-center gap-1">
                <Utensils className="h-3.5 w-3.5 text-amber-600" /> 专治各种晚饭选择困难症
              </div>
            </div>

            {/* Direct Link Action button */}
            <div className="pt-2">
              <a
                href="https://w852421540-3116.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-black text-white hover:bg-[#1a1a1a] border-3 border-black text-md font-black shadow-[4px_4px_0_0_#fff] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#fff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#fff] transition-all duration-150 group cursor-pointer"
              >
                <span>立即开启美食盲盒</span>
                <Navigation className="h-5 w-5 text-[#42eba8] rotate-45 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 fill-[#42eba8]" />
              </a>
            </div>
          </div>

          {/* Interactive visual mockup side */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[280px] sm:max-w-[320px] bg-white border-4 border-black p-5 shadow-[6px_6px_0_0_#000] rotate-1 relative transition-transform duration-300 hover:rotate-0 hover:scale-105">
              {/* Card Title Tab */}
              <div className="flex items-center justify-between border-b-3 border-black pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-400 border border-black"></span>
                  <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 border border-black"></span>
                  <span className="w-3.5 h-3.5 rounded-full bg-green-400 border border-black"></span>
                </div>
                <span className="font-mono text-xs font-bold bg-black text-white px-2 py-0.5 rounded">LBS API</span>
              </div>

              {/* Box container illustration */}
              <div className="border-3 border-black bg-pink-50 p-4 min-h-[160px] flex flex-col items-center justify-center relative rounded-md text-center">
                <div className="absolute top-2 right-2 bg-yellow-300 border-2 border-black rounded-full p-1 animate-bounce">
                  <Utensils className="h-4 w-4 text-black" />
                </div>
                
                <div className="space-y-2">
                  <div className="font-black text-xl text-black">🍽️ 附近的宝藏美食</div>
                  <div className="text-xs text-gray-500 font-mono">定位半径：周边 2,000 米内</div>
                  <div className="border-2 border-dashed border-black/30 p-2.5 bg-white/70 italic text-sm font-bold">
                    🍕 披萨、火锅、烧烤、螺蛳粉...
                  </div>
                  <div className="text-xs text-black font-black bg-[#42eba8] border border-black inline-block px-2 py-0.5 mt-1 rounded shadow-[1px_1px_0_0_#000]">
                    💡 自动搜索 + 随机产生一餐
                  </div>
                </div>
              </div>

              {/* Trigger Link overlay helper */}
              <a 
                href="https://w852421540-3116.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full flex items-center justify-center gap-2 bg-[#42eba8] border-3 border-black py-2.5 font-black text-xs uppercase shadow-[3px_3px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                <span>访问外部演示 Vercel ⚙️</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Dash placeholder listing */}
      <section className="text-center md:text-left space-y-2 pt-6">
        <h3 className="text-lg font-black text-gray-400 font-mono tracking-widest uppercase">
          更多独立 Vibe-coded 产品
        </h3>
        <div className="border-4 border-dashed border-gray-300 bg-gray-50/50 p-10 flex flex-col items-center justify-center text-center space-y-3">
          <HelpCircle className="h-8 w-8 text-gray-400 animate-pulse" />
          <h4 className="font-bold text-gray-500 font-sans text-sm">更多边角料开发中 &COMINGS...</h4>
          <p className="text-xs font-mono tracking-wide text-gray-400">我们将持续上线关于 RPA 辅助看板、数据分析效率工具等有趣的产品模块！</p>
        </div>
      </section>
    </div>
  );
}

