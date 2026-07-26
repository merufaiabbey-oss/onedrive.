import { useEffect, useRef, useState } from "react";
import { Grid, Search, HelpCircle, Settings, MoreVertical, Menu, LogOut } from "lucide-react";
import { useAuth } from "./context/AuthContext.jsx";

// "ahmed.al-saeed@perper.com" -> "AA";  "ahmed@perper.com" -> "AH"
function initialsFromEmail(email) {
  const localPart = (email ?? "").split("@")[0];
  const words = localPart.split(/[._\-+]+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return localPart.slice(0, 2).toUpperCase() || "?";
}

export default function PerperHeader({
  onMenuClick,
  onSearch,
  currentCategory,
  onCategoryChange,
  authLoading,
  onSignInClick,
  onSignedOut,
}) {
  const { user, signOut } = useAuth();
  const [query, setQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [isMenuOpen]);

  const handleSignOut = async () => {
    setIsMenuOpen(false);
    await signOut();
    onSignedOut?.();
  };

  const handleSearchChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    onSearch?.(newQuery);
  };

  const handleCategorySelect = (e) => {
    onCategoryChange?.(e.target.value);
  };

  return (
    <header className="w-full bg-blue-700 text-white select-none shadow-md z-40 relative">
      {/* Top Row: Left brand and Center search */}
      <div className="h-12 flex items-center justify-between px-4">
        {/* Left side: Waffle, Hamburger, and Brand */}
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuClick}
            className="p-1.5 hover:bg-blue-600 rounded transition-colors"
            title="App Launcher"
          >
            <Grid className="w-5 h-5 text-white" />
          </button>

          <button
            onClick={onMenuClick}
            className="p-1.5 hover:bg-blue-600 rounded transition-colors hidden md:block"
            title="Menu"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>

          {/* Orange Brand Box matching Redacted Screenshot */}
          <div className="flex items-center gap-2.5 pl-1.5">
          
            <span className="font-bold text-sm uppercase tracking-wider hidden sm:inline-block">
              OneDrive
            </span>
          </div>
        </div>

        {/* Center Search Bar */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative flex items-center bg-white/10 hover:bg-white/15 focus-within:bg-white focus-within:text-gray-900 rounded border border-transparent focus-within:border-gray-200 transition-all shadow-inner h-8.5 px-3">
            <Search className="w-4 h-4 text-white/70 focus-within:text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search files, folders or active sharing..."
              className="w-full bg-transparent border-none outline-none text-xs text-white focus:text-gray-900 placeholder-white/70 focus:placeholder-gray-400 px-2 h-full"
            />

            {/* Inline category select dropdown */}
            <div className="h-4 w-px bg-white/20 focus-within:bg-gray-200 mx-1 shrink-0" />
            <select
              value={currentCategory}
              onChange={handleCategorySelect}
              className="bg-transparent text-white/80 focus-within:text-gray-700 font-semibold text-[10px] uppercase outline-none cursor-pointer pr-1 py-1 shrink-0 border-none max-w-[80px]"
            >
              <option className="text-gray-800" value="all">All files</option>
              <option className="text-gray-800" value="video">Videos</option>
              <option className="text-gray-800" value="image">Drawings</option>
              <option className="text-gray-800" value="document">PDFs</option>
              <option className="text-gray-800" value="spreadsheet">Excel</option>
            </select>
          </div>
        </div>

        {/* Empty space to balance layout */}
        <div className="w-0"></div>
      </div>

      {/* Bottom Row: Right side tools & Profile */}
      <div className="h-10 flex items-center justify-end px-4 border-t border-blue-600/30">
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-blue-600 rounded text-white/90 hover:text-white transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>

          <button className="p-1.5 hover:bg-blue-600 rounded text-white/90 hover:text-white transition-colors" title="Settings">
            <Settings className="w-4.5 h-4.5" />
          </button>

          <button className="p-1.5 hover:bg-blue-600 rounded text-white/90 hover:text-white transition-colors" title="Help">
            <HelpCircle className="w-4.5 h-4.5" />
          </button>

          {/* Profile Avatar / Sign in */}
          {authLoading ? (
            <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setIsMenuOpen((open) => !open)}
                title={user.email}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 border-2 border-white/90 text-white font-bold text-xs select-none shadow-md cursor-pointer hover:scale-102 transition-transform"
              >
                {initialsFromEmail(user.email)}
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 text-gray-700 animate-scale-up">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide font-semibold">
                      Signed in as
                    </p>
                    <p className="text-xs font-semibold text-gray-800 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-50 transition-colors text-left"
                  >
                    <LogOut className="w-3.5 h-3.5 text-gray-500" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onSignInClick}
              className="px-3 h-8 rounded bg-white text-blue-700 text-xs font-bold hover:bg-blue-50 transition-colors shadow-sm"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

