import { Github, Play, ExternalLink } from 'lucide-react';
import { DIGITAL_FRIENDS } from '../data';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="w-full mt-16">
      {/* Main Dark Footer */}
      <div className="bg-black text-white py-16 px-6 relative overflow-hidden">
        {/* Subtle grid accent background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Main Slogan Section */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-sans font-extrabold text-2xl lg:text-3xl tracking-tight text-white mb-4 leading-tight">
                Let's build something <br />
                <span className="text-[#ff79c6] underline decoration-3 decoration-white underline-offset-4">extraordinary</span> together.
              </h2>
              <p className="text-gray-400 font-mono text-sm max-w-md mt-4">
                "一定会成为一个很棒的大人！"
              </p>
            </div>
            <div className="hidden md:block text-gray-500 font-mono text-xs mt-12">
              BUILD WITH PASSION & GRAPHIC VIBES © {new Date().getFullYear()}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans font-bold text-lg text-white mb-6 border-b border-gray-800 pb-2">
              Explore
            </h3>
            <ul className="space-y-3 font-medium text-sm">
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="text-gray-400 hover:text-white transition-all cursor-pointer hover:translate-x-1 inline-block"
                >
                  Home / 首页
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('about')}
                  className="text-gray-400 hover:text-white transition-all cursor-pointer hover:translate-x-1 inline-block"
                >
                  About / 关于我
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('articles')}
                  className="text-gray-400 hover:text-white transition-all cursor-pointer hover:translate-x-1 inline-block"
                >
                  Articles / 文章
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('videos')}
                  className="text-gray-400 hover:text-white transition-all cursor-pointer hover:translate-x-1 inline-block"
                >
                  Videos / 视频
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('products')}
                  className="text-gray-400 hover:text-white transition-all cursor-pointer hover:translate-x-1 inline-block"
                >
                  Products / 产品
                </button>
              </li>
            </ul>
          </div>

          {/* Social Connect Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans font-bold text-lg text-white mb-6 border-b border-gray-800 pb-2">
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/w852421540-dotcom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] border border-gray-700 px-4 py-2 hover:border-white text-sm font-bold text-white transition-all cursor-pointer"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://v.douyin.com/LTIPA1IEchc/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] border border-gray-700 px-4 py-2 hover:border-white text-sm font-bold text-white transition-all cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center font-bold text-[10px] bg-black text-[#00f5ff] border border-[#ff0050] rounded-sm shadow-[0.5px_0.5px_0px_#ff0050]">DY</span> 抖音 (Douyin)
              </a>
              <a
                href="https://www.zhihu.com/people/wumy1688"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#0084ff] hover:bg-[#0073e6] border border-transparent px-4 py-2 text-sm font-bold text-white transition-all cursor-pointer"
              >
                <span className="font-sans font-extrabold text-white bg-blue-700 px-1 rounded-sm text-xs">知</span> 知乎 (Zhihu)
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metadata bar */}
        <div className="max-w-4xl mx-auto mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="md:hidden text-gray-500 font-mono text-xs">
            BUILD WITH PASSION & GRAPHIC VIBES © {new Date().getFullYear()}
          </div>
          <div className="text-gray-500 font-mono text-xs">
            © 2026 没u烦恼io. All rights reserved.
          </div>
          <div className="flex space-x-4 text-gray-500 font-sans text-xs">
            <a href="#privacy" className="hover:text-gray-300">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
