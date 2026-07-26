import { Folder, Clock, Users, Smartphone, HelpCircle } from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "my-files", label: "My Files", icon: Folder },
    { id: "recent", label: "Recent", icon: Clock },
    { id: "shared", label: "Shared", icon: Users },
  ];

  return (
    <aside className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col justify-between h-[calc(100vh-48px)] shrink-0 select-none">
      {/* Top Section */}
      <div className="flex-1 overflow-y-auto py-4">
        {/* Section Header: Files Directory */}
        <div className="px-6 mb-2">
          <h2 className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Files Directory
          </h2>
        </div>

        {/* Main Nav Links */}
        <nav className="space-y-0.5 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded transition-colors group relative ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {/* Visual indicator bar on the left */}
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded bg-blue-600" />
                )}
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-500"
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Section: Shared Libraries */}
        <div className="mt-8 px-6">
          <h2 className="text-xs font-semibold tracking-wider text-gray-500 uppercase mb-3">
            Shared Libraries
          </h2>
          <div className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500 leading-relaxed">
              Sites help you work with your team. Share news, files, and collaborate. Find or create them easily.
            </p>
            <button className="mt-3 text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
              Find more sites
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-200 bg-gray-50/50 space-y-3">
        <a
          href="#"
          className="flex items-center gap-2.5 text-xs text-gray-600 hover:text-blue-600 font-medium transition-colors"
        >
          <Smartphone className="w-4 h-4 text-gray-400" />
          <span>Get the mobile apps</span>
        </a>
        <a
          href="#"
          className="flex items-center gap-2.5 text-xs text-gray-600 hover:text-blue-600 font-medium transition-colors"
        >
          <HelpCircle className="w-4 h-4 text-gray-400" />
          <span>Return to classic experience</span>
        </a>
      </div>
    </aside>
  );
}
