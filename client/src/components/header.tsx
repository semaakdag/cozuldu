import { RefreshCw, Sparkles, Circle } from "lucide-react";

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function Header({ onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-br from-[#1a045c] via-[#270592] to-[#1e0269] shadow-2xl relative overflow-hidden border-b border-white/10">
      {/* Enhanced Glassmorphism Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-white/0 backdrop-blur-xl"></div>
      
      {/* Animated Geometric Pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-10 -left-10 w-40 h-40 bg-white rounded-full animate-float-slow"></div>
        <div className="absolute -bottom-20 -right-10 w-60 h-60 bg-white rounded-full animate-float-medium"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-white rounded-full animate-pulse-slow"></div>
      </div>

      {/* Shimmer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>

      <div className="px-6 py-5 relative z-10">
        <div className="flex items-center justify-between">
          {/* Enhanced Logo & Brand */}
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <div className="w-14 h-14 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center shadow-2xl border border-white/20 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-glow">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1a045c] to-[#270592] rounded-xl flex items-center justify-center shadow-inner">
                  <Sparkles className="w-6 h-6 text-white fill-current animate-sparkle" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#270592] to-[#3a25b8] rounded-full border-2 border-[#1a045c] shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="space-y-1">
              <h1 className="text-2xl font-black text-white font-['Inter'] tracking-tight drop-shadow-2xl bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
                PAMUKCU
              </h1>
              <p className="text-sm text-white/80 font-medium font-['Inter'] tracking-wide flex items-center">
                <span className="bg-white/10 px-2 py-1 rounded-lg backdrop-blur-sm border border-white/10">
                  Canlı Piyasa Takibi
                </span>
              </p>
            </div>
          </div>
          
          {/* Enhanced Controls */}
          <div className="flex items-center space-x-4">
            {/* Refresh Button */}
    

            {/* Enhanced Live Status */}
            <div className="group relative">
              <div className="flex items-center space-x-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 backdrop-blur-sm shadow-lg transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:shadow-glow">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    {/* Yeşil tonları korundu */}
                    <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-60"></div>
                  </div>
                  <span className="text-sm font-semibold text-white font-['Inter'] tracking-wider bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    CANLI
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Glow Effect */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
        <div className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-sm"></div>
      </div>
    </header>
  );
}