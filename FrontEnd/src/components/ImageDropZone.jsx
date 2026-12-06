import  { useEffect, useRef, useState } from "react";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export default function ImageDropzone({ onImageSelect }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState("");

  const validateAndSetFile = (file) => {
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please upload a JPG, PNG, or WEBP image.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError("File size must be 10MB or less.");
      return;
    }

    setError("");
    setFileName(file.name || "pasted-image");

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    onImageSelect?.(file);
  };

  // Support pasting an image from the clipboard anywhere while mounted
  useEffect(() => {
    const handlePaste = (event) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            validateAndSetFile(file);
            break;
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer?.files?.[0];
    validateAndSetFile(droppedFile);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    validateAndSetFile(selectedFile);
    e.target.value = "";
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setFileName("");
    setError("");
    onImageSelect?.(null);
  };

  return (
    <div className="w-full bg-[#f8f5f0] rounded-3xl p-4 sm:p-6 shadow-[0_20px_50px_-15px_rgba(17,24,28,0.08)]">
      <div
        role="button"
        tabIndex={0}
        aria-label="Drop your product image here or choose an image"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`w-full min-h-[290px] sm:min-h-[330px] rounded-2xl border-[1.5px] border-dashed px-6 py-9 flex flex-col items-center justify-center text-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e0634b] ${
          isDragging
            ? "border-[#e0634b] bg-[#fdebe1]/70 scale-[0.99]"
            : "border-[#dfd6ce] hover:border-[#d59d88] bg-transparent"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {previewUrl ? (
          <div className="flex flex-col items-center gap-4 max-w-xs">
            <img
              src={previewUrl}
              alt={fileName || "Selected product preview"}
              className="max-h-40 w-auto rounded-xl object-contain shadow-xs border border-black/10 bg-white"
            />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#11181c] truncate max-w-[240px]">
                {fileName}
              </p>
              <p className="text-xs text-[#6b7278]">Ready to compare prices</p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="px-4 py-2 rounded-xl bg-[#df654c] hover:bg-[#cf563e] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Change image
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-gray-100 text-[#374145] border border-black/10 text-xs sm:text-sm font-medium transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Upload Icon Tile */}
            <div className="w-12 h-12 rounded-xl bg-[#f3dfd3] text-[#d9735a] flex items-center justify-center mb-5">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 15V3" />
                <path d="m7 8 5-5 5 5" />
                <path d="M20 16.5a4.5 4.5 0 0 0-3.2-4.3A6 6 0 0 0 5.2 10.6 4 4 0 0 0 6 18.5h1" />
                <path d="M12 21v-6" />
              </svg>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-[#11181c] tracking-tight">
              Drop your product image here
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-[#6b7278]">
              JPG, PNG or WEBP · Max 10MB
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="mt-6 px-6 py-3 rounded-xl bg-[#df654c] hover:bg-[#cf563e] active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#df654c]"
            >
              Choose an image
            </button>

            <p className="mt-3.5 text-xs text-[#7c848a]">
              or paste an image from your clipboard
            </p>
          </>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 text-xs sm:text-sm font-medium text-[#c92a2a]"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}