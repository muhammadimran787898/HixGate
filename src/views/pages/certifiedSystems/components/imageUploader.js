import React, { useState } from 'react'

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [progress, setProgress] = useState(0)

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file && ['image/jpeg', 'image/png', 'image/gif', 'image/svg+xml'].includes(file.type)) {
      setSelectedImage(URL.createObjectURL(file))
      setProgress(100) // Simulate progress for demo purposes (replace with actual upload logic)
    } else {
      alert('Please select a valid image file (JPEG, PNG, GIF, SVG).')
    }
  }

  return (
    <div className="flex flex-col mt-8 w-full max-md:max-w-full">
      {/* Label */}
      <div className="w-full text-base font-medium text-gray-900">
        Upload System Architecture Document
      </div>

      {/* Upload Input Area */}
      <div className="flex flex-col mt-5 w-full">
        <label
          htmlFor="image-upload"
          className="flex flex-col justify-center items-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 cursor-pointer"
        >
          {selectedImage !== null ? (
            <img
              src={selectedImage}
              alt="Selected"
              className="object-contain w-10 h-10 rounded shadow-sm"
            />
          ) : (
            <img
              loading="lazy"
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/f7c4a2c235a484012f4e1c7be35e15db98016206d2003a9062205c365edcf7f3?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
              className="object-contain self-center w-10 shadow-sm aspect-square"
            />
          )}

          <div className="flex flex-col mt-3 items-center">
            <span className="font-semibold text-sky-600">Click to upload</span>
            <span className="text-slate-600 text-xs">or drag and drop</span>
            <div className="mt-1 text-xs text-slate-600">
              SVG, PNG, JPG, or GIF (max. 800x400px)
            </div>
          </div>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Progress Bar and Details */}
      {selectedImage && (
        <div className="flex flex-col mt-4 w-full">
          <div className="flex items-start p-4 w-full bg-white rounded-xl border border-gray-200">
            <div className="flex items-start gap-3 w-full">
              <img
                src={selectedImage}
                alt="Uploaded"
                className="w-10 h-10 object-contain rounded"
              />
              <div className="flex flex-col flex-1">
                <div className="text-sm font-medium text-slate-700">System Architecture.jpg</div>
                <div className="text-xs text-slate-600">200 KB</div>
                <div className="flex items-center mt-1 w-full">
                  <div className="flex flex-1 h-2 bg-gray-200 rounded">
                    <div
                      className="h-2 bg-sky-600 rounded transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <span className="ml-2 text-sm font-medium text-slate-700">{progress}%</span>
                </div>
              </div>
            </div>
            {/* Cancel Button */}
            <button
              onClick={() => {
                setSelectedImage(null)
                setProgress(0)
              }}
              className="absolute top-4 right-4 text-slate-500 hover:text-red-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageUpload
