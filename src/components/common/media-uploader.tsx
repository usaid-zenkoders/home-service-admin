"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";

type UploadCardProps = {
  label: string;
  onUpload?: (file: File) => Promise<void>; // optional API hook
};

const UploadCard = ({ label, onUpload }: UploadCardProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [uploading, setUploading] = useState(false);

  const handlePick = () => {
    inputRef.current?.click();
  };

  const simulateUpload = async (file: File) => {
    setUploading(true);
    setProgress(0);

    // If you pass real API upload
    if (onUpload) {
      await onUpload(file);
      setProgress(100);
      setUploading(false);
      return;
    }

    // Fake progress (demo)
    let value = 0;
    const interval = setInterval(() => {
      value += 10;
      setProgress(value);
      if (value >= 100) {
        clearInterval(interval);
        setUploading(false);
      }
    }, 150);
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await simulateUpload(file);
  };

  return (
    <div
      onClick={handlePick}
      className="relative cursor-pointer border-2 mx-auto sm:mx-0 rounded-2xl border-dashed border-gray-200 bg-gray-100/70 hover:bg-gray-100 transition p-6 flex flex-col items-center justify-center gap-3 w-[190px] h-[120px] "
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={handleChange}
      />

      <Upload className="w-8 h-8 text-blue-600" />

      <p className="text-[#626D6F] text-center text-sm">{label}</p>

      {uploading && (
        <div className="absolute bottom-0 left-0 w-full px-3 pb-3">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadCard;
