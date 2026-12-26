import { Heart } from "lucide-react"

const colors = [
  "#8766fc", 
  "#f70b3a", 
  "#ff0000", 
  "#f700ff", 
  "#00b7ff", 
  "#ffffff", 
  "#e6a1a1", 
];

const hearts = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i * 1.7) % 12}s`,
  duration: `${9 + (i % 6) * 2}s`,
  size: `${15 + (i % 4) * 7}px`,
  color: colors[Math.floor(Math.random() * colors.length)]
}));

export default function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="floating-heart"
          fill="currentColor"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            width: heart.size,
            height: heart.size,
            color: heart.color
          }}
        />
      ))}
    </div>
  );
}
