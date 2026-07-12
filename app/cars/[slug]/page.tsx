import { notFound } from "next/navigation";

import { cars } from "@/components/FeaturedCars/cars";

import CarHero from "@/components/CarDetails/CarHero";
import CarSpecs from "@/components/CarDetails/CarSpecs";
import CarGallery from "@/components/CarDetails/CarGallery";
import CarOverview from "@/components/CarDetails/CarOverview";
import SimilarCars from "@/components/CarDetails/SimilarCars";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CarPage({ params }: Props) {
  const { slug } = await params;

  const car = cars.find((item) => item.slug === slug);

  if (!car) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <CarHero car={car} />

      <CarSpecs car={car} />

      <CarGallery car={car} />

      <CarOverview car={car} />

      <SimilarCars currentCar={car} />
    </main>
  );
}
