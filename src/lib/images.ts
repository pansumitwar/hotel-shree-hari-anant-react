/** Room & gallery image URLs — update links here when you have new photos */
export const IMAGES = {
  hero: "https://i.postimg.cc/nzkCPWTH/image01.jpg",
  slideshow: [
    { src: "https://i.postimg.cc/VLZk4b1T/Image03.jpg", alt: "Himalayan panorama" },
    { src: "https://i.postimg.cc/bvwJ2r3P/Image03.jpg", alt: "Pilgrim retreat" },
    { src: "https://i.postimg.cc/cCpWMF00/Image12.jpg", alt: "Mountain town" },
    { src: "https://i.postimg.cc/NfQw0VdD/Image06.jpg", alt: "Sacred Badrinath" },
    { src: "https://i.postimg.cc/DzJ9DKzc/Image07.jpg", alt: "Valley views" },
    { src: "https://i.postimg.cc/j2XmNx8s/Image08.jpg", alt: "Alpine scenery" },
    { src: "https://i.postimg.cc/pyMbQcvF/Image02.jpg", alt: "Temple trail" },
  ],
  gallery: [
    { url: "https://i.postimg.cc/P5zhyHNV/Image01.jpg", alt: "Mountain vista" },
    { url: "https://i.postimg.cc/pyMbQcvF/Image02.jpg", alt: "Hotel exterior" },
    { url: "https://i.postimg.cc/bvwJ2r3P/Image03.jpg", alt: "River valley" },
    { url: "https://i.postimg.cc/cCpWMF00/Image12.jpg", alt: "Townscape" },
    { url: "https://i.postimg.cc/NfQw0VdD/Image06.jpg", alt: "Cloudy valley" },
    { url: "https://i.postimg.cc/htp4ggg8/Image04.jpg", alt: "Snow peaks" },
    { url: "https://i.postimg.cc/DzJ9DKzc/Image07.jpg", alt: "Ridge line" },
    { url: "https://i.postimg.cc/j2XmNx8s/Image08.jpg", alt: "Hill village" },
    { url: "https://i.postimg.cc/QMTzmk6W/Image09.jpg", alt: "Summit view" },
  ],
  aboutHero: "https://i.postimg.cc/Bv56jzrc/image02.jpg",
  bookingHero: "https://i.postimg.cc/v82mxfKQ/image03.jpg",
  contactHero: "https://i.postimg.cc/LsS4FTJY/image04.webp",
  galleryHero: "https://i.postimg.cc/wMnHfcKQ/image05.webp",
  nearbyHero: "https://i.postimg.cc/GhsbBNY8/image06.avif",
  /** Home amenities section: 1 wide + 2×2 grid (5 images, no empty cell) */
  amenitiesGrid: [
    "https://i.postimg.cc/s27fV6W6/Image02.jpg",
    "https://i.postimg.cc/VLZk4b1T/Image03.jpg",
    "https://i.postimg.cc/d1R09Htt/River.jpg",
    "https://i.postimg.cc/fW6dCFKQ/Image01.jpg",
    "https://i.postimg.cc/DZ0CrDcL/Image01.jpg",
  ],
  aboutGrid: [
    "https://i.postimg.cc/LsFKZ8RK/Image11.jpg",
    "https://i.postimg.cc/htp4ggg8/Image04.jpg",
    "https://i.postimg.cc/j2XmNx8s/Image08.jpg",
    "https://i.postimg.cc/bvwJ2r3P/Image03.jpg",
  ],
  footer: "https://i.postimg.cc/VLZk4b1T/Image03.jpg",
  videoPoster: "https://i.postimg.cc/DZ0CrDcL/Image01.jpg",
  /** Room tour — file in public/videos/ */
  galleryVideo: "/videos/Tour.mov",
} as const;