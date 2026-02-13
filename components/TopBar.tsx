import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronRight, User, Edit2 } from 'lucide-react';

interface TopBarProps {
  currentTabLabel?: string;
  userName?: string;
  onUserNameChange?: (name: string) => void;
}

const TopBar: React.FC<TopBarProps> = ({ 
  currentTabLabel = '健康仪表盘', 
  userName = 'Dr. Zhang', 
  onUserNameChange 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempName(userName);
  }, [userName]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (onUserNameChange && tempName.trim()) {
      onUserNameChange(tempName);
    } else {
      setTempName(userName); // Revert if empty
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur();
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-slate-500">
        <span className="hover:text-blue-600 cursor-pointer">首页</span>
        <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
        <span className="font-medium text-slate-800">{currentTabLabel}</span>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-6">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索指标/疾病..."
            className="pl-10 pr-4 py-2 w-64 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell className="w-5 h-5" />
        </button>

        {/* User Profile Editor */}
        <div className="flex items-center space-x-3 pl-6 border-l border-slate-200">
          <div className="text-right">
            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                className="text-sm font-medium text-slate-800 border-b border-blue-500 outline-none w-24 text-right"
              />
            ) : (
              <div 
                onClick={() => onUserNameChange && setIsEditing(true)}
                className={`group flex items-center justify-end ${onUserNameChange ? 'cursor-pointer' : ''}`}
              >
                <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                  {userName}
                </p>
                {onUserNameChange && (
                  <Edit2 className="w-3 h-3 ml-1 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            )}
            <p className="text-xs text-slate-500">当前档案</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200 overflow-hidden">
            <User className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;