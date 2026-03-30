"use client";
import { useCallback, useState } from "react";
import { Upload, FileCheck, Loader2 } from "lucide-react";
import Card from "@/components/ui/Card";
import { useUploadResume } from "@/hooks/useProfile";

export default function ResumeUpload() {
  const uploadResume = useUploadResume();
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type === "application/pdf") {
        uploadResume.mutate(file);
      }
    },
    [uploadResume]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadResume.mutate(file);
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Resume Upload</h3>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
        }`}
      >
        {uploadResume.isPending ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="animate-spin text-blue-500" size={32} />
            <p className="text-sm text-gray-600">Parsing resume with AI...</p>
          </div>
        ) : uploadResume.isSuccess ? (
          <div className="flex flex-col items-center gap-2">
            <FileCheck className="text-green-500" size={32} />
            <p className="text-sm text-green-600">Resume parsed successfully!</p>
            <p className="text-xs text-gray-400">Your profile has been updated with extracted data.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload className="text-gray-400" size={32} />
            <p className="text-sm text-gray-600">
              Drag and drop your PDF resume here, or{" "}
              <label className="text-blue-600 cursor-pointer hover:underline">
                browse
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            </p>
            <p className="text-xs text-gray-400">PDF only, max 10MB</p>
          </div>
        )}
      </div>
      {uploadResume.isError && (
        <p className="text-sm text-red-500 mt-2">
          Upload failed. Please try again.
        </p>
      )}
    </Card>
  );
}
