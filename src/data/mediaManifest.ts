export type Photo = {
  src: string;
  alt: string;
};

export const mediaManifest = {
  photos: [
    { src: "/media/photos/photo_2026-11-30_21-22-17.jpg", alt: "Juliet Abena Kwakyewaa" },
    { src: "/media/photos/photo_2026-11-30_21-22-22.jpg", alt: "Juliet Abena Kwakyewaa" },
    { src: "/media/photos/photo_2026-11-30_21-22-25.jpg", alt: "Juliet Abena Kwakyewaa" },
    { src: "/media/photos/photo_2026-11-30_21-22-30.jpg", alt: "Juliet Abena Kwakyewaa" },
    { src: "/media/photos/photo_2026-11-30_21-22-33.jpg", alt: "Juliet Abena Kwakyewaa" },
  ],
  audio: "/media/audio/birthday-music.mp3",
};

export const PLACEHOLDER_NOTICE =
  "Real photos have not been added yet. Replace the placeholder files in public/media with Juliet's real media.";
