interface BottomNavigationProps {
  activeTab: "altin" | "doviz" | "iletisim";
  onTabChange: (tab: "altin" | "doviz" | "iletisim") => void;
}

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex">
        <button
          onClick={() => onTabChange("altin")}
          className={`flex-1 py-3 px-4 text-center transition-colors duration-200 ${
            activeTab === "altin" ? "text-[#26188d]" : "text-gray-600"
          }`}
        >
          <i className={`fas fa-coins text-xl mb-1 block ${
            activeTab === "altin" ? "text-[#26188d]" : "text-gray-500"
          }`}></i>
          <span className={`text-xs font-medium ${
            activeTab === "altin" ? "text-[#26188d]" : "text-gray-600"
          }`}>
            Altın Fiyatları
          </span>
        </button>
        
        <button
          onClick={() => onTabChange("doviz")}
          className={`flex-1 py-3 px-4 text-center transition-colors duration-200 ${
            activeTab === "doviz" ? "text-[#26188d]" : "text-gray-600"
          }`}
        >
          <i className={`fas fa-exchange-alt text-xl mb-1 block ${
            activeTab === "doviz" ? "text-[#26188d]" : "text-gray-500"
          }`}></i>
          <span className={`text-xs font-medium ${
            activeTab === "doviz" ? "text-[#26188d]" : "text-gray-600"
          }`}>
            Döviz Kurları
          </span>
        </button>
        
        <button
          onClick={() => onTabChange("iletisim")}
          className={`flex-1 py-3 px-4 text-center transition-colors duration-200 ${
            activeTab === "iletisim" ? "text-[#26188d]" : "text-gray-600"
          }`}
        >
          <i className={`fas fa-address-book text-xl mb-1 block ${
            activeTab === "iletisim" ? "text-[#26188d]" : "text-gray-500"
          }`}></i>
          <span className={`text-xs font-medium ${
            activeTab === "iletisim" ? "text-[#26188d]" : "text-gray-600"
          }`}>
            İletişim
          </span>
        </button>
      </div>
    </nav>
  );
}