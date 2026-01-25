export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

// If a user uploads a video, we extract a frame to send to the API
// This saves bandwidth and allows us to use Vision models on the frontend quickly
export const extractFrameFromVideo = (videoFile: File): Promise<{ base64: string, previewUrl: string }> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    video.preload = 'metadata';
    video.src = URL.createObjectURL(videoFile);
    video.muted = true;
    video.playsInline = true;

    video.onloadedmetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      // Seek to a random point (e.g., 1 second in or 10%) to avoid black starting frames
      video.currentTime = Math.min(1.0, video.duration * 0.1); 
    };

    video.onseeked = () => {
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64 = dataUrl.split(',')[1];
        resolve({ base64, previewUrl: dataUrl });
        // Clean up
        URL.revokeObjectURL(video.src);
      } else {
        reject(new Error("Canvas context is null"));
      }
    };

    video.onerror = () => {
      reject(new Error("Error loading video"));
    };
  });
};