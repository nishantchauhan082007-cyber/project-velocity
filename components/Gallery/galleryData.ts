export interface GalleryImage {
  id: number;
  title: string;
  image: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Ferrari SF90",
    image: "/images/gallery1.jpg",
  },
  {
    id: 2,
    title: "McLaren P1",
    image: "/images/gallery2.jpg",
  },
  {
    id: 3,
    title: "Bugatti Chiron",
    image: "/images/gallery3.jpg",
  },
  {
    id: 4,
    title: "Koenigsegg Jesko",
    image: "/images/gallery4.jpg",
  },
  {
    id: 5,
    title: "Lamborghini Revuelto",
    image: "/images/gallery5.jpg",
  },
  {
    id: 6,
    title: "Porsche 918 Spyder",
    image: "/images/gallery6.jpg",
  },
];