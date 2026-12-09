import manifest from "./images.json" with { type: "json" };

export type ImageRecord = (typeof manifest)[number];

/**
 * The one place that decides which URL the site shows. An ImgBB URL pasted into
 * images.json wins; otherwise `src` (the local file after download, else the source file).
 */
export const images = manifest.map((record) => ({ ...record, url: record.imgbbUrl || record.src }));

export const getImage = (id?: string) => images.find((image) => image.id === id);

/**
 * A photo the user has added in the manifest for one piece of content, found by its key
 * (for example "species:hilsa"). Only records with a hosted URL or a downloaded file count,
 * so a row that is still being prepared never shows a half-finished photo.
 */
export const imageIdFor = (contentKey: string): string | undefined =>
  images.find((i) => i.relatedContentIds.includes(contentKey) && (i.imgbbUrl || i.downloadStatus === "downloaded"))?.id;
