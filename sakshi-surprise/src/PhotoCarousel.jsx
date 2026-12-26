
import "./PhotoCarousel.css";

export default function PhotoCarousel({ images = [] }) {
  const scrollingImages = [...images, ...images];

  return (
    <div className="photo-carousel">
      <div className="photo-track">
        {scrollingImages.map((image, index) => (
          <div
            className="photo-frame"
            key={`${image.src}-${index}`}
            style={{ "--tilt": image.tilt }}
          >
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}
