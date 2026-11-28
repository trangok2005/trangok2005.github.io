import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  Cloud,
  Container,
  Database,
  GitBranch,
  KeyRound,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  innerOrbitSkills,
  mobileOrbitSkills,
  outerOrbitSkills,
  type OrbitRing,
} from '../data/orbitSkills';
import { site } from '../data/site';
import { useMediaQuery } from '../hooks/useMediaQuery';

const icons: Record<string, LucideIcon> = {
  braces: Braces,
  server: Server,
  database: Database,
  key: KeyRound,
  container: Container,
  git: GitBranch,
  workflow: Workflow,
  cloud: Cloud,
  sparkles: Sparkles,
};

const clamp = (value: number) => Math.max(-1, Math.min(1, value));
const VERTICAL_RATIO = 0.52;

export default function OrbitSkills() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  const rings = useMemo<readonly OrbitRing[]>(
    () =>
      isMobile
        ? [
            {
              id: 'mobile',
              duration: 56000,
              direction: 1,
              radiusRatio: 0.4,
              skills: mobileOrbitSkills,
            },
          ]
        : [
            {
              id: 'inner',
              duration: 28000,
              direction: 1,
              radiusRatio: 0.32,
              skills: innerOrbitSkills,
            },
            {
              id: 'outer',
              duration: 40000,
              direction: -1,
              radiusRatio: 0.44,
              skills: outerOrbitSkills,
            },
          ],
    [isMobile],
  );

  const allSkills = useMemo(() => rings.flatMap((ring) => ring.skills), [rings]);

  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef(new Map<string, HTMLButtonElement>());
  const sizeRef = useRef(320);
  const ringElapsedRef = useRef<Record<string, number>>({});
  const pausedRingRef = useRef<string | null>(null);
  const hoveredKeyRef = useRef<string | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const visibleRef = useRef(true);
  const pageVisibleRef = useRef(true);

  const renderFrame = useCallback(() => {
    const size = sizeRef.current;

    parallaxRef.current?.style.setProperty(
      'transform',
      `rotateX(${-parallaxCurrentRef.current.y}deg) rotateY(${parallaxCurrentRef.current.x}deg)`,
    );
    tiltRef.current?.style.setProperty(
      'transform',
      `rotateX(${-parallaxCurrentRef.current.y * 0.7}deg) rotateY(${parallaxCurrentRef.current.x * 0.7}deg)`,
    );

    rings.forEach((ring) => {
      const elapsed = ringElapsedRef.current[ring.id] ?? 0;
      const ringAngle = (elapsed / ring.duration) * 360 * ring.direction;
      const radius = size * ring.radiusRatio;
      const verticalRadius = radius * VERTICAL_RATIO;

      ring.skills.forEach((skill, index) => {
        const key = `${ring.id}-${skill.name}`;
        const node = iconRefs.current.get(key);
        if (!node) {
          return;
        }

        const baseAngle = (360 / ring.skills.length) * index - 90;
        const theta = ((baseAngle + ringAngle) * Math.PI) / 180;
        const isFront = Math.sin(theta) > 0;
        const isHovered = hoveredKeyRef.current === key;
        const scale = (isFront ? 1 : 0.7) * (isHovered ? 1.2 : 1);
        const x = Math.cos(theta) * radius;
        const y = Math.sin(theta) * verticalRadius + (isFront ? 8 : -8);

        node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        node.style.opacity = isFront || isHovered ? '1' : '0.5';
        node.style.zIndex = isHovered ? '40' : isFront ? '30' : '10';
        node.style.filter = isFront || isHovered ? 'none' : 'blur(1px)';
      });
    });
  }, [rings]);

  const stopLoop = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (
      frameRef.current !== null ||
      reducedMotion ||
      !visibleRef.current ||
      !pageVisibleRef.current
    ) {
      return;
    }

    let lastFrame = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(now - lastFrame, 64);
      lastFrame = now;

      rings.forEach((ring) => {
        if (pausedRingRef.current !== ring.id) {
          ringElapsedRef.current[ring.id] = (ringElapsedRef.current[ring.id] ?? 0) + delta;
        }
      });

      const targetX = pointerRef.current.x * 6;
      const targetY = pointerRef.current.y * 6;
      parallaxCurrentRef.current.x += (targetX - parallaxCurrentRef.current.x) * 0.08;
      parallaxCurrentRef.current.y += (targetY - parallaxCurrentRef.current.y) * 0.08;

      renderFrame();
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [reducedMotion, rings, renderFrame]);

  const setHovered = useCallback(
    (ringId: string, key: string, hovered: boolean) => {
      pausedRingRef.current = hovered ? ringId : pausedRingRef.current === ringId ? null : pausedRingRef.current;
      hoveredKeyRef.current = hovered ? key : hoveredKeyRef.current === key ? null : hoveredKeyRef.current;
      renderFrame();
    },
    [renderFrame],
  );

  useEffect(() => {
    if (reducedMotion || isMobile) {
      pointerRef.current = { x: 0, y: 0 };
      parallaxCurrentRef.current = { x: 0, y: 0 };
    }

    renderFrame();
    startLoop();
    return stopLoop;
  }, [isMobile, reducedMotion, renderFrame, startLoop, stopLoop]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const updateSize = () => {
      sizeRef.current = stage.clientWidth || 320;
      renderFrame();
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [renderFrame]);

  useEffect(() => {
    const target = document.getElementById('home');
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting);
        if (visibleRef.current) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [startLoop, stopLoop]);

  useEffect(() => {
    const handleVisibility = () => {
      pageVisibleRef.current = !document.hidden;
      if (pageVisibleRef.current) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [startLoop, stopLoop]);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = {
        x: clamp((event.clientX / window.innerWidth - 0.5) * 2),
        y: clamp((event.clientY / window.innerHeight - 0.5) * 2),
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto h-[19rem] w-[19rem] md:h-[30rem] md:w-[30rem]"
      style={{ perspective: '900px' }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          ref={parallaxRef}
          className="pointer-events-none relative h-full w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="animate-glow pointer-events-none absolute inset-[14%] z-0 rounded-full bg-violet-brand blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            className="absolute inset-[18%] z-20"
            initial={reducedMotion ? false : { clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(75% at 50% 50%)' }}
            transition={{ duration: 0.9, delay: 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <div ref={tiltRef} className="h-full w-full will-change-transform">
              <div className="animate-float-y relative h-full w-full">
                <div
                  className="animate-spin-slow gradient-bg absolute -inset-[6px] rounded-full opacity-80"
                  aria-hidden="true"
                />
                <div className="gradient-ring relative h-full w-full overflow-hidden rounded-full border border-line bg-surface-strong shadow-[var(--shadow)]">
                  <img
                    src={site.avatar}
                    alt={`Portrait of ${site.name}`}
                    width={720}
                    height={720}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {rings.map((ring) => (
            <div
              key={ring.id}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-line/70"
              style={{
                width: `${ring.radiusRatio * 200}%`,
                height: `${ring.radiusRatio * 104}%`,
                zIndex: 15,
              }}
            />
          ))}

          <div role="list" aria-label="Skills shown around the portrait" className="contents">
            {rings.flatMap((ring) =>
              ring.skills.map((skill) => {
                const key = `${ring.id}-${skill.name}`;
                const Icon = icons[skill.icon] ?? Server;

                return (
                  <span key={key} role="listitem" className="contents">
                    <button
                      type="button"
                      aria-label={`${skill.name} skill`}
                      className="group/skill pointer-events-auto absolute left-1/2 top-1/2 grid h-10 w-10 place-items-center rounded-full will-change-transform md:h-11 md:w-11"
                      style={
                        {
                          transform: 'translate(-50%, -50%) scale(0.7)',
                          opacity: 0.5,
                          zIndex: 10,
                        } as CSSProperties
                      }
                      ref={(node) => {
                        if (node) {
                          iconRefs.current.set(key, node);
                        } else {
                          iconRefs.current.delete(key);
                        }
                      }}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') {
                          setHovered(ring.id, key, true);
                        }
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === 'mouse') {
                          setHovered(ring.id, key, false);
                        }
                      }}
                      onFocus={() => setHovered(ring.id, key, true)}
                      onBlur={() => setHovered(ring.id, key, false)}
                    >
                      <span className="skill-orb">
                        <Icon size={17} className="text-violet-brand" aria-hidden="true" />
                      </span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface-strong px-2.5 py-1 font-mono text-[10px] font-semibold opacity-0 shadow-lg transition-opacity duration-200 group-hover/skill:opacity-100 group-focus/skill:opacity-100"
                      >
                        {skill.name}
                      </span>
                    </button>
                  </span>
                );
              }),
            )}
          </div>
        </div>
      </motion.div>

      <ul className="sr-only" aria-label="Skills shown around the portrait">
        {allSkills.map((skill) => (
          <li key={skill.name}>{skill.name}</li>
        ))}
      </ul>
    </div>
  );
}
