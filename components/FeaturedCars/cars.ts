export interface Car {
  id: number;

  slug: string;

  name: string;

  brand: string;

  image: string;

  gallery: string[];

  horsepower: number;

  speed: number;

  acceleration: string;

  price: string;

  engine: string;

  transmission: string;

  drivetrain: string;

  torque: string;

  weight: string;

  description: string;

  color: string;
}

export const cars: Car[] = [

  {
    id: 1,

    slug: "sf90-stradale",

    name: "SF90 Stradale",

    brand: "Ferrari",

    image: "/images/sf90.jpg",

    gallery: [
      "/images/sf90.jpg",
      "/images/sf90.jpg",
      "/images/sf90.jpg",
    ],

    horsepower: 1001,

    speed: 350,

    acceleration: "2.5 s",

    price: "$608,000",

    engine: "4.0L Twin-Turbo V8 + Hybrid",

    transmission: "8-Speed Dual Clutch",

    drivetrain: "AWD",

    torque: "800 Nm",

    weight: "1570 kg",

    description:
      "The Ferrari SF90 Stradale combines Formula One hybrid technology with breathtaking performance, delivering an extraordinary driving experience.",

    color: "from-cyan-500 to-blue-600",
  },

  {
    id: 2,

    slug: "mclaren-p1",

    name: "McLaren P1",

    brand: "McLaren",

    image: "/images/car2.jpg",

    gallery: [
      "/images/car2.jpg",
      "/images/car2.jpg",
      "/images/car2.jpg",
    ],

    horsepower: 986,

    speed: 350,

    acceleration: "2.8 s",

    price: "$1,150,000",

    engine: "3.8L Twin-Turbo V8 Hybrid",

    transmission: "7-Speed Dual Clutch",

    drivetrain: "RWD",

    torque: "900 Nm",

    weight: "1490 kg",

    description:
      "The McLaren P1 is one of the legendary hybrid hypercars that combines lightweight engineering with explosive acceleration.",

    color: "from-orange-500 to-red-500",
  },
    {
    id: 3,

    slug: "chiron",

    name: "Chiron",

    brand: "Bugatti",

    image: "/images/car1.jpg",

    gallery: [
      "/images/car1.jpg",
      "/images/car1.jpg",
      "/images/car1.jpg",
    ],

    horsepower: 1500,

    speed: 420,

    acceleration: "2.4 s",

    price: "$3,300,000",

    engine: "8.0L Quad-Turbo W16",

    transmission: "7-Speed Dual Clutch",

    drivetrain: "AWD",

    torque: "1600 Nm",

    weight: "1995 kg",

    description:
      "The Bugatti Chiron is one of the fastest production cars ever built, combining incredible luxury with record-breaking performance.",

    color: "from-indigo-500 to-cyan-500",
  },

  {
    id: 4,

    slug: "jesko",

    name: "Jesko",

    brand: "Koenigsegg",

    image: "/images/car3.jpg",

    gallery: [
      "/images/car3.jpg",
      "/images/car3.jpg",
      "/images/car3.jpg",
    ],

    horsepower: 1600,

    speed: 483,

    acceleration: "2.5 s",

    price: "$3,000,000",

    engine: "5.0L Twin-Turbo V8",

    transmission: "9-Speed Light Speed Transmission",

    drivetrain: "RWD",

    torque: "1500 Nm",

    weight: "1420 kg",

    description:
      "The Koenigsegg Jesko represents the ultimate expression of speed, aerodynamics and engineering, designed to dominate both road and track.",

    color: "from-purple-500 to-pink-500",
  },

];