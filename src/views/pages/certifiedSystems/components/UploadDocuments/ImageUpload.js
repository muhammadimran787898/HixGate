import React from 'react'
import { Camera, X, Plus } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

const ImageUpload = ({ register, setValue }) => {
  const { watch } = useFormContext()
  const imageFile = watch('system_logo')
  const imagePreview = watch('system_logo_preview')

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const previewURL = URL.createObjectURL(file)
      setValue('system_logo', file)
      setValue('system_logo_preview', previewURL)
    }
  }

  const handleImageRemove = () => {
    setValue('system_logo', '')
    setValue('system_logo_preview', '')
  }
  return (
    <div className="w-full max-w-xl my-2">
      <label
        htmlFor="image-upload"
        className="group relative flex flex-col items-center gap-4 p-8 border-2 border-dashed border-gray-200 rounded-lg hover:border-blue-400 transition-colors duration-200 cursor-pointer bg-gray-50 hover:bg-gray-100"
      >
        <div className="relative">
          <div
            className={`w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg transition-transform duration-200 ${imagePreview ? '' : 'group-hover:scale-105'}`}
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Company Logo" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <Camera className="w-20 h-20 text-gray-400" />
              </div>
            )}
          </div>

          <button
            type="button"
            className={`absolute bottom-0 right-0 p-2 rounded-full bg-white shadow-md border border-gray-200 
              hover:bg-gray-50 transition-colors duration-200 ${imagePreview ? 'text-red-500 hover:text-red-600' : 'text-blue-500 hover:text-blue-600'}`}
            onClick={(e) => {
              e.stopPropagation()
              imagePreview ? handleImageRemove() : document.getElementById('image-upload').click()
            }}
          >
            {imagePreview ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        </div>

        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900">Upload Company Logo</h3>
          <p className="mt-1 text-sm text-gray-500">
            {imagePreview ? 'Click to change logo' : 'Click to upload a JPG or PNG file'}
          </p>
        </div>

        <input
          id="image-upload"
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          className="hidden"
          {...register('system_logo', { required: true, onChange: handleImageUpload })}
        />
      </label>
    </div>
  )
}

export default ImageUpload
