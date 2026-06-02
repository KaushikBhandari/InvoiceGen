import imageCompression from "browser-image-compression";

/**
 * Compresses an image file and converts it to a base64 string.
 * This is crucial because we are storing images directly in Firestore (1MB limit)
 * instead of Firebase Storage.
 */
export const compressImageToBase64 = async (file) => {
  const options = {
    maxSizeMB: 0.1, // 100 KB max size to be safe for Firestore
    maxWidthOrHeight: 800,
    useWebWorker: true,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(compressedFile);
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Failed to convert image to base64"));
        }
      };
      reader.onerror = (error) => reject(error);
    });
  } catch (error) {
    console.error("Error compressing image:", error);
    throw error;
  }
};
