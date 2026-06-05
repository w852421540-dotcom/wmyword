import { Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onContactClick: () => void;
}

export default function Header({ activeTab, setActiveTab, onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'about', label: '关于我' },
    { id: 'articles', label: '文章' },
    { id: 'videos', label: '视频' },
    { id: 'products', label: '产品' }
  ];

  return (
    <header className="sticky top-4 z-40 w-full px-4 md:px-0">
      <div className="mx-auto max-w-4xl">
        {/* Desktop Navigation pill */}
        <div className="flex h-14 items-center justify-between border-4 border-black bg-white px-6 py-2 shadow-[4px_4px_0px_0px_#000] rounded-full">
          {/* Invisible spacer for perfect centering on desktop if needed, or active brand */}
          <div className="w-6 md:block hidden"></div>
          
          {/* Centered navigation items */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`cursor-pointer px-4 py-1.5 font-bold transition-all duration-200 hover:scale-110 active:scale-95 ${
                    isSelected
                      ? 'border-3 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000]'
                      : 'text-gray-700 border-3 border-transparent hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions (Mail icon) */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onContactClick}
              className="cursor-pointer rounded-full p-1.5 transition-all text-black hover:bg-gray-100"
              title="联系我"
            >
              <Mail className="h-5 w-5 stroke-[2.5]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-black"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 stroke-[2.5]" /> : <Menu className="h-6 w-6 stroke-[2.5]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="mt-2 flex flex-col space-y-2 rounded-2xl border-4 border-black bg-white p-4 shadow-[4px_4px_0px_0px_#000] md:hidden">
            {navItems.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full py-2.5 text-center font-bold text-lg border-2 rounded-xl transition-all ${
                    isSelected
                      ? 'border-black bg-yellow-300 text-black shadow-[3px_3px_0px_0px_#000]'
                      : 'border-transparent text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
