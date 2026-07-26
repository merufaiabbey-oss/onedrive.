import { useState, useEffect, useRef } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw, Download, Printer, Save, FileSpreadsheet, Eye } from "lucide-react";

export default function FilePreviewModal({ file, onClose }) {
  if (!file) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-scale-up">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{file.type === "video" ? "🎬" : file.type === "spreadsheet" ? "📊" : file.type === "document" ? "📄" : "🖼️"}</span>
            <div>
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                {file.name}
              </h3>
              <p className="text-xs text-gray-400">
                Size: {file.size} | Last modified: {file.modifiedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
              title="Print file"
            >
              <Printer className="w-5 h-5" />
            </button>
            <a
              href={file.thumbnailUrl}
              download={file.name}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
              title="Download file"
            >
              <Download className="w-5 h-5" />
            </a>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-all"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 bg-gray-100 overflow-hidden relative">
          {file.type === "video" && <VideoPreview />}
          {file.type === "image" && <ImageBlueprintPreview imageUrl={file.thumbnailUrl} />}
          {file.type === "document" && <PdfPreview />}
          {file.type === "spreadsheet" && <ExcelPreview />}
        </div>
      </div>
    </div>
  );
}

// 1. VIDEO PREVIEW: Rotates a 3D grid in Canvas to simulate wireframe model
function VideoPreview() {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const animationFrameId = useRef(null);
  const angle = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight - 60;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(79, 70, 229, 0.4)";
      ctx.lineWidth = 1;

      const scale = 140;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw mesh nodes of a rotating torus or grid
      const points = [];
      const steps = 18;
      const radAngle = angle.current;

      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * Math.PI * 2;
        for (let j = 0; j <= steps; j++) {
          const v = (j / steps) * Math.PI * 2;

          // Simple 3D equations for torus/mesh
          const x = (2.5 + Math.cos(v)) * Math.cos(u);
          const y = (2.5 + Math.cos(v)) * Math.sin(u);
          const z = Math.sin(v);

          // Rotate around X and Y axes
          const x1 = x * Math.cos(radAngle) - z * Math.sin(radAngle);
          const z1 = x * Math.sin(radAngle) + z * Math.cos(radAngle);

          const y2 = y * Math.cos(radAngle * 0.5) - z1 * Math.sin(radAngle * 0.5);
          const z2 = y * Math.sin(radAngle * 0.5) + z1 * Math.cos(radAngle * 0.5);

          // Perspective projection
          const distance = 6;
          const projX = (x1 * scale) / (z2 + distance) + centerX;
          const projY = (y2 * scale) / (z2 + distance) + centerY;

          points.push({ x: projX, y: projY, z: z2 });
        }
      }

      // Draw connections
      for (let i = 0; i < steps; i++) {
        for (let j = 0; j < steps; j++) {
          const idx = i * (steps + 1) + j;
          const idxRight = idx + 1;
          const idxDown = idx + (steps + 1);

          ctx.beginPath();
          ctx.moveTo(points[idx].x, points[idx].y);
          ctx.lineTo(points[idxRight].x, points[idxRight].y);
          ctx.lineTo(points[idxDown].x, points[idxDown].y);
          ctx.closePath();
          ctx.stroke();
        }
      }

      if (isPlaying) {
        angle.current += 0.01;
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 0.05;
        });
      }

      animationFrameId.current = requestAnimationFrame(drawGrid);
    };

    drawGrid();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId.current);
    };
  }, [isPlaying]);

  return (
    <div className="w-full h-full flex flex-col bg-gray-950">
      <div className="flex-1 relative flex items-center justify-center">
        <canvas ref={canvasRef} className="block cursor-pointer" />
        <div className="absolute top-4 left-4 bg-black/60 px-3 py-1.5 rounded text-white text-xs font-mono">
          DISPERSION_SIMULATION.LOG // FPS: 60
        </div>
      </div>

      {/* Playback Controls */}
      <div className="bg-gray-900 border-t border-gray-800 p-4 flex items-center gap-4 text-white">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-sm shrink-0"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <span className="text-xs text-gray-400 font-mono shrink-0">
          {Math.floor(progress * 0.3).toString().padStart(2, "0")}:
          {Math.floor((progress * 18) % 60).toString().padStart(2, "0")} / 00:30
        </span>

        {/* Scrub Bar */}
        <div className="flex-1 h-1.5 bg-gray-700 rounded-full relative overflow-hidden cursor-pointer">
          <div className="absolute inset-y-0 left-0 bg-blue-500" style={{ width: `${progress}%` }} />
        </div>

        <button className="text-xs text-gray-400 hover:text-white px-2 py-1 border border-gray-700 rounded">
          1080p
        </button>
      </div>
    </div>
  );
}

