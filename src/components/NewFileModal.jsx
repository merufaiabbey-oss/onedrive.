import { useState } from "react";
import { X, FolderPlus, FileText, FileSpreadsheet, Film, Image } from "lucide-react";

export default function NewFileModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("folder");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Set standard extensions
    let ext = "";
    let size = "0 KB";
    let thumb = "";

    switch (type) {
      case "folder":
        size = "--";
        ext = "";
        break;
      case "document":
        ext = ".pdf";
        size = "120 KB";
        thumb = "/quantity_doc.png";
        break;
      case "spreadsheet":
        ext = ".xlsx";
        size = "18 KB";
        thumb = "/specifications.png";
        break;
      case "video":
        ext = ".mov";
        size = "8.4 MB";
        thumb = "/fw47_dispersion_thumb.png";
        break;
      case "image":
        ext = ".jpeg";
        size = "450 KB";
        thumb = "/drawings_thumb.png";
        break;
      default:
        ext = "";
    }

    const newFile = {
      name: name + ext,
      type,
      extension: ext,
      size,
      owner: "Ahmed Al-Saeed",
      modifiedAt: "Just now",
      isShared: true,
      thumbnailUrl: thumb || "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&auto=format&fit=crop&q=60",
    };

    onCreate(newFile);
    setName("");
    setType("folder");
    onClose();
  };

  const types = [
    { value: "folder", label: "Folder", icon: FolderPlus, color: "text-yellow-500 bg-yellow-50" },
    { value: "document", label: "PDF Document", icon: FileText, color: "text-red-500 bg-red-50" },
    { value: "spreadsheet", label: "Excel Sheet", icon: FileSpreadsheet, color: "text-green-500 bg-green-50" },
    { value: "video", label: "Video Simulation", icon: Film, color: "text-indigo-500 bg-indigo-50" },
    { value: "image", label: "JPEG Drawing", icon: Image, color: "text-blue-500 bg-blue-50" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            Create New Item
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* File Type Selection Grid */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Select Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {types.map((t) => {
                const Icon = t.icon;
                const isSelected = type === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setType(t.value)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left text-xs font-semibold transition-all ${
                      isSelected
                        ? "border-blue-500 bg-blue-50/50 text-blue-700 shadow-sm"
                        : "border-gray-200 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <span className={`p-1.5 rounded-md ${t.color}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name Input */}
          <div className="space-y-1.5">
            <label htmlFor="item-name" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Name
            </label>
            <input
              id="item-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={`Enter name (e.g. Project Plan)`}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              autoFocus
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md active:scale-95 transition-all"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
