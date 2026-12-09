/**
 * Photos of the Faculty of Electrical & Computer Engineering, University of Tabriz.
 * Drop files in `public/images/faculty/`, then add an entry here and the matching
 * `Gallery.photos.<key>.{caption,alt}` keys in BOTH message files. The section is
 * hidden while this list is empty. Only use photos the association owns or has
 * permission to publish (the faculty site is © University of Tabriz).
 */
export type GalleryPhoto = {
  key: string;
  src: string;
  wide?: boolean;
  credit?: { author: string; license: string; href: string };
};

export const galleryPhotos: GalleryPhoto[] = [];
