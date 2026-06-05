import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeTab from './components/HomeTab';
import AboutTab from './components/AboutTab';
import ArticlesTab from './components/ArticlesTab';
import VideosTab from './components/VideosTab';
import ProductsTab from './components/ProductsTab';
import { Article, Video } from './types';
import { Mail, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('w852421540@qq.com');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  // Handle article/video selection transitions
  const handleSelectArticleFromHome = (art: Article) => {
    setSelectedArticle(art);
    setActiveTab('articles');
  };

  const handleSelectVideoFromHome = (vid: Video) => {
    setSelectedVideo(vid);
    setActiveTab('videos');
  };

  return (
    <div className="min-h-screen bg-[#ededeb] text-black selection:bg-pink-300 selection:text-black">
      {/* Outer grid backdrop layout */}
      <div className="absolute inset-0 bg-[radial-gradient(#d5d5d5_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-40 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        {/* Navigation Head */}
        <div className="w-full pt-4">
          <Header
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onContactClick={() => setContactOpen(true)}
          />
        </div>

        {/* Main core tabs router container */}
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-0 py-8">
          {activeTab === 'home' && (
            <HomeTab
              setActiveTab={setActiveTab}
              onSelectArticle={handleSelectArticleFromHome}
              onSelectVideo={handleSelectVideoFromHome}
            />
          )}

          {activeTab === 'about' && <AboutTab />}

          {activeTab === 'articles' && (
            <ArticlesTab
              selectedArticle={selectedArticle}
              setSelectedArticle={setSelectedArticle}
            />
          )}

          {activeTab === 'videos' && (
            <VideosTab
              selectedVideo={selectedVideo}
              setSelectedVideo={setSelectedVideo}
            />
          )}

          {activeTab === 'products' && <ProductsTab />}
        </main>

        {/* Bottom friends scroll and full banner */}
        <Footer setActiveTab={setActiveTab} />
      </div>

      {/* Styled Brutalist Message Broadcast Drawer / Popup */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl overflow-hidden flex flex-col animate-[scale-in_0.15s_ease-out]">
            {/* Header section */}
            <div className="bg-[#ff79c6] p-4 border-b-4 border-black flex items-center justify-between relative text-black">
              <div className="flex items-center gap-1.5 font-bold">
                <Mail className="h-5 w-5 stroke-[2.5]" />
                <span className="font-mono font-black text-xs bg-white border-2 border-black px-2 py-0.5 shadow-[1.5px_1.5px_0_0_#000]">
                  商务合作
                </span>
              </div>
              <button
                onClick={() => setContactOpen(false)}
                className="cursor-pointer border-3 border-black bg-white text-black p-1 hover:bg-black hover:text-white shadow-[2px_2px_0_0_#000] hover:shadow-none active:translate-x-[1px] active:translate-y-[1px] transition-all rounded-full"
              >
                <X size={15} strokeWidth={2.5} />
              </button>
            </div>

            {/* Core Body */}
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-bold text-gray-700 leading-relaxed">
                  如有任何商务合作、项目提案或媒体咨询，欢迎通过电子邮件直接与我取得联系：
                </p>
              </div>

              {/* Neo-brutalist Email Card */}
              <div className="border-3 border-black bg-yellow-105 p-5 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden bg-yellow-50">
                <div className="flex flex-col items-center justify-between gap-4">
                  <div className="text-center w-full">
                    <span className="block text-[10px] font-mono font-black text-black opacity-70 uppercase tracking-widest mb-2">
                      BUSINESS EMAIL / 商务邮箱
                    </span>
                    <a
                      href="mailto:w852421540@qq.com"
                      className="block font-mono text-lg md:text-xl font-black text-black bg-white border-2 border-black px-3 py-2.5 hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] text-center duration-150"
                    >
                      w852421540@qq.com
                    </a>
                  </div>

                  <div className="flex gap-3 w-full">
                    <button
                      onClick={handleCopyEmail}
                      className="flex-1 cursor-pointer select-none text-center font-black text-xs border-2 border-black bg-yellow-300 hover:bg-black hover:text-yellow-300 text-black py-2.5 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
                    >
                      {copied ? '✅ 已复制！' : '📋 复制邮箱'}
                    </button>
                    <a
                      href="mailto:w852421540@qq.com"
                      className="flex-1 cursor-pointer select-none text-center font-black text-xs border-2 border-black bg-white hover:bg-black hover:text-white text-black py-2.5 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all flex items-center justify-center gap-1"
                    >
                      <span>✉️ 发送邮件</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="cursor-pointer border-2 border-black bg-white hover:bg-gray-100 px-6 py-2 font-bold text-xs shadow-[2px_2px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] transition-all"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
