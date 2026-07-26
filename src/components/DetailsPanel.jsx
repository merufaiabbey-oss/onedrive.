import { X, Calendar, User, HardDrive, Info, Share2 } from "lucide-react";

export default function DetailsPanel({ selectedFile, onClose }) {
  if (!selectedFile) {
    return (
      <aside className="w-80 border-l border-gray-200 bg-white h-[calc(100vh-48px)] flex flex-col items-center justify-center p-6 text-center shrink-0">
        <Info className="w-12 h-12 text-gray-300 mb-3" />
        <h3 className="text-sm font-semibold text-gray-700 mb-1">No file selected</h3>
        <p className="text-xs text-gray-400 max-w-[200px]">
          Select a file or folder to view its properties and activity details.
        </p>
      </aside>
    );
  }

  // Determine thumbnail and icons
  let previewSrc = selectedFile.thumbnailUrl;
  let fileTypeLabel = selectedFile.extension.toUpperCase() + " File";
  if (selectedFile.type === "video") fileTypeLabel = "Video File";
  if (selectedFile.type === "spreadsheet") fileTypeLabel = "Excel Spreadsheet";
  if (selectedFile.type === "document") fileTypeLabel = "PDF Document";

  return (
    <aside className="w-80 border-l border-gray-200 bg-white h-[calc(100vh-48px)] flex flex-col shrink-0 overflow-y-auto shadow-lg relative animate-slide-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-semibold text-gray-800">Details</h2>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          aria-label="Close panel"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="p-4 flex-1 space-y-6">
        {/* Preview Thumbnail */}
        <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center relative aspect-video shadow-inner">
          <img
            src={previewSrc}
            alt={selectedFile.name}
            className="w-full h-full object-cover"
          />
          {selectedFile.type === "video" && (
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/95 text-blue-600 shadow-md">
                ▶
              </span>
            </div>
          )}
        </div>

        {/* Title & Type */}
        <div>
          <h3 className="text-base font-bold text-gray-900 break-words line-clamp-2">
            {selectedFile.name}
          </h3>
          <span className="inline-block mt-1 text-xs px-2 py-0.5 font-medium rounded-full bg-gray-100 text-gray-600">
            {fileTypeLabel}
          </span>
        </div>

        {/* Info Grid */}
        <div className="space-y-3.5 border-t border-gray-100 pt-4">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Properties
          </h4>

          <div className="grid grid-cols-3 gap-y-3 text-xs">
            <div className="text-gray-400 flex items-center gap-1.5 col-span-1">
              <HardDrive className="w-3.5 h-3.5" /> Size
            </div>
            <div className="text-gray-800 col-span-2 font-medium">{selectedFile.size}</div>

            <div className="text-gray-400 flex items-center gap-1.5 col-span-1">
              <User className="w-3.5 h-3.5" /> Owner
            </div>
            <div className="text-gray-800 col-span-2 font-medium">{selectedFile.owner}</div>

            <div className="text-gray-400 flex items-center gap-1.5 col-span-1">
              <Calendar className="w-3.5 h-3.5" /> Modified
            </div>
            <div className="text-gray-800 col-span-2 font-medium">{selectedFile.modifiedAt}</div>

            <div className="text-gray-400 flex items-center gap-1.5 col-span-1">
              <Share2 className="w-3.5 h-3.5" /> Sharing
            </div>
            <div className="text-gray-800 col-span-2 font-medium">
              {selectedFile.isShared ? "Shared with Organization" : "Private (Just me)"}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-3 border-t border-gray-100 pt-4">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Recent Activity
          </h4>
          <div className="relative pl-4 border-l border-gray-200 ml-1.5 space-y-4">
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-white" />
              <p className="text-xs text-gray-700">
                <span className="font-semibold">{selectedFile.owner}</span> updated this file.
              </p>
              <span className="text-[10px] text-gray-400">Just now</span>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-gray-300 ring-4 ring-white" />
              <p className="text-xs text-gray-700">
                File permissions updated to <span className="font-medium text-gray-600">Shared</span>.
              </p>
              <span className="text-[10px] text-gray-400">Yesterday, 4:12 PM</span>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-gray-300 ring-4 ring-white" />
              <p className="text-xs text-gray-700">
                <span className="font-semibold">{selectedFile.owner}</span> uploaded this item.
              </p>
              <span className="text-[10px] text-gray-400">July 23, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
