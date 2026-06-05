import { Clock, Book, Video, Brain, Award, GraduationCap, Code, Shield, Briefcase, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data';
import userAvatar from '../assets/images/user_avatar_1780162754685.png';

export default function AboutTab() {
  return (
    <div className="space-y-16 py-6 font-sans text-black">
      {/* Intro Biographies & ID Card Block */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Bio text details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight leading-none text-black">
              Welcome to <span className="relative inline-block ml-1 transition-transform duration-200 hover:scale-110 hover:-rotate-2 cursor-pointer active:scale-95">
                <span className="absolute -inset-1 bg-[#3b82f6] border-4 border-black shadow-[3px_3px_0px_0px_#000] rotate-1"></span>
                <span className="relative text-white px-3 py-1">梦羽的世界！</span>
              </span>
            </h1>
          </div>

          <div className="space-y-6 text-gray-800 text-sm md:text-base font-bold font-mono leading-relaxed pl-1">
            <p>
              我出生于 1995 年 3 月，在江西赣州小镇长大。
              <br />
              家庭环境比较自由，家人都不对我的选择做出过多干涉。这导致我在肆意生长的过程中，拥有了很多复杂的成分。
              <br />
              Anyway，欢迎来到梦羽的世界！
            </p>

            <p className="bg-yellow-100 border-3 border-black p-4 shadow-[4px_4px_0_0_#000] relative">
              <span className="absolute -top-3 left-4 bg-black text-white text-[11px] font-mono font-bold px-2 py-0.5 border-2 border-black">
                PERSONALITY TYPE / 属性
              </span>
              我是一只 <span className="bg-[#ffbb00] border-2 border-black px-1.5 py-0.5 text-black">高精力隐藏宅</span>
              <br />
              相比于出门更喜欢待家里，但又很享受和朋友玩的过程。
              <br />
              现实中轻微社恐，但又喜欢在网络上分享日常！
            </p>

            <div className="space-y-2 font-black text-gray-800">
              <p className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-black rounded-full inline-block"></span>
                前司任职的工作推广运营-信息流方向
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-black rounded-full inline-block"></span>
                同时也是一名 抖音创作者
              </p>
            </div>
          </div>
        </div>

        {/* Right ID Card element */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[340px] border-4 border-black bg-white rounded-3xl shadow-[8px_8px_0px_0px_#000] overflow-hidden">
            {/* ID Header area with Green plate */}
            <div className="bg-[#42eba8] p-4 border-b-4 border-black flex justify-between items-center relative">
              <div className="space-y-0.5 text-black">
                <h2 className="text-xl font-extrabold tracking-wider font-mono">ID CARD</h2>
              </div>
              
              {/* Smiling head seal icon */}
              <div className="w-12 h-12 bg-pink-400 border-3 border-black rounded-full flex flex-col items-center justify-center shadow-[2px_2px_0_0_#000] overflow-hidden">
                <span className="text-base font-extrabold">😊</span>
              </div>
            </div>

            {/* ID Body area with field tags */}
            <div className="p-4 space-y-4 font-sans bg-amber-50/50">
              <div className="grid grid-cols-12 gap-3 items-center">
                {/* Left profile image placeholder */}
                <div className="col-span-5 border-3 border-black bg-white aspect-[3/4] rounded-xl shadow-[3px_3px_0_0_#000] overflow-hidden flex items-stretch">
                  <img
                    src={userAvatar}
                    alt="没u烦恼io"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right fields representation */}
                <div className="col-span-7 space-y-3 font-mono">
                  {/* Name field */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">NAME</span>
                    <div className="border-2 border-black bg-yellow-200 px-2 py-0.5 rounded font-black text-sm shadow-[1.5px_1.5px_0_0_#000]">
                      梦羽
                    </div>
                  </div>

                  {/* Major field */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">MAJOR</span>
                    <div className="border-2 border-black bg-blue-100 px-2 py-0.5 rounded font-bold text-xs shadow-[1.1px_1.1px_0_0_#000] truncate">
                      财务管理
                    </div>
                  </div>

                  {/* Job field */}
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">JOB</span>
                    <div className="border-2 border-black bg-pink-100 px-2 py-0.5 rounded font-bold text-xs shadow-[1.1px_1.1px_0_0_#000] truncate">
                      推广运营-信息流方向
                    </div>
                  </div>
                </div>
              </div>

              {/* DOB, birth stamp, official seal */}
              <div className="flex justify-between items-center font-mono border-t-2 border-black/10 pt-3">
                <div className="flex gap-2">
                  <span className="bg-blue-500 text-white text-[9px] font-bold border border-black px-1.5 py-0.5 shadow-[1px_1px_0_0_#000]">
                    1995.03.15
                  </span>
                  <span className="bg-pink-400 text-black text-[9px] font-bold border border-black px-1.5 py-0.5 shadow-[1px_1px_0_0_#000]">
                    江西
                  </span>
                </div>
                
                {/* ID line code or badge */}
                <div className="text-right">
                  <span className="text-[7px] text-gray-400 font-bold block transform scale-90">ID NO.</span>
                  <span className="text-[10px] font-black text-black">MY-19950315-0V0</span>
                </div>
              </div>

              {/* Barcode and seal stamp overlay */}
              <div className="flex justify-between items-end pt-2 border-t border-dashed border-gray-200 relative">
                {/* Custom barcode vector lines */}
                <div className="flex flex-col gap-1 w-full max-w-[140px] border border-black bg-white p-1 rounded">
                  <div className="flex h-6 w-full items-stretch gap-0.5">
                    <span className="w-1 bg-black"></span>
                    <span className="w-0.5 bg-black"></span>
                    <span className="w-[1.5px] bg-black"></span>
                    <span className="space-x-1 w-0.5 bg-transparent inline-block"></span>
                    <span className="w-0.5 bg-black"></span>
                    <span className="w-1 bg-black"></span>
                    <span className="w-[1.5px] bg-black"></span>
                    <span className="w-[0.5px] bg-black"></span>
                    <span className="w-0.5 bg-transparent inline-block"></span>
                    <span className="w-1.5 bg-black"></span>
                    <span className="w-0.5 bg-black"></span>
                    <span className="w-1 bg-black"></span>
                    <span className="w-[1.5px] bg-black"></span>
                    <span className="w-0.5 bg-black"></span>
                  </div>
                </div>

                {/* OFFICIAL VIBE RED SEAL */}
                <div className="absolute right-1 bottom-1 w-14 h-14 rounded-full border-3 border-dashed border-[#ff3560] bg-white text-[#ff3560] font-sans font-black flex items-center justify-center text-[9px] text-center rotate-12 transform scale-95 pointer-events-none select-none">
                  <div>
                    OFFICIAL
                    <br />
                    VIBE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Center Statement text */}
      <section className="relative">
        <span className="absolute -top-3 left-4 bg-black text-white px-2 py-0.5 border-2 border-black font-mono font-bold text-xs tracking-wider uppercase z-10">
          Statement
        </span>
        <div className="border-4 border-black bg-yellow-300 p-8 shadow-[6px_6px_0px_0px_#000] relative rounded-none text-center space-y-3 select-none">
          {/* Decorative design elements */}
          <div className="absolute top-2 right-2 text-xl font-bold">✨</div>
          <div className="absolute bottom-2 left-2 text-xl font-bold">✨</div>
          
          <h2 className="text-xl md:text-2xl font-black text-black">
            千人千面我喜欢我的每一面
          </h2>
          <p className="text-base font-extrabold text-black/80 max-w-xl mx-auto font-mono">
            我正在朝着自己喜欢的方向前进！<br />
            不知道 3年 5年 10年后的我会成为什么样的人，过上什么样的生活呢？
          </p>
        </div>
      </section>

      {/* Recent Updates Carousel Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b-4 border-black pb-3">
          <div className="inline-flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black bg-pink-100 hover:bg-pink-200 border-2 border-black px-3 py-1 text-black shadow-[3px_3px_0_0_#000]">
              近日生活 | RECENT UPDATES
            </h2>
          </div>
          <div className="flex gap-2">
            <button className="cursor-pointer border-3 border-black bg-white rounded-full p-1.5 shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:shadow-[3px_3px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] transition-all">
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>
            <button className="cursor-pointer border-3 border-black bg-white rounded-full p-1.5 shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:shadow-[3px_3px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] transition-all">
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* 3 columns connected with curved arrow indicators representation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-center">
          {/* Card 1: reading */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0_0_#000] flex items-center gap-4 group hover:translate-x-[-1px] hover:shadow-[6px_6px_0_0_#000] transition-all">
            <div className="w-12 h-12 bg-sky-100 rounded-xl border-3 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000] group-hover:bg-sky-200 transition-colors">
              <Book className="h-6 w-6 text-sky-600 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 font-extrabold tracking-wide uppercase block">STATUS: READING</span>
              <h4 className="font-extrabold text-sm text-gray-500">最近在读</h4>
              <p className="font-black text-black text-base mt-0.5">《系统之美》</p>
            </div>
          </div>

          {/* Card 2: watching */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0_0_#000] flex items-center gap-4 group hover:translate-x-[-1px] hover:shadow-[6px_6px_0_0_#000] transition-all">
            <div className="w-12 h-12 bg-pink-100 rounded-xl border-3 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000] group-hover:bg-pink-200 transition-colors">
              <Video className="h-6 w-6 text-pink-600 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 font-extrabold tracking-wide uppercase block">STATUS: BINGING</span>
              <h4 className="font-extrabold text-sm text-gray-500">最近狂刷</h4>
              <p className="font-black text-black text-base mt-0.5">短剧</p>
            </div>
          </div>

          {/* Card 3: learning */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0_0_#000] flex items-center gap-4 group hover:translate-x-[-1px] hover:shadow-[6px_6px_0_0_#000] transition-all">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl border-3 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000] group-hover:bg-emerald-200 transition-colors">
              <Brain className="h-6 w-6 text-emerald-600 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 font-extrabold tracking-wide uppercase block">STATUS: STUDYING</span>
              <h4 className="font-extrabold text-sm text-gray-500">最近感兴趣</h4>
              <p className="font-black text-black text-base mt-0.5">AI 编程 💻</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Quest and Side Quest Timeline */}
      <section className="space-y-6">
        <div className="text-center space-y-4">
          <div className="block">
            <h2 className="font-extrabold text-3xl sm:text-4xl text-black tracking-wider uppercase font-sans mb-3 drop-shadow-sm">
              地球Online
            </h2>
          </div>
          <div className="relative inline-block px-5 py-2 transition-transform duration-300 hover:scale-105 hover:rotate-1">
            <span className="absolute -inset-1.5 bg-[#ff3560] border-3 border-black transform skew-y-1 shadow-[4px_4px_0_0_#000]"></span>
            <span className="relative font-black text-xl sm:text-2xl text-white tracking-wider uppercase font-sans">
              开放游戏进度
            </span>
          </div>
          <div className="pt-4">
            <p className="text-xs text-gray-500 font-mono tracking-wide max-w-md mx-auto leading-relaxed">
              记录这台碳基主机的出厂配置、核心主线任务以及自由探索的支线任务进度。
            </p>
          </div>
        </div>

        {/* Outer school workbook board wrapping and grids inside */}
        <div className="border-4 border-black bg-white rounded-3xl shadow-[8px_8px_0px_0px_#000] overflow-hidden p-4 md:p-8 relative">
          {/* Workbook Grid paper background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1.5px,transparent_1.5px),linear-gradient(to_bottom,#e5e5e5_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-25 pointer-events-none"></div>

          {/* Core Timeline Grid & Alignment */}
          <div className="relative z-10 w-full">
            
            {/* Split Headers for MD + screens */}
            <div className="hidden md:grid grid-cols-2 gap-x-16 mb-12 text-center relative z-20">
              {/* Left Header for Main Quests */}
              <div className="flex justify-end pr-12">
                <div className="relative inline-block transition-transform duration-200 hover:scale-105">
                  <span className="absolute -inset-1.5 bg-black border-2 border-black rotate-1"></span>
                  <span className="relative text-black font-black text-sm px-6 py-2 bg-yellow-300 border-2 border-black block shadow-[4px_4px_0_0_#000]">
                    主线任务 / MAIN QUESTS (左侧)
                  </span>
                </div>
              </div>
              
              {/* Right Header for Side Quests */}
              <div className="flex justify-start pl-12">
                <div className="relative inline-block transition-transform duration-200 hover:scale-105">
                  <span className="absolute -inset-1.5 bg-black border-2 border-black -rotate-1"></span>
                  <span className="relative text-black font-black text-sm px-6 py-2 bg-pink-300 border-2 border-black block shadow-[4px_4px_0_0_#000]">
                    支线任务 / SIDE QUESTS (右侧)
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Header Info Legend */}
            <div className="md:hidden flex flex-col sm:flex-row gap-3 mb-8 relative z-10 p-3 bg-gray-50 border-3 border-black shadow-[2px_2px_0px_0px_#000]">
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 bg-yellow-300 border-2 border-black rounded shadow-[1px_1px_0_0_#000]"></span>
                <span className="font-mono font-black text-xs text-black">主线任务 (MAIN QUESTS)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 bg-pink-300 border-2 border-black rounded shadow-[1px_1px_0_0_#000]"></span>
                <span className="font-mono font-black text-xs text-black">支线任务 (SIDE QUESTS)</span>
              </div>
            </div>

            {/* Timeline center spine structure */}
            <div className="relative">
              {/* Central axis line */}
              <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-1 bg-black transform md:-translate-x-1/2 pointer-events-none z-0"></div>

              {/* Loop of all chronologically aligned items */}
              <div className="space-y-10 relative">
                {TIMELINE_ITEMS.map((item) => {
                  const isMain = item.type === 'main';

                  return (
                    <div 
                      key={item.id} 
                      className={`flex flex-col md:flex-row items-stretch md:items-center ${
                        !isMain ? 'md:flex-row-reverse' : ''
                      } relative`}
                    >
                      {/* Timeline Dot/Marker */}
                      <div 
                        className={`absolute left-[20px] md:left-1/2 top-7 w-6 h-6 rounded-full border-4 border-black bg-white z-20 transform -translate-x-1/2 transition-transform duration-300 ${
                          isMain 
                            ? 'hover:bg-yellow-300 hover:scale-130' 
                            : 'hover:bg-pink-300 hover:scale-130'
                        }`}
                      ></div>

                      {/* Card Content Column */}
                      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isMain ? 'md:pr-12' : 'md:pl-12'}`}>
                        <div 
                          className={`border-3 border-black bg-white p-5 shadow-[4px_4px_0_0_#121214] hover:shadow-[8px_8px_0_0_#121214] hover:scale-[1.03] ${
                            isMain ? 'hover:-rotate-1.5' : 'hover:rotate-1.5'
                          } active:translate-y-0.5 active:shadow-[2px_2px_0_0_#121214] transition-all duration-300 rounded-2xl relative select-none border-b-6`}
                          style={{ borderBottomColor: item.color || '#000000' }}
                        >
                          {/* Banner & Badges row */}
                          <div className="flex justify-between items-center flex-wrap gap-2 mb-3">
                            {isMain ? (
                              <span className="bg-yellow-105 text-yellow-800 font-mono font-black text-[10px] px-2.5 py-1 border-2 border-black shadow-[1.5px_1.5px_0_0_#000] bg-yellow-101 bg-yellow-100">
                                【主线】 {item.date}
                              </span>
                            ) : (
                              <span className="bg-pink-100 text-pink-700 font-mono font-black text-[10px] px-2.5 py-1 border-2 border-black shadow-[1.5px_1.5px_0_0_#000]">
                                【支线】 {item.date}
                              </span>
                            )}
                            
                            <span className="text-[10px] bg-gray-50 text-gray-700 border border-black font-semibold px-2 py-0.5">
                              已达成 / COMPLETED
                            </span>
                          </div>

                          {/* Titles */}
                          <h4 className="font-extrabold text-base text-black leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-xs font-mono text-gray-500 mt-2 leading-relaxed font-semibold">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Opposite Empty Column Spacer */}
                      <div className="hidden md:block w-1/2"></div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
