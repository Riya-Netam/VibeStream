"use client";

import { CldUploadWidget } from "next-cloudinary";

interface CloudinaryUploaderProps {
  resourceType: "image" | "video";
  onUpload: (url: string) => void;
  buttonText: string;
}

export default function CloudinaryUploader({
  resourceType,
  onUpload,
  buttonText,
}: CloudinaryUploaderProps) {
  return (
    <CldUploadWidget
      uploadPreset="vibestream_upload"
      options={{
        resourceType,
        multiple: false,
      }}
      onSuccess={(result: any) => {
        onUpload(result.info.secure_url);
      }}
    >
      {({ open }) => (
        <button
          type="button"
          onClick={() => open()}
          className="bg-cyan-500 hover:bg-cyan-600 px-4 py-3 rounded-xl font-bold w-full"
        >
          {buttonText}
        </button>
      )}
    </CldUploadWidget>
  );
}