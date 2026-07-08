import Hero from "../../components/Hero";
import Collections from "../../components/Collections/Collections";
import FeaturedDrops from "../../components/FeaturedDrops/FeaturedDrops";
import Products from "../../components/Products/Products";
import BrandStory from "../../components/BrandStory/BrandStory";
import Community from "../../components/Community/Community";
import Newsletter from "../../components/Newsletter/Newsletter";
export default function Home() {
  return <div className="home-page-root">
      {
    /* Immersive Hero Section */
  }
      <Hero />

      {
    /* Limited Season Drops Carousel */
  }
      <FeaturedDrops />

      {
    /* Seasonal Bento Collections */
  }
      <Collections />

      {
    /* Philosophical Brand Story specs */
  }
      <BrandStory />

      {
    /* Core Catalog Segment */
  }
      <Products />

      {
    /* Lookbook fits & User reviews */
  }
      <Community />

      {
    /* Direct alert subscription */
  }
      <Newsletter />
    </div>;
}
