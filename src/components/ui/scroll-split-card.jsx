"use client";
import { cn } from "../../lib/utils";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useViewportSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1280,
    height: typeof window !== "undefined" ? window.innerHeight : 800,
  }));

  useEffect(() => {
    const update = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
}

function CardContent({ card, compact = false }) {
  return (
    <>
      {/* Grainy Noise Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png?width=256&height=256")`,
          backgroundRepeat: "repeat",
        }}
      />

      {card.icon ? (
        <div className="relative z-10 mb-auto">{card.icon}</div>
      ) : null}
      {card.heading ? (
        <p
          className={cn(
            "relative z-10 mb-2 font-semibold uppercase tracking-[0.18em] opacity-70",
            compact ? "text-[11px]" : "text-[11px] lg:text-xs lg:tracking-[0.2em]",
          )}
        >
          {card.heading}
        </p>
      ) : null}
      <h3
        className={cn(
          "relative z-10 font-medium leading-tight",
          compact ? "mb-3 text-xl sm:text-2xl" : "mb-3 text-lg lg:mb-4 lg:text-2xl",
        )}
      >
        {card.title}
      </h3>
      <p
        className={cn(
          "relative z-10 opacity-80",
          compact ? "text-sm leading-relaxed" : "text-xs leading-relaxed lg:text-sm",
        )}
      >
        {card.description}
      </p>
      {card.liveUrl ? (
        <a
          className={cn(
            "relative z-10 inline-flex min-h-10 w-fit items-center gap-2 rounded-md border border-current font-medium transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-4",
            compact
              ? "mt-5 px-4 py-2 text-sm"
              : "mt-4 px-3.5 py-2 text-xs lg:mt-6 lg:px-4 lg:text-sm",
          )}
          href={card.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Preview
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : (
        <button
          className={cn(
            "relative z-10 inline-flex min-h-10 w-fit cursor-not-allowed items-center gap-2 rounded-md border border-current font-medium opacity-50",
            compact
              ? "mt-5 px-4 py-2 text-sm"
              : "mt-4 px-3.5 py-2 text-xs lg:mt-6 lg:px-4 lg:text-sm",
          )}
          type="button"
          disabled
          title="Add a liveUrl to enable the preview link"
        >
          Live Preview
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

function MobileProjectCards({ className, imageSrc, cards }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-lg px-4 pt-6 pb-32 sm:px-6",
        className,
      )}
    >
      {imageSrc ? (
        <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-xl">
          <img
            src={imageSrc}
            alt="Featured projects preview"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-5">
        {cards.slice(0, 3).map((card, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
            className={cn(
              "relative flex flex-col justify-end overflow-hidden rounded-2xl p-6",
              "border border-white/5 bg-linear-to-br from-white/10 to-transparent",
              "shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),inset_0_-24px_48px_rgba(0,0,0,0.2),0_20px_40px_-16px_rgba(0,0,0,0.25)]",
            )}
            style={{
              backgroundColor: card.bgColor,
              color: card.textColor,
            }}
          >
            <CardContent card={card} compact />
          </motion.article>
        ))}
      </div>

      <p className="mt-8 text-center font-serif text-2xl font-medium italic tracking-tight text-foreground/80">
        So cool, right?
      </p>
    </div>
  );
}

function DesktopScrollSplitCard({
  className,
  imageSrc,
  cards,
  containerRef: externalContainerRef,
  viewport,
}) {
  const containerRef = useRef(null);
  const isCompactDesktop = viewport.width < 1024;
  const spreadX = isCompactDesktop ? 24 : 48;
  const overlapX = isCompactDesktop ? 12 : 24;
  const cardHeight = Math.min(420, Math.max(290, Math.round(viewport.height * 0.52)));
  const cardsYEnd = -Math.round(viewport.height * 0.09);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: externalContainerRef,
    offset: ["start start", "end end"],
  });

  // Stage 1 to 2: Separation (0 to 0.4), then Stage 2 to 3: Overlap closer (0.4 to 0.8)
  const leftX = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8],
    [0, -spreadX, -overlapX],
  );
  const rightX = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8],
    [0, spreadX, overlapX],
  );
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.9]);

  // Stage 2 to 3: Flip (0.4 to 0.8)
  const rotateY = useTransform(scrollYProgress, [0.4, 0.8], [0, 180]);
  // Due to 180deg Y flip, positive Z becomes visual counter-clockwise, negative Z becomes visual clockwise
  const rotateZLeft = useTransform(scrollYProgress, [0.4, 0.8], [0, 6]);
  const rotateZRight = useTransform(scrollYProgress, [0.4, 0.8], [0, -6]);

  // Dynamic borders/radii so it looks like ONE flat image initially
  const borderRadiusLeft = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["16px 0px 0px 16px", "16px 16px 16px 16px"],
  );
  const borderRadiusMiddle = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["0px 0px 0px 0px", "16px 16px 16px 16px"],
  );
  const borderRadiusRight = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["0px 16px 16px 0px", "16px 16px 16px 16px"],
  );
  const borderOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.2]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.4]);
  const boxShadow = useMotionTemplate`inset 0 1px 1px rgba(255, 255, 255, ${borderOpacity}), inset 0 -24px 48px rgba(0, 0, 0, ${shadowOpacity}), 0 25px 50px -12px rgba(0, 0, 0, ${shadowOpacity})`;

  // Cards move up slightly in the last viewport
  const cardsY = useTransform(scrollYProgress, [0.8, 1], [0, cardsYEnd]);

  // Text appearance at the end in the sticky viewport (explicit 0..1 stops avoid WAAPI reversion)
  const textOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0, 0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.8, 1], [40, 40, 0]);

  // Indicator text appearance at the start (explicit 0..1 stops avoid WAAPI reversion)
  const startTextOpacity = useTransform(scrollYProgress, [0, 0.1, 1], [1, 0, 0]);
  const startTextY = useTransform(scrollYProgress, [0, 0.1, 1], [0, 20, 20]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-[450vh] w-full lg:h-[500vh]", className)}
    >
      <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden perspective-distant">
        {/* Starting Text indicator */}
        <motion.div
          className="absolute top-[12%] right-0 left-0 px-4 text-center"
          style={{
            opacity: startTextOpacity,
            y: startTextY,
          }}
        >
          <p className="text-sm font-medium tracking-widest text-foreground/50 uppercase">
            Scroll down
          </p>
        </motion.div>

        <motion.div
          style={{
            scale,
            y: cardsY,
            height: cardHeight,
            transformStyle: "preserve-3d",
          }}
          className="relative flex w-full max-w-4xl px-6 lg:px-8"
        >
          {cards.slice(0, 3).map((card, i) => (
            <motion.div
              key={i}
              className="relative h-full min-w-0 flex-1"
              style={{
                x: i === 0 ? leftX : i === 2 ? rightX : 0,
                rotateY,
                rotateZ: i === 0 ? rotateZLeft : i === 2 ? rotateZRight : 0,
                zIndex: i, // Ensures Left is under Middle, and Right is above Middle
                transformStyle: "preserve-3d",
              }}
            >
              {/* Front Side: Original Image Split */}
              <motion.div
                className="absolute inset-0 overflow-hidden backface-hidden"
                style={{
                  zIndex: 2, // Ensure front stays above initially
                  borderRadius:
                    i === 0
                      ? borderRadiusLeft
                      : i === 2
                        ? borderRadiusRight
                        : borderRadiusMiddle,
                  boxShadow,
                }}
              >
                <img
                  src={imageSrc}
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute top-0 h-full w-[300%] max-w-none object-cover object-center"
                  style={{
                    left: `${-100 * i}%`,
                  }}
                />
              </motion.div>

              {/* Back Side: New Content Card */}
              <motion.div
                className={cn(
                  "absolute inset-0 flex flex-col justify-end overflow-hidden p-5 backface-hidden will-change-transform lg:p-8",
                  "border border-white/5 bg-linear-to-br from-white/10 to-transparent",
                  "shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-24px_48px_rgba(0,0,0,0.2)]",
                )}
                style={{
                  backgroundColor: card.bgColor,
                  color: card.textColor,
                  transform: "rotateY(180deg)",
                  zIndex: 1, // Ensure back is behind before flip
                  borderRadius:
                    i === 0
                      ? borderRadiusLeft
                      : i === 2
                        ? borderRadiusRight
                        : borderRadiusMiddle,
                  boxShadow,
                }}
              >
                <CardContent card={card} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Ending Text fixed in the sticky viewport above the bottom dock */}
        <motion.div
          className="absolute right-0 bottom-[max(7.25rem,14dvh)] left-0 px-4 text-center"
          style={{
            opacity: textOpacity,
            y: textY,
          }}
        >
          <p className="font-serif text-2xl font-medium italic tracking-tight text-foreground/80 lg:text-3xl">
            So cool, right?
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export function ScrollSplitCard({
  className,
  imageSrc,
  cards,
  containerRef: externalContainerRef,
}) {
  const viewport = useViewportSize();
  const isMobile = viewport.width < 768;

  if (isMobile) {
    return (
      <MobileProjectCards
        className={className}
        imageSrc={imageSrc}
        cards={cards}
      />
    );
  }

  return (
    <DesktopScrollSplitCard
      className={className}
      imageSrc={imageSrc}
      cards={cards}
      containerRef={externalContainerRef}
      viewport={viewport}
    />
  );
}
