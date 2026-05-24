"use client";

import React, { useEffect, ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";

interface CarouselProps {
  children: ReactNode;
  setEmblaApi?: (api: any) => void;
}

export default function Carousel({ children, setEmblaApi }: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  useEffect(() => {
    if (emblaApi && setEmblaApi) {
      setEmblaApi(emblaApi);
    }
  }, [emblaApi, setEmblaApi]);

  return (
    <div className="w-full overflow-hidden" ref={emblaRef}>
      <div className="flex gap-4 md:gap-6 ml-0 select-none">
        {React.Children.map(children, (child) => (
          <div className="flex-[0_0_85%] sm:flex-[0_0_46%] lg:flex-[0_0_32%] min-w-0">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
