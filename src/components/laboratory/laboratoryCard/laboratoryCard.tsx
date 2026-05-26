import React, { useEffect, useRef } from 'react';
import {
  Container,
  CarouselContainer,
  CarouselTrack,
  CarouselSlide
} from './styles';

interface LaboratoryCardProps {
  images?: string[];
  slideWidth?: string;
  slideHeight?: string;
}

export const LaboratoryCard: React.FC<LaboratoryCardProps> = ({
  images = [],
  slideWidth = '100%',
  slideHeight = '300px',
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const carouselImages = [...images, ...images, ...images]; // triplica para simular rotação infinita

  useEffect(() => {
    if (!carouselRef.current) return;

    const track = carouselRef.current;

    let animationFrame: number;
    let start: number;

    const speed = 0.5; // px por frame (~30px/s)

    const step = (timestamp: number) => {
      if (!start) start = timestamp;

      track.scrollLeft += speed;
      
      if (track.scrollLeft >= track.scrollWidth / 2) {
        track.scrollLeft = 0;
      }

      animationFrame = requestAnimationFrame(step);
    };

    animationFrame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <Container>
      <CarouselContainer>
        <CarouselTrack ref={carouselRef}>
          {carouselImages.map((image, index) => (
            <CarouselSlide
              key={`${image}-${index}`}
              $slideWidth={slideWidth}
              $slideHeight={slideHeight}
            >
              <img src={image} alt={`Carousel item ${index}`} />
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselContainer>
    </Container>
  );
};