// 2. IMAGE BLUEPRINT PREVIEW: Supports panning, zoom in, zoom out, reset
function ImageBlueprintPreview({ imageUrl }) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  const zoom = (factor) => {
    setScale((prev) => Math.min(Math.max(prev * factor, 0.5), 5));
  };

  const reset = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">
      {/* Zoom Toolbar */}
      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur border border-gray-200 px-3 py-1.5 rounded-lg flex items-center gap-3 shadow-md">
        <button onClick={() => zoom(1.2)} className="p-1.5 text-gray-600 hover:bg-gray-100 rounded" title="Zoom In">
          <ZoomIn className="w-4 h-4" />
        </button>
        <button onClick={() => zoom(0.8)} className="p-1.5 text-gray-600 hover:bg-gray-100 rounded" title="Zoom Out">
          <ZoomOut className="w-4 h-4" />
        </button>
        <button onClick={reset} className="p-1.5 text-gray-600 hover:bg-gray-100 rounded" title="Reset Zoom">
          <RotateCcw className="w-4 h-4" />
        </button>
        <span className="text-xs text-gray-500 font-mono select-none pl-2 border-l border-gray-200">
          {Math.round(scale * 100)}%
        </span>
      </div>

      {/* Blueprint Canvas Container */}
      <div
        className="flex-1 cursor-grab active:cursor-grabbing overflow-hidden flex items-center justify-center bg-gray-900"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img
          src={imageUrl}
          alt="Blueprint drawings detail"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transition: isDragging ? "none" : "transform 0.15s ease-out",
          }}
          className="max-w-[90%] max-h-[90%] object-contain select-none pointer-events-none shadow-2xl"
        />
      </div>
    </div>
  );
}

