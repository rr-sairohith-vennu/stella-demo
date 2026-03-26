import { useState } from 'react';

interface SidebarProps {
  onNewChat: () => void;
}

const EXAMPLE_CHATS = [
  { id: '1', title: 'Checkout flow pain points' },
  { id: '2', title: 'Mobile nav usability study' },
  { id: '3', title: 'Onboarding drop-off analysis' },
  { id: '4', title: 'Super Points UX review' },
];

export default function Sidebar({ onNewChat }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside className={`flex flex-col h-full bg-white border-r border-gray-100 transition-all duration-200 flex-shrink-0 ${collapsed ? 'w-14' : 'w-64'}`}>
      <div className="flex items-center justify-between px-3 py-4 border-b border-gray-100">
        {!collapsed && <span className="font-semibold text-gray-900 text-sm">✦ Stella</span>}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 ${collapsed ? 'mx-auto' : ''}`}
          aria-label={collapsed ? 'Expand' : 'Collapse'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </button>
      </div>
      <div className="px-2 py-3">
        <button
          type="button"
          onClick={onNewChat}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-rakuten-purple text-white hover:bg-rakuten-purple-dark ${collapsed ? 'justify-center' : ''}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {!collapsed && <span>New chat</span>}
        </button>
      </div>
      {!collapsed && (
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <p className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">Recent</p>
          <ul className="space-y-0.5">
            {EXAMPLE_CHATS.map((chat) => (
              <li key={chat.id}>
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 text-left"
                >
                  <span className="truncate">{chat.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">Rakuten Design Team</p>
        </div>
      )}
    </aside>
  );
}
