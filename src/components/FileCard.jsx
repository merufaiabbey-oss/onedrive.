import { useState } from "react";
import { MoreVertical, Check, Eye, Trash2, Download, Info } from "lucide-react";

// File type icon badges matching the screenshot colors
function FileTypeBadge({ type, extension }) {
  if (type === "video") {
    return (
      <svg viewBox="0 0 16 16" width="16" height="16" className="shrink-0">
        <rect width="16" height="16" rx="2" fill="#c8102e"/>
        <polygon points="5,4 5,12 13,8" fill="white"/>
      </svg>
    );
  }
  if (type === "image") {
    return (
      <svg viewBox="0 0 16 16" width="16" height="16" className="shrink-0">
        <rect width="16" height="16" rx="2" fill="#c8102e"/>
        <rect x="2" y="4" width="12" height="8" rx="1" fill="none" stroke="white" strokeWidth="1.2"/>
        <circle cx="5.5" cy="7" r="1.2" fill="white"/>
        <polyline points="2,12 6,8 9,10.5 11,8.5 14,12" fill="none" stroke="white" strokeWidth="1.2"/>
      </svg>
    );
  }
  if (type === "document") {
    return (
      <svg viewBox="0 0 16 16" width="16" height="16" className="shrink-0">
        <rect width="16" height="16" rx="2" fill="#c8102e"/>
        <text x="3" y="12" fontSize="8" fill="white" fontFamily="Arial" fontWeight="bold">PDF</text>
      </svg>
    );
  }
  if (type === "spreadsheet") {
    return (
      <svg viewBox="0 0 16 16" width="16" height="16" className="shrink-0">
        <rect width="16" height="16" rx="2" fill="#1d6f42"/>
        <text x="2" y="12" fontSize="7.5" fill="white" fontFamily="Arial" fontWeight="bold">XLS</text>
      </svg>
    );
  }
  // folder
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className="shrink-0">
      <path d="M1 4 Q1 3 2 3 L6 3 L7 4.5 L14 4.5 Q15 4.5 15 5.5 L15 13 Q15 14 14 14 L2 14 Q1 14 1 13 Z" fill="#f0c040"/>
    </svg>
  );
}

export default function FileCard({
  file,
  isSelected,
  onSelect,
  onPreview,
  onDelete,
  onShowDetails,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onSelect(isSelected ? null : file)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex flex-col border rounded bg-white overflow-hidden cursor-pointer select-none transition-all duration-150 ${
        isSelected
          ? "border-blue-500 ring-2 ring-blue-400/30 shadow-sm"
          : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
      }`}
    >
      {/* Checkbox — top-left, visible on hover/selected */}
      <button
        onClick={(e) => { e.stopPropagation(); onSelect(isSelected ? null : file); }}
        className={`absolute top-1.5 left-1.5 z-10 w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
          isSelected
            ? "bg-blue-600 border-blue-600 opacity-100"
            : "bg-white/90 border-gray-300 opacity-0 group-hover:opacity-100"
        }`}
      >
        {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
      </button>

      {/* Three-dot menu — top-right */}
      <div className="absolute top-1 right-1 z-10">
        <button
          onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
          className={`p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-opacity bg-white/80 ${
            showMenu ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <MoreVertical className="w-3.5 h-3.5" />
        </button>

        {showMenu && (
          <>
            <div className="fixed inset-0 z-20" onClick={() => setShowMenu(false)} />
            <div className="absolute right-0 mt-0.5 w-36 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-30 text-xs text-gray-700">
              <button
                onClick={(e) => { e.stopPropagation(); onPreview(file); setShowMenu(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
              >
                <Eye className="w-3.5 h-3.5 text-gray-400" /> Preview
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onShowDetails(); setShowMenu(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
              >
                <Info className="w-3.5 h-3.5 text-gray-400" /> Details
              </button>
              <hr className="border-gray-100 my-0.5" />
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(file); setShowMenu(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </>
        )}
      </div>

      {/* Thumbnail — clicking opens preview */}
      <div
        onClick={(e) => { e.stopPropagation(); onPreview(file); }}
        className="w-full aspect-[4/3] bg-gray-100 overflow-hidden relative"
      >
        <img
          src={file.thumbnailUrl}
          alt={file.name}
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Video play icon overlay */}
        {file.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/5">
            <div className="w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="#333">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Footer label — matches screenshot exactly */}
      <div className="flex items-center gap-1.5 px-2 py-1.5 border-t border-gray-100">
        <FileTypeBadge type={file.type} extension={file.extension} />
        <span
          className="text-[11px] text-gray-700 truncate leading-tight font-normal"
          title={file.name}
        >
          {file.name}
        </span>
      </div>
    </div>
  );
}
