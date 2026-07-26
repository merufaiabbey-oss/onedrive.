import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import PerperHeader from "./PerperHeader.jsx";
import Sidebar from "./components/Sidebar.jsx";
import MainContent from "./components/MainContent.jsx";
import DetailsPanel from "./components/DetailsPanel.jsx";
import FilePreviewModal from "./components/FilePreviewModal.jsx";
import NewFileModal from "./components/NewFileModal.jsx";
import UploadOverlay from "./components/UploadOverlay.jsx";
import AuthModal from "./components/AuthModal.jsx";
import { CheckCircle2, AlertCircle } from "lucide-react";

// Thumbnails from the public folder (placed there by the user)
const THUMB_VIDEO    = "/image copy 3.png";   // FW47_dispersion.mov
const THUMB_DRAWING  = "/image copy 2.png";   // DRAWINGS.JPEG
const THUMB_DOC      = "/image copy.png";     // Quantity_doc.pdf
const THUMB_SHEET    = "/image.png";          // Specifications.xlsx

const initialSharedFiles = [
  {
    name: "FW47_dispersion.mov",
    type: "video",
    extension: ".mov",
    size: "4.8 MB",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "2 hours ago",
    isShared: true,
    thumbnailUrl: THUMB_VIDEO,
  },
  {
    name: "DRAWINGS.JPEG",
    type: "image",
    extension: ".jpeg",
    size: "840 KB",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "1 day ago",
    isShared: true,
    thumbnailUrl: THUMB_DRAWING,
  },
  {
    name: "Quantity_doc.pdf",
    type: "document",
    extension: ".pdf",
    size: "120 KB",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "3 days ago",
    isShared: true,
    thumbnailUrl: THUMB_DOC,
  },
  {
    name: "Specifications.xlsx",
    type: "spreadsheet",
    extension: ".xlsx",
    size: "18 KB",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "5 days ago",
    isShared: true,
    thumbnailUrl: THUMB_SHEET,
  },
];

const initialMyFiles = [
  {
    name: "Engineering Drafts",
    type: "folder",
    extension: "",
    size: "--",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "1 hour ago",
    isShared: false,
    thumbnailUrl: THUMB_DRAWING,
  },
  {
    name: "Core Components",
    type: "folder",
    extension: "",
    size: "--",
    owner: "Ahmed Al-Saeed",
    modifiedAt: "Yesterday",
    isShared: true,
    thumbnailUrl: THUMB_DOC,
  },
];

export default function App() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("shared");
  const [sharedFiles, setSharedFiles] = useState(initialSharedFiles);
  const [myFiles, setMyFiles] = useState(initialMyFiles);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const [isNewFileModalOpen, setIsNewFileModalOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authFile, setAuthFile] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  };

  // Runs `action` when signed in; otherwise opens the auth modal and replays
  // the action once the user gets a session.
  const requireAuth = (file, action) => {
    if (user) {
      action();
      return;
    }
    setAuthFile(file);
    setPendingAction(() => action);
    setShowAuthModal(true);
  };

  // Once a session exists, dismiss the auth modal and replay whatever the user
  // was trying to do when they hit the gate.
  useEffect(() => {
    if (!user) return;
    setShowAuthModal(false);
    setAuthFile(null);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  }, [user, pendingAction]);

  const getActiveTabFiles = () => {
    if (activeTab === "my-files") return myFiles;
    if (activeTab === "shared") return sharedFiles;
    return [...sharedFiles, ...myFiles].filter(
      (f) =>
        f.modifiedAt.includes("hour") ||
        f.modifiedAt.includes("day") ||
        f.modifiedAt === "Just now" ||
        f.modifiedAt === "Yesterday"
    );
  };

  const filteredFiles = getActiveTabFiles().filter((file) => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = searchCategory === "all" || file.type === searchCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDeleteFile = (fileToDelete) => {
    if (activeTab === "shared") {
      setSharedFiles((prev) => prev.filter((f) => f.name !== fileToDelete.name));
    } else {
      setMyFiles((prev) => prev.filter((f) => f.name !== fileToDelete.name));
    }
    if (selectedFile?.name === fileToDelete.name) setSelectedFile(null);
    addToast(`Deleted "${fileToDelete.name}"`, "info");
  };

  const handleCreateFile = (newFile) => {
    const thumbMap = {
      video: THUMB_VIDEO,
      image: THUMB_DRAWING,
      document: THUMB_DOC,
      spreadsheet: THUMB_SHEET,
    };
    const fileWithThumb = { ...newFile, thumbnailUrl: thumbMap[newFile.type] || THUMB_DOC };
    if (activeTab === "shared") setSharedFiles((prev) => [fileWithThumb, ...prev]);
    else setMyFiles((prev) => [fileWithThumb, ...prev]);
    setSelectedFile(fileWithThumb);
    addToast(`Created "${newFile.name}"`, "success");
  };

  const handleUploadComplete = (newFile) => {
    const thumbMap = {
      video: THUMB_VIDEO,
      image: THUMB_DRAWING,
      document: THUMB_DOC,
      spreadsheet: THUMB_SHEET,
    };
    const fileWithThumb = { ...newFile, thumbnailUrl: thumbMap[newFile.type] || THUMB_DOC };
    if (activeTab === "shared") setSharedFiles((prev) => [fileWithThumb, ...prev]);
    else setMyFiles((prev) => [fileWithThumb, ...prev]);
    addToast(`Uploaded "${newFile.name}"`, "success");
  };

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden font-sans antialiased text-gray-800">
      {/* Top Header */}
      <PerperHeader
        currentCategory={searchCategory}
        onCategoryChange={setSearchCategory}
        onSearch={setSearchQuery}
        onMenuClick={() => {}}
        authLoading={authLoading}
        onSignInClick={() => {
          setAuthFile(null);
          setShowAuthModal(true);
        }}
        onSignedOut={() => {
          setSelectedFile(null);
          setPreviewFile(null);
          setIsDetailsOpen(false);
          addToast("Signed out", "info");
        }}
      />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <MainContent
          files={filteredFiles}
          selectedFile={selectedFile}
          onSelectFile={(file) => {
            if (!file) {
              setSelectedFile(null);
              return;
            }
            requireAuth(file, () => setSelectedFile(file));
          }}
          onPreviewFile={(file) =>
            requireAuth(file, () => setPreviewFile(file))
          }
          onDeleteFile={(file) => requireAuth(file, () => handleDeleteFile(file))}
          onNewFileClick={() => setIsNewFileModalOpen(true)}
          onUploadClick={() =>
            addToast("Drag and drop files onto the window to upload!", "info")
          }
          isDetailsOpen={isDetailsOpen}
          setIsDetailsOpen={setIsDetailsOpen}
          activeTab={activeTab}
        />

        {isDetailsOpen && selectedFile && (
          <DetailsPanel
            selectedFile={selectedFile}
            onClose={() => setIsDetailsOpen(false)}
          />
        )}
      </div>

      {showAuthModal && (
        <AuthModal
          file={authFile}
          onClose={() => {
            setShowAuthModal(false);
            setAuthFile(null);
            setPendingAction(null);
          }}
        />
      )}

      {previewFile && (
        <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
      )}

      <NewFileModal
        isOpen={isNewFileModalOpen}
        onClose={() => setIsNewFileModalOpen(false)}
        onCreate={handleCreateFile}
      />

      <UploadOverlay onUploadComplete={handleUploadComplete} />

      {/* Toast notifications */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg shadow-xl text-white text-xs font-medium pointer-events-auto border ${
              toast.type === "success"
                ? "bg-green-600 border-green-500"
                : "bg-blue-600 border-blue-500"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}
