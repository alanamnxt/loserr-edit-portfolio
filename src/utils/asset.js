// Resolves a file inside /public so it works on any host or sub-folder.
// Example: asset('media/videos/project-01.mp4')
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`;
