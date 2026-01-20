
import React from 'react';

interface ImageUploaderProps {
  onUpload: (base64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      onUpload(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full flex justify-center py-12">
      <label className="group relative w-full max-w-lg aspect-square flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-3xl hover:border-white transition-all cursor-pointer bg-zinc-900/50 hover:bg-zinc-900 overflow-hidden shadow-inner">
        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
        />
        
        <div className="z-10 flex flex-col items-center space-y-4 text-zinc-500 group-hover:text-white transition-colors">
          <div className="w-16 h-16 rounded-full bg-zinc-800 group-hover:bg-white group-hover:text-black flex items-center justify-center transition-all duration-500">
            <i className="fa-solid fa-camera text-2xl"></i>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold">Upload Portrait</p>
            <p className="text-sm opacity-60">Click to select or drag and drop</p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-10 transition-opacity bg-[url('https://picsum.photos/800/800?grayscale')] bg-cover bg-center"></div>
      </label>
    </div>
  );
};

export default ImageUploader;
