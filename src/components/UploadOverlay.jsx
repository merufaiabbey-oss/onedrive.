import { useState, useEffect } from "react";
import { UploadCloud, CheckCircle2, Loader2 } from "lucide-react";

export default function UploadOverlay({ onUploadComplete }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleDragOver = (e) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = (e) => {
      e.preventDefault();
      // Only drag leave if moving out of window
      if (e.clientX === 0 && e.clientY === 0) {
        setIsDragging(false);
      }
    };

    const handleDrop = (e) => {
      e.preventDefault();
      setIsDragging(false);
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        simulateUpload(files[0]);
      }
    };

    window.addEventListener("dragover", handleDragOver);
    window.addEventListener("dragleave", handleDragLeave);
    window.addEventListener("drop", handleDrop);

    return () => {
      window.removeEventListener("dragover", handleDragOver);
      window.removeEventListener("dragleave", handleDragLeave);
      window.removeEventListener("drop", handleDrop);
    };
  }, []);

  const simulateUpload = (file) => {
    setUploadingFile(file.name);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Determine type from extension
            const ext = "." + file.name.split(".").pop().toLowerCase();
            let type = "document";
            let thumb = "";
            if ([".mp4", ".mov", ".avi"].includes(ext)) {
              type = "video";
              thumb = "/fw47_dispersion_thumb.png";
            } else if ([".png", ".jpg", ".jpeg", ".gif"].includes(ext)) {
              type = "image";
              thumb = "/drawings_thumb.png";
            } else if ([".xls", ".xlsx", ".csv"].includes(ext)) {
              type = "spreadsheet";
              thumb = "/specifications.png";
            } else {
              thumb = "/quantity_doc.png";
            }

            const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
            const sizeStr = sizeMb !== "0.0" ? `${sizeMb} MB` : `${(file.size / 1024).toFixed(0)} KB`;

            onUploadComplete({
              name: file.name,
              type,
              extension: ext,
              size: sizeStr,
              owner: "Ahmed Al-Saeed",
              modifiedAt: "Just now",
              isShared: true,
              thumbnailUrl: thumb,
            });
            setUploadingFile(null);
          }, 600);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  if (!isDragging && !uploadingFile) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      {/* Dragging Overlay */}
      {isDragging && (
        <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-xs border-4 border-dashed border-blue-500 m-4 rounded-2xl flex flex-col items-center justify-center text-blue-600 select-none animate-pulse pointer-events-auto">
          <UploadCloud className="w-16 h-16 mb-4" />
          <h2 className="text-xl font-bold">Drop files here to upload</h2>
          <p className="text-sm mt-1 opacity-80">Supports documents, spreadsheets, videos and drawings</p>
        </div>
      )}

      {/* Uploading Progress Panel (fixed at bottom right) */}
      {uploadingFile && (
        <div className="absolute bottom-6 right-6 bg-white border border-gray-200 rounded-xl shadow-2xl p-4 w-80 pointer-events-auto select-none animate-slide-up">
          <div className="flex items-center gap-3">
            {progress < 100 ? (
              <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold text-gray-700 truncate">
                {progress < 100 ? "Uploading file..." : "Upload completed!"}
              </h4>
              <p className="text-[10px] text-gray-400 truncate mt-0.5">{uploadingFile}</p>
            </div>
            <span className="text-xs font-bold text-gray-500 font-mono">{progress}%</span>
          </div>

          <div className="mt-3 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-150 ${progress < 100 ? "bg-blue-500" : "bg-green-500"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
