"use client"

import { ArrowLeft } from 'lucide-react'
import { HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover } from "@/components/blocks/animated-slideshow"

interface CategoryViewProps {
  onBackClick?: () => void;
  isTransitioning?: boolean;
}

const SLIDES = [
  {
    id: "slide-1",
    title: "nature/landscape",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "slide-2",
    title: "astro",
    imageUrl:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "slide-3",
    title: "architecture/city",
    imageUrl:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "slide-4",
    title: "street/people",
    imageUrl:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]

export function CategoryView({ onBackClick, isTransitioning }: CategoryViewProps) {
    return (
        <div className="relative min-h-screen bg-black text-white">
          {/* Back Button */}
          <div className="absolute top-6 left-6 z-50">
            <button
              onClick={onBackClick}
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white cursor-pointer border border-white/20"
            >
              <ArrowLeft size={20} />
            </button>
          </div>

          <HoverSlider className="min-h-svh place-content-center p-6 md:px-12 bg-black text-white">
            <h3 className="mb-6 text-gray-400 text-xs font-medium uppercase tracking-wider">
              / photography categories
            </h3>
            <div className="flex flex-wrap items-center justify-evenly gap-6 md:gap-12">
              <div className="flex flex-col space-y-2 md:space-y-4">
                {SLIDES.map((slide, index) => (
                  <TextStaggerHover
                    key={slide.title}
                    index={index}
                    className="cursor-pointer text-4xl md:text-6xl font-light uppercase tracking-wider text-white hover:text-gray-300 transition-colors"
                    text={slide.title}
                  />
                ))}
              </div>
              <HoverSliderImageWrap>
                {SLIDES.map((slide, index) => (
                  <div key={slide.id} className="">
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="size-full max-h-96 object-cover rounded-lg"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </div>
    )
}

export default CategoryView;
