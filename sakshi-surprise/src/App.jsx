import { AnimatePresence, motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import "./index.css";
import FloatingHearts from "./FloatingHearts";
import { useState } from "react";
import PhotoCarousel from "./PhotoCarousel";

const pages = [
  {
    title: "Hey, Sakshi.❤️",
    message:
      "I have something to say.✨",
    button: "I hope you hear me out",
    image: "src/assets/teddy.png",
    imageAlt: "Teddy bear",
    animation:"shake"
  },
  {
    title: "I know I hurt you.",
    message:
      "I never wanted to be the reason you felt this way.🥺🤍",
    button: "There's something else",
    image: "src/assets/milkandmocha.gif",
    imageAlt: "Milk and Mocha crying"
  },
  {
    title: "You mean everything to me.",
    message:
      "I want to do better not just say sorry, and the best way I know how is to show you through my actions.",
    button: "I want to show you",
    image: "src/assets/peach.gif",
    imageAlt: "Peach"
  },
  {
    title: "I'm Truly Sorry.",
    message:
      "I want to make it up to you....💞💖",
    button: "So that's why I wanted to say this",
    image: "src/assets/fingers.gif",
    imageAlt: "Touching fingers"
  },
  {
    title: "Hey Piku or my fav Saku❤️",
    message:
      "I let my ego and anger take the best of me, when my heart wanted peace, you revealed the best in me and you don't deserve what I did. I want to be the best for you, and I want to make you happy by being the best version of myself. I want to be the reason you smile and laugh, and I want to be the reason you feel loved and cherished.",
    button: "Read again",
    image: "src/assets/cats.gif",
    imageAlt: "Cats hugging"
  },
  {
    title: "Can you forgive me???.",
    message: "I'd really like a fresh start, if that's something you want too. ❤️"
  },
  {
  title: "A little collection of us ❤️",
  message: "Some moments, some memories, and a person who means a lot to me. I hope we make many more.",
  images: [
    { src: "src/assets/photo1.jpeg", alt: "Memory 1", tilt: "-6deg" },
    { src: "src/assets/photo2.jpeg", alt: "Memory 2", tilt: "4deg" },
    { src: "src/assets/photo3.jpeg", alt: "Memory 3", tilt: "-3deg" },
    { src: "src/assets/photo4.jpeg", alt: "Memory 4", tilt: "7deg" },
    { src: "src/assets/photo5.jpeg", alt: "Memory 5", tilt: "-5deg" },
  ],
  button: "We good now",
},
  {
    title: "Thank you for reading this.",
    message: "You mean Everything to me💖😍.",
    image: "src/assets/hugging.gif"
  }
];

export default function App() {

  const [noAttempts, setNoAttempts] = useState(0);
  const [forgiven, setForgiven] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
  if (noAttempts >= 3) return;

  const positions = [
    { x: 100, y: -50 },
    { x: -100, y: 60 },
    { x: 80, y: 70 },
  ];

  setNoPosition(positions[noAttempts]);
  setNoAttempts((prev) => prev + 1);
};
  const [page, setPage] = useState(0);

  const nextPage = () => {
    setPage((current) =>
      current === pages.length - 1 ? 0 : current + 1
    );
  };

  const current = pages[page];

  return (
    <main className="app">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        <motion.section
          key={page}
          className="content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.65 }}
        >
          <div className="heart-icon">
            <Heart size={23} strokeWidth={1.4} />
          </div>

          {current.image && (
          <div className={`character ${current.animation}`}>
            <img src={current.image} alt="" />
          </div>
        )}

          <h1>{current.title}</h1>

          <p>{current.message}</p>

          {current.images && (
            <PhotoCarousel images={current.images} />
          )}

          {page === pages.length - 3 ? (
          <div className="answer-section">

          {!forgiven ? (
          <>
            <div className="answer-buttons">
              <button
                className="yes-button"
                onClick={nextPage}
              >
                Yes ❤️
              </button>

            <motion.button
              className="no-button"
              animate={{
                x: noPosition.x,
                y: noPosition.y,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}
              onClick={moveNoButton}
            >
            No 🙃
            </motion.button>
          </div>
        </>
      ) : (
        <></>
        )}
   </div>
  ) : (
        <button onClick={nextPage}>
          {current.button}
          <ArrowRight size={17} />
        </button>
     )}

          <div className="progress">
            {pages.map((_, index) => (
              <span
                key={index}
                className={index === page ? "active" : ""}
              />
            ))}
          </div>
        </motion.section>
      </AnimatePresence>

      <footer>MADE WITH CARE, JUST FOR YOU ♡</footer>
    </main>
  );
}
