"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen, Plus, MessageSquare, Sparkles } from "lucide-react";
import clsx from "clsx";

interface SidebarProps {
  onNewChat: () => void;
}

const EXAMPLE_CHATS = [
  { id: "1", title: "Checkout flow pain points" },
  { id: "2", title: "Mobile nav usability study" },
  { id: "3", title: "Onboarding drop-off analysis" },
  { id: "4", title: "Super Points UX review" },
];

export default function Sidebar({ onNewChat }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "flex flex-col h-full bg-white border-r border-gray-100 transition-all duration-200 ease-in-out flex-shrink-0",
        collapsed ? "w-14" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-4 border-b border-gray-100">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rakuten-purple" />
            <span className="font-semibold text-gray-900 text-sm tracking-tight">
              Stella
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={clsx(
            "p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors",
            collapsed && "mx-auto"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* New Chat Button */}
      <div className="px-2 py-3">
        <button
          onClick={onNewChat}
          className={clsx(
            "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium",
            "bg-rakuten-purple text-white hover:bg-rakuten-purple-dark transition-colors",
            collapsed && "justify-center px-0"
          )}
        >
          <Plus className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>New chat</span>}
        </button>
      </div>

      {/* Chat History */}
      {!collapsed && (
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <p className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            Recent
          </p>
          <ul className="space-y-0.5">
            {EXAMPLE_CHATS.map((chat) => (
              <li key={chat.id}>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors text-left">
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                  <span className="truncate">{chat.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Footer */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">Rakuten Design Team</p>
        </div>
      )}
    </aside>
  );
}
