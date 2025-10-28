import { useState } from "react";

const FileDropzone = ({ onFileSelected }) => {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onFileSelected(file);
    }

    if(!file) {
      setPreview(null);
      onFileSelected(null);
    }

    if(!onFileSelected) {
      setPreview(null);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-gray-300">Image</label>
      <div className="border border-[#1c2342] rounded-md p-4 bg-[#11162a]">
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="block w-full text-gray-300 cursor-pointer"
        />
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-3 h-32 w-full object-fill rounded-md border border-[#1c2342]"
          />
        )}
      </div>
    </div>
  );
};

export default FileDropzone;
