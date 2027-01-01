// Photos, video and music live on Lovable's media CDN under the relative path
// /__l5e/assets-v1/*. Lovable hosting serves that path itself; every other host
// (a local computer, Vercel, Netlify...) must fetch it from the published Lovable site.
export const MEDIA_ORIGIN = "https://prathamwedskhushi.lovable.app";
export const MEDIA_PATH = "/__l5e/assets-v1";
