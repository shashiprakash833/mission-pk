import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { products } from "../../data/products";
import Card from "../Common/Card/Card";
import "./FeaturedDrops.css";
export default function FeaturedDrops() {
  const listRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const featuredItems = products.filter((item) => item.isFeatured || item.isNewDrop);
  const checkScrollable = () => {
    if (listRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };
  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.addEventListener("scroll", checkScrollable);
      window.addEventListener("resize", checkScrollable);
      checkScrollable();
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScrollable);
      window.removeEventListener("resize", checkScrollable);
    };
  }, []);
  const scroll = (direction) => {
    if (listRef.current) {
      const { clientWidth } = listRef.current;
      const amount = direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
      listRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };
  return <section className="drops-section section-padding">
      <div className="content-wrapper">
        {
    /* Drops section header */
  }
        <div className="drops-header-layout">
          <div className="drops-header-left">
            <span className="drops-header-meta text-mono text-accent-red">
              [ HIGH_FREQUENCY_LIMITED_DROPS ]
            </span>
            <h2 className="drops-header-title text-section-title">
              THE ACTIVE WAVE // NEW ARRIVALS
            </h2>
          </div>

          <div className="drops-header-right hide-on-mobile">
            <button
    onClick={() => scroll("left")}
    className={`drops-nav-btn ${!canScrollLeft ? "drops-nav-disabled" : ""}`}
    disabled={!canScrollLeft}
    aria-label="Scroll left"
  >
              <ChevronLeft size={20} />
            </button>
            <button
    onClick={() => scroll("right")}
    className={`drops-nav-btn ${!canScrollRight ? "drops-nav-disabled" : ""}`}
    disabled={!canScrollRight}
    aria-label="Scroll right"
  >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {
    /* Horizontal Slider Area */
  }
        <div className="drops-carousel-outer">
          <div className="drops-carousel-list" ref={listRef}>
            {featuredItems.map((prod) => <div key={prod.id} className="drops-carousel-card">
                <Card product={prod} />
              </div>)}
          </div>
        </div>

        {
    /* Mobile controls indicator */
  }
        <div className="drops-mobile-controls show-on-mobile-only">
          <span className="drops-mobile-label text-mono">SWIPE_TO_EXPLORE <SlidersHorizontal size={12} style={{ marginLeft: "4px" }} /></span>
        </div>
      </div>
    </section>;
}