// 3. PDF INVOICE PREVIEW: Beautiful standard report layout
function PdfPreview() {
  return (
    <div className="w-full h-full flex overflow-hidden">
      {/* Sidebar with page thumbnails */}
      <div className="w-48 bg-gray-800 border-r border-gray-700 p-4 space-y-4 overflow-y-auto hidden md:block select-none">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Page Thumbnails
        </h4>
        <div className="border-2 border-blue-500 bg-white p-2 rounded cursor-pointer shadow-md">
          <div className="w-full aspect-[1/1.4] bg-gray-100 flex flex-col justify-between p-1.5 text-[6px] text-gray-600 overflow-hidden leading-[1.2]">
            <div className="font-bold border-b border-gray-300 pb-1">INVOICE</div>
            <div className="h-10 bg-gray-200/50 my-1 rounded" />
            <div className="text-right text-[4px] font-mono border-t pt-1 border-gray-200">PAGE 1 OF 1</div>
          </div>
        </div>
      </div>

      {/* Main printable sheet */}
      <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-gray-500 shadow-inner">
        <div className="bg-white w-[210mm] min-h-[297mm] p-12 shadow-2xl text-gray-800 flex flex-col justify-between">
          <div>
            {/* Logo and Header */}
            <div className="flex justify-between items-start border-b-2 border-gray-100 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-blue-600 uppercase tracking-tight">Quantity Document</h1>
                <p className="text-sm text-gray-400 mt-1">Doc Ref: QD-2026-081A</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">Perper Corp Ltd.</div>
                <p className="text-xs text-gray-500 mt-1">
                  100 Innovation Parkway, Suite 500<br />
                  Tech District, London EC1A 1BB
                </p>
              </div>
            </div>

            {/* Billing Details */}
            <div className="grid grid-cols-2 gap-8 my-8 text-xs">
              <div>
                <h3 className="font-bold text-gray-400 uppercase mb-2">Prepared For:</h3>
                <div className="text-sm font-semibold text-gray-800">Ahmed Al-Saeed</div>
                <p className="text-gray-500 mt-1">
                  Engineering Lead, Perper Infrastructure<br />
                  ahmed@perper.org
                </p>
              </div>
              <div className="text-right">
                <h3 className="font-bold text-gray-400 uppercase mb-2">Details:</h3>
                <div className="space-y-1">
                  <p><span className="text-gray-400 font-medium">Issue Date:</span> July 24, 2026</p>
                  <p><span className="text-gray-400 font-medium">Due Date:</span> August 24, 2026</p>
                  <p><span className="text-gray-400 font-medium">Status:</span> Pending Review</p>
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-200">
                  <th className="py-3 px-4">Item Description</th>
                  <th className="py-3 px-4 text-center">Unit</th>
                  <th className="py-3 px-4 text-right">Quantity</th>
                  <th className="py-3 px-4 text-right">Unit Price</th>
                  <th className="py-3 px-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-gray-900">FW47 Fluid Dispersion Simulation Analysis</td>
                  <td className="py-3.5 px-4 text-center">Hours</td>
                  <td className="py-3.5 px-4 text-right">45</td>
                  <td className="py-3.5 px-4 text-right">$120.00</td>
                  <td className="py-3.5 px-4 text-right">$5,400.00</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-gray-900">CAD Drawings and Structural Schematics Drafting</td>
                  <td className="py-3.5 px-4 text-center">Batch</td>
                  <td className="py-3.5 px-4 text-right">1</td>
                  <td className="py-3.5 px-4 text-right">$1,500.00</td>
                  <td className="py-3.5 px-4 text-right">$1,500.00</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-gray-900">Excel Data Integration & Dynamic Modeling setup</td>
                  <td className="py-3.5 px-4 text-center">Flat</td>
                  <td className="py-3.5 px-4 text-right">1</td>
                  <td className="py-3.5 px-4 text-right">$950.00</td>
                  <td className="py-3.5 px-4 text-right">$950.00</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-gray-900">Technical Documentation & Review Services</td>
                  <td className="py-3.5 px-4 text-center">Hours</td>
                  <td className="py-3.5 px-4 text-right">12</td>
                  <td className="py-3.5 px-4 text-right font-mono">$95.00</td>
                  <td className="py-3.5 px-4 text-right font-mono">$1,140.00</td>
                </tr>
              </tbody>
            </table>

            {/* Calculations Summary */}
            <div className="flex justify-end mt-8">
              <div className="w-64 text-xs space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="font-semibold text-gray-800">$8,990.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">VAT / Tax (20%)</span>
                  <span className="font-semibold text-gray-800">$1,798.00</span>
                </div>
                <div className="border-t border-gray-200 pt-2.5 flex justify-between text-sm font-bold text-gray-900">
                  <span>Total Amount Due</span>
                  <span className="text-blue-600">$10,788.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Terms */}
          <div className="border-t border-gray-100 pt-6 text-[10px] text-gray-400 leading-relaxed text-center">
            <p className="font-semibold text-gray-600 mb-1">Terms & Conditions</p>
            <p>
              Please submit payment within 30 days of issue date. Late payments are subject to a 1.5% fee per month.
              For payment assistance, reach out at billings@perper.org.
            </p>
            <p className="mt-3 text-gray-300 font-mono">Page 1 of 1</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. EXCEL PREVIEW: Editable cells, search filters, and row totals
function ExcelPreview() {
  const [data, setData] = useState([
    { id: 1, item: "FW47 Sensor Core", qty: 25, price: 14.75, status: "Delivered" },
    { id: 2, item: "Substructure Mesh V2", qty: 15, price: 2309.10, status: "In Progress" },
    { id: 3, item: "Dispersion Plate", qty: 8, price: 98.40, status: "Pending" },
    { id: 4, item: "Connecting Bracket A", qty: 120, price: 0.65, status: "Delivered" },
    { id: 5, item: "Connecting Bracket B", qty: 85, price: 0.65, status: "Delivered" },
    { id: 6, item: "CAD Draft Setup fee", qty: 2, price: 451.20, status: "Completed" },
    { id: 7, item: "Data Modeling Pack", qty: 5, price: 651.30, status: "In Progress" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const updateCell = (rowIndex, field, value) => {
    setData((prevData) =>
      prevData.map((row, idx) => {
        if (idx === rowIndex) {
          const val = field === "qty" || field === "price" ? parseFloat(value) || 0 : value;
          return { ...row, [field]: val };
        }
        return row;
      })
    );
  };

  const filteredData = data.filter((row) =>
    row.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const grandTotal = data.reduce((sum, row) => sum + row.qty * row.price, 0);

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      {/* Excel Sheet Ribbon */}
      <div className="bg-emerald-800 text-white px-4 py-2 flex items-center justify-between shadow">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
          <span className="text-sm font-semibold">Specifications.xlsx</span>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-2.5 py-1 text-xs rounded bg-emerald-900 border border-emerald-700 text-white placeholder-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-300"
          />
          <span className="text-xs bg-emerald-700 px-2.5 py-1 rounded font-mono">
            Sheet1
          </span>
        </div>
      </div>

      {/* Spreadsheet Grid Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse text-xs select-text">
          <thead>
            <tr className="bg-gray-100 text-gray-500 font-semibold border-b border-gray-200">
              <th className="py-2 px-3 border border-gray-200 text-center w-12 bg-gray-50">Row</th>
              <th className="py-2 px-4 border border-gray-200 text-left">Item Name</th>
              <th className="py-2 px-4 border border-gray-200 text-right w-24">Qty</th>
              <th className="py-2 px-4 border border-gray-200 text-right w-36">Unit Price</th>
              <th className="py-2 px-4 border border-gray-200 text-right w-36">Total</th>
              <th className="py-2 px-4 border border-gray-200 text-center w-36">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredData.map((row, idx) => (
              <tr key={row.id} className="hover:bg-emerald-50/30 transition-colors">
                <td className="py-2 px-3 border border-gray-200 text-center bg-gray-50 font-mono text-gray-400 font-medium">
                  {idx + 1}
                </td>
                <td className="py-2 px-4 border border-gray-200">
                  <input
                    type="text"
                    value={row.item}
                    onChange={(e) => updateCell(idx, "item", e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-500 hover:border-gray-200 px-1 py-0.5 outline-none rounded"
                  />
                </td>
                <td className="py-2 px-4 border border-gray-200 text-right">
                  <input
                    type="number"
                    value={row.qty}
                    onChange={(e) => updateCell(idx, "qty", e.target.value)}
                    className="w-full text-right bg-transparent border-0 border-b border-transparent focus:border-emerald-500 hover:border-gray-200 px-1 py-0.5 outline-none rounded font-mono"
                  />
                </td>
                <td className="py-2 px-4 border border-gray-200 text-right">
                  <input
                    type="number"
                    step="0.01"
                    value={row.price}
                    onChange={(e) => updateCell(idx, "price", e.target.value)}
                    className="w-full text-right bg-transparent border-0 border-b border-transparent focus:border-emerald-500 hover:border-gray-200 px-1 py-0.5 outline-none rounded font-mono"
                  />
                </td>
                <td className="py-2 px-4 border border-gray-200 text-right font-mono font-medium text-gray-600">
                  ${(row.qty * row.price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-2 px-4 border border-gray-200 text-center">
                  <select
                    value={row.status}
                    onChange={(e) => updateCell(idx, "status", e.target.value)}
                    className="bg-transparent border border-transparent hover:border-gray-200 focus:border-emerald-500 rounded px-1.5 py-0.5 text-xs outline-none cursor-pointer"
                  >
                    <option>Delivered</option>
                    <option>In Progress</option>
                    <option>Pending</option>
                    <option>Completed</option>
                  </select>
                </td>
              </tr>
            ))}

            {/* Total Row */}
            <tr className="bg-emerald-50/50 font-bold border-t-2 border-emerald-600">
              <td className="py-3 px-3 border border-gray-200 text-center bg-gray-100 font-mono text-gray-400">∑</td>
              <td className="py-3 px-4 border border-gray-200 text-emerald-800">Grand Total</td>
              <td className="py-3 px-4 border border-gray-200 text-right font-mono text-emerald-800">
                {data.reduce((sum, row) => sum + row.qty, 0)}
              </td>
              <td className="py-3 px-4 border border-gray-200 text-right font-mono text-gray-400">-</td>
              <td className="py-3 px-4 border border-gray-200 text-right font-mono text-emerald-700 text-sm">
                ${grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="py-3 px-4 border border-gray-200 text-center text-gray-400">-</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 border-t border-gray-200 py-1.5 px-4 text-[10px] text-gray-400 flex items-center gap-1">
        <Eye className="w-3.5 h-3.5 text-gray-300" />
        <span>Tips: Click on cell fields to edit quantities, unit prices or names. Changes update the totals dynamically!</span>
      </div>
    </div>
  );
}
