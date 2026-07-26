import { useState } from "react";
import {
  Plus,
  Upload,
  RefreshCw,
  Cpu,
  ArrowUpDown,
  LayoutGrid,
  List,
  Info,
  ChevronDown,
  Trash2,
  Share2,
  FileText,
  Video,
  FileSpreadsheet,
  Image,
  FolderOpen
} from "lucide-react";
import FileCard from "./FileCard";

export default function MainContent({
  files,
  selectedFile,
  onSelectFile,
  onPreviewFile,
  onDeleteFile,
  onNewFileClick,
  onUploadClick,
  isDetailsOpen,
  setIsDetailsOpen,
  activeTab
}) {
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
  const [sortField, setSortField] = useState("name"); // "name" | "size" | "modified"
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" | "desc"
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Sorting logic
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
    setShowSortMenu(false);
  };

  const getSortedFiles = () => {
    return [...files].sort((a, b) => {
      let comparison = 0;
      if (sortField === "name") {
        comparison = a.name.localeCompare(b.name);
      } else if (sortField === "size") {
        // Parse size string to numbers for comparison
        const parseSize = (sz) => {
          if (!sz || sz === "--") return 0;
          const val = parseFloat(sz);
          if (sz.includes("MB")) return val * 1024;
          return val;
        };
        comparison = parseSize(a.size) - parseSize(b.size);
      } else if (sortField === "modified") {
        comparison = a.modifiedAt.localeCompare(b.modifiedAt);
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 1500);
  };

  const sortedFiles = getSortedFiles();

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white">
      {/* Action Toolbar */}
      <div className="border-b border-gray-200 px-6 py-2.5 flex items-center justify-between bg-gray-50/50">
        {/* Left Side Controls */}
        <div className="flex items-center gap-2">
          {/* New Item Dropdown Trigger */}
          <button
            onClick={onNewFileClick}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-xs active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New</span>
            <ChevronDown className="w-3 h-3 opacity-80" />
          </button>

          {/* Upload Button */}
          <button
            onClick={onUploadClick}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-700 hover:bg-gray-100 rounded text-xs font-semibold transition-colors"
          >
            <Upload className="w-4 h-4 text-gray-500" />
            <span>Upload</span>
          </button>

          {/* Sync Button */}
          <button
            onClick={handleSync}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-700 hover:bg-gray-100 rounded text-xs font-semibold transition-colors"
          >
            <RefreshCw className={`w-4 h-4 text-gray-500 ${isSyncing ? "animate-spin text-blue-600" : ""}`} />
            <span>{isSyncing ? "Syncing..." : "Sync"}</span>
          </button>

          {/* Automate Button */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-700 hover:bg-gray-100 rounded text-xs font-semibold transition-colors hidden sm:flex">
            <Cpu className="w-4 h-4 text-gray-500" />
            <span>Automate</span>
          </button>
        </div>

        {/* Right Side Tools */}
        <div className="flex items-center gap-2">
          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-gray-600 hover:bg-gray-100 rounded text-xs font-semibold transition-colors"
            >
              <ArrowUpDown className="w-4 h-4" />
              <span>Sort</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {showSortMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowSortMenu(false)} />
                <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-20 text-xs text-gray-700 animate-scale-up">
                  <button
                    onClick={() => handleSort("name")}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center justify-between ${
                      sortField === "name" ? "font-bold text-blue-600" : ""
                    }`}
                  >
                    Name {sortField === "name" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                  <button
                    onClick={() => handleSort("size")}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center justify-between ${
                      sortField === "size" ? "font-bold text-blue-600" : ""
                    }`}
                  >
                    File Size {sortField === "size" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                  <button
                    onClick={() => handleSort("modified")}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center justify-between ${
                      sortField === "modified" ? "font-bold text-blue-600" : ""
                    }`}
                  >
                    Modified Date {sortField === "modified" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="h-4 w-px bg-gray-200" />

          {/* View Toggles */}
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded transition-colors ${
              viewMode === "grid" ? "bg-gray-200 text-gray-800" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded transition-colors ${
              viewMode === "list" ? "bg-gray-200 text-gray-800" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="List View"
          >
            <List className="w-4.5 h-4.5" />
          </button>

          <div className="h-4 w-px bg-gray-200" />

          {/* Toggle Details Panel */}
          <button
            onClick={() => setIsDetailsOpen(!isDetailsOpen)}
            className={`p-1.5 rounded transition-colors ${
              isDetailsOpen ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="Details Panel"
          >
            <Info className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Main Files Display Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Empty list fallback */}
        {sortedFiles.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 select-none">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
              🔎
            </div>
            <h3 className="text-sm font-semibold text-gray-700">No items found</h3>
            <p className="text-xs text-gray-400 max-w-sm mt-1 leading-relaxed">
              We couldn't find any documents matching your current filter. Try resetting search queries or create a new file!
            </p>
          </div>
        ) : viewMode === "grid" ? (
          /* Grid View Layout matching Screenshot */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {sortedFiles.map((file) => (
              <FileCard
                key={file.name}
                file={file}
                isSelected={selectedFile?.name === file.name}
                onSelect={onSelectFile}
                onPreview={onPreviewFile}
                onDelete={onDeleteFile}
                onShowDetails={() => {
                  onSelectFile(file);
                  setIsDetailsOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          /* List View Layout */
          <div className="border border-gray-200 rounded-lg overflow-hidden shadow-xs bg-white">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200">
                  <th className="py-2.5 px-4">Name</th>
                  <th className="py-2.5 px-4 w-40">Modified</th>
                  <th className="py-2.5 px-4 w-40">Modified By</th>
                  <th className="py-2.5 px-4 w-28 text-right">File Size</th>
                  <th className="py-2.5 px-4 w-28 text-center">Sharing</th>
                  <th className="py-2.5 px-4 w-20 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedFiles.map((file) => {
                  const isSel = selectedFile?.name === file.name;
                  return (
                    <tr
                      key={file.name}
                      onClick={() => onSelectFile(file)}
                      className={`hover:bg-blue-50/20 transition-colors cursor-pointer ${
                        isSel ? "bg-blue-50/50" : ""
                      }`}
                    >
                      <td className="py-2.5 px-4 font-medium text-gray-900 flex items-center gap-2 truncate">
                        <span className="text-base">
                          {file.type === "video" ? "🎬" : file.type === "spreadsheet" ? "📊" : file.type === "document" ? "📄" : "🖼️"}
                        </span>
                        <span>{file.name}</span>
                      </td>
                      <td className="py-2.5 px-4 text-gray-500">{file.modifiedAt}</td>
                      <td className="py-2.5 px-4 text-gray-500">{file.owner}</td>
                      <td className="py-2.5 px-4 text-right text-gray-500 font-mono">{file.size}</td>
                      <td className="py-2.5 px-4 text-center">
                        {file.isShared ? (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">
                            <Share2 className="w-3 h-3" /> Shared
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                            Private
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteFile(file);
                          }}
                          className="p-1 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
