// Utility function to get the correct image path with fallback for different extensions
export function getImagePath(baseName: string): string {
  // Remove any existing extension
  const nameWithoutExt = baseName.replace(/\.(jpg|jpeg|JPG|JPEG)$/i, '');
  
  // Return the JPG path (component will handle fallback)
  return `/assets/jobs/${nameWithoutExt}.JPG`;
}

// Function to get all available image paths for a given base name
export function getImagePaths(baseName: string): string[] {
  const nameWithoutExt = baseName.replace(/\.(jpg|jpeg|JPG|JPEG)$/i, '');
  return [
    `/assets/trabalhos/${nameWithoutExt}.JPG`,
    `/assets/trabalhos/${nameWithoutExt}.jpeg`,
  ];
}

// Function to check if an image exists (for future use)
export async function imageExists(path: string): Promise<boolean> {
  try {
    const response = await fetch(path, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}
