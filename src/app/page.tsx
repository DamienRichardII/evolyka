import { Hero } from "@/components/home/Hero";
import { Reassurance } from "@/components/home/Reassurance";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { NewArrivals } from "@/components/home/NewArrivals";
import { EditorialBanners } from "@/components/home/EditorialBanners";

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">EVOLYKA, sportswear pour femmes</h1>
      <Hero />
      <Reassurance />
      <CategoryStrip />
      <NewArrivals />
      <EditorialBanners />
    </>
  );
}
