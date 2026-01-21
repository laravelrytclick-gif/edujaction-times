import React from 'react';

interface NavigationTabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const NavigationTabs: React.FC<NavigationTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="bg-card border-b sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab.toLowerCase())}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-all rounded-full ${
                activeTab === tab.toLowerCase()
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-background"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavigationTabs;
