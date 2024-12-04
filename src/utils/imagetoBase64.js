function convertImageToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onloadend = () => {
      if (reader.result) {
        resolve(reader.result)
      } else {
        reject(new Error('Failed to convert image to Base64'))
      }
    }

    reader.onerror = () => {
      reject(new Error('Error reading file'))
    }

    reader.readAsDataURL(file)
  })
}

export default convertImageToBase64
