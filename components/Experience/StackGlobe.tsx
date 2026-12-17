"use client";

import {
  SiBitbucket,
  SiC,
  SiCodeigniter,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGradio,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRailway,
  SiReact,
  SiRedis,
  SiRender,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TbSql } from "react-icons/tb";
import type { IconType } from "react-icons";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { practices, stackCategories } from "@/data/prash/journey";
import type { StackTool } from "@/data/prash/journey";
import styles from "./work.module.css";

const iconBySlug: Record<string, IconType> = {
  FaJava,
  SiBitbucket,
  SiC,
  SiCodeigniter,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGradio,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRailway,
  SiReact,
  SiRedis,
  SiRender,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  TbSql,
};

const tools = stackCategories.flatMap((category) => category.tools);
const categoryIndexById = new Map(
  stackCategories.map((category, index) => [category.id, index]),
);
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const spherePoints = tools.map((_, index) => {
  const vertical = 1 - (2 * index) / Math.max(1, tools.length - 1);
  const radius = Math.sqrt(1 - vertical * vertical);
  const angle = goldenAngle * index;
  return {
    x: Math.cos(angle) * radius,
    y: vertical,
    z: Math.sin(angle) * radius,
  };
});

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function monogram(name: string) {
  const words = name.match(/[A-Z0-9]+/g) ?? [name.slice(0, 2)];
  return words.length === 1
    ? words[0].slice(0, 2)
    : words.slice(0, 2).map((word) => word[0]).join("");
}

type MotionState = {
  progress: number;
  rotationX: number;
  rotationY: number;
  hovered: boolean;
  dragging: boolean;
};

export default function StackGlobe() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrubRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const motionRef = useRef<MotionState>({
    progress: 0,
    rotationX: -0.12,
    rotationY: 0,
    hovered: false,
    dragging: false,
  });
  const wakeMotionRef = useRef<() => void>(() => {});
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    active: boolean;
  } | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [pinnedTool, setPinnedTool] = useState<string | null>(null);

  function registerButton(id: string, button: HTMLButtonElement | null) {
    if (button) buttonRefs.current.set(id, button);
    else buttonRefs.current.delete(id);
  }

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!section || !stage || !scene) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const checkEnhancement = () => {
      const rows = scene.querySelector<HTMLElement>(`.${styles.stackCategories}`);
      const practiceLine = scene.querySelector<HTMLElement>(`.${styles.practices}`);
      const smallViewport = window.innerWidth < 900;
      const contentHeight = (rows?.scrollHeight ?? 0) + (practiceLine?.offsetHeight ?? 0);
      const requiredHeight = contentHeight + (smallViewport ? 64 : 48);
      const canPin =
        !reducedMotion.matches && window.innerHeight - 88 >= requiredHeight;

      setEnhanced((current) => (current === canPin ? current : canPin));
    };

    checkEnhancement();
    window.addEventListener("resize", checkEnhancement);
    reducedMotion.addEventListener("change", checkEnhancement);
    const resizeObserver = new ResizeObserver(checkEnhancement);
    resizeObserver.observe(stage);
    resizeObserver.observe(scene);

    return () => {
      window.removeEventListener("resize", checkEnhancement);
      reducedMotion.removeEventListener("change", checkEnhancement);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!enhanced) return;
    const scrub = scrubRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!scrub || !stage || !scene) return;
    const activeScrub = scrub;
    const activeStage = stage;
    const activeScene = scene;

    const categoryElements = Array.from(
      activeScene.querySelectorAll<HTMLElement>("[data-stack-category]"),
    );
    const categoryLabels = categoryElements.map((element) =>
      element.querySelector<HTMLElement>(`.${styles.stackCategoryLabel}`),
    );
    const practiceLine = scene.querySelector<HTMLElement>(`.${styles.practices}`);
    const caption = scene.querySelector<HTMLElement>(`.${styles.scrollCaption}`);
    const slots = new Map<string, { x: number; y: number }>();
    let visible = false;
    let frame = 0;
    let previousTime = 0;
    let geometryDirty = true;

    function measureSlots() {
      const sceneRect = activeScene.getBoundingClientRect();
      const buttons = Array.from(buttonRefs.current.values());
      const previousTransforms = buttons.map((button) => button.style.transform);
      buttons.forEach((button) => {
        button.style.transform = "none";
      });

      buttons.forEach((button) => {
        const rect = button.getBoundingClientRect();
        const toolId = button.dataset.stackTool;
        if (!toolId) return;
        slots.set(toolId, {
          x: rect.left + rect.width / 2 - sceneRect.left,
          y: rect.top + rect.height / 2 - sceneRect.top,
        });
      });

      buttons.forEach((button, index) => {
        button.style.transform = previousTransforms[index];
      });
      geometryDirty = false;
    }

    function getProgress() {
      const wrapperRect = activeScrub.getBoundingClientRect();
      const stickyOffset = window.innerWidth < 900 ? 72 : 80;
      const scrollRange = activeScrub.offsetHeight - activeStage.offsetHeight;
      return clamp((stickyOffset - wrapperRect.top) / Math.max(1, scrollRange));
    }

    function renderFrame(time: number) {
      frame = 0;
      if (!visible) return;
      if (geometryDirty) measureSlots();

      const motion = motionRef.current;
      const targetProgress = getProgress();
      const firstFrame = previousTime === 0;
      const elapsed = firstFrame ? 1 : Math.min((time - previousTime) / 16.67, 3);
      previousTime = time;
      if (firstFrame) motion.progress = targetProgress;
      else motion.progress += (targetProgress - motion.progress) * 0.1;

      if (!motion.hovered && !motion.dragging && motion.progress < 0.98) {
        const remainingRotation = 1 - smoothstep(motion.progress / 0.82);
        motion.rotationY += 0.0015 * elapsed * remainingRotation;
      }

      const sceneRect = activeScene.getBoundingClientRect();
      const mobile = window.innerWidth < 900;
      const sphereRadius = Math.min(
        mobile ? 140 : 240,
        sceneRect.width * 0.36,
        sceneRect.height * 0.38,
      );
      const centerX = sceneRect.width / 2;
      const centerY = sceneRect.height / 2;
      const cosY = Math.cos(motion.rotationY);
      const sinY = Math.sin(motion.rotationY);
      const cosX = Math.cos(motion.rotationX);
      const sinX = Math.sin(motion.rotationX);

      tools.forEach((tool, index) => {
        const button = buttonRefs.current.get(tool.id);
        const slot = slots.get(tool.id);
        const point = spherePoints[index];
        if (!button || !slot || !point) return;

        const rotatedX = point.x * cosY - point.z * sinY;
        const rotatedZ = point.x * sinY + point.z * cosY;
        const projectedY = point.y * cosX - rotatedZ * sinX;
        const depth = rotatedZ * cosX + point.y * sinX;
        const perspective = 1 / (1 - depth * 0.12);
        const depthProgress = (depth + 1) / 2;
        const pointX = centerX + rotatedX * sphereRadius * perspective;
        const pointY = centerY + projectedY * sphereRadius * perspective;
        const categoryIndex = categoryIndexById.get(tool.category) ?? 0;
        const categoryStart = 0.12 + categoryIndex * 0.045;
        const morph = smoothstep((motion.progress - categoryStart) / 0.58);
        const translateX = (pointX - slot.x) * (1 - morph);
        const translateY = (pointY - slot.y) * (1 - morph);
        const sphereScale = 0.55 + depthProgress * 0.45;
        const scale = sphereScale * (1 - morph) + morph;
        const opacity = (0.35 + depthProgress * 0.65) * (1 - morph) + morph;

        button.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
        button.style.opacity = String(opacity);
        button.style.pointerEvents = motion.progress < 0.28 && depth < -0.5 ? "none" : "";
        button.dataset.unpacked = String(motion.progress >= 0.8);
      });

      categoryLabels.forEach((label, index) => {
        if (!label) return;
        const labelProgress = smoothstep(
          (motion.progress - 0.24 - index * 0.045) / 0.24,
        );
        label.style.opacity = String(labelProgress);
      });
      if (practiceLine) {
        practiceLine.style.opacity = String(smoothstep((motion.progress - 0.68) / 0.2));
      }
      if (caption) {
        caption.style.opacity = String(1 - smoothstep(motion.progress / 0.18));
      }

      frame = window.requestAnimationFrame(renderFrame);
    }

    function startFrame() {
      if (!frame) frame = window.requestAnimationFrame(renderFrame);
    }

    function wakeMotion() {
      const bounds = activeScrub.getBoundingClientRect();
      visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      if (visible) startFrame();
    }

    wakeMotionRef.current = wakeMotion;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        motionRef.current.progress = getProgress();
        previousTime = 0;
        startFrame();
      } else if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
    });
    observer.observe(activeScrub);

    const slotObserver = new ResizeObserver(() => {
      geometryDirty = true;
    });
    slotObserver.observe(activeScene);
    slotObserver.observe(activeStage);
    const markGeometryDirty = () => {
      geometryDirty = true;
    };
    window.addEventListener("resize", markGeometryDirty);

    return () => {
      wakeMotionRef.current = () => {};
      observer.disconnect();
      slotObserver.disconnect();
      window.removeEventListener("resize", markGeometryDirty);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enhanced]);

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      motionRef.current.hovered = true;
      wakeMotionRef.current();
    }
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      motionRef.current.hovered = false;
      wakeMotionRef.current();
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!enhanced) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      active: false,
    };
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const totalX = event.clientX - drag.startX;
    const totalY = event.clientY - drag.startY;
    if (
      !drag.active &&
      Math.abs(totalX) > 6 &&
      Math.abs(totalX) > Math.abs(totalY)
    ) {
      drag.active = true;
      motionRef.current.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    if (drag.active) {
      motionRef.current.rotationY += (event.clientX - drag.lastX) * 0.008;
      motionRef.current.rotationX = clamp(
        motionRef.current.rotationX - (event.clientY - drag.lastY) * 0.006,
        -0.8,
        0.8,
      );
      event.preventDefault();
      wakeMotionRef.current();
    }

    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
  }

  function endPointerDrag() {
    dragRef.current = null;
    motionRef.current.dragging = false;
  }

  function handleToolKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (!enhanced) return;
    const turn = 0.14;
    if (event.key === "ArrowLeft") motionRef.current.rotationY -= turn;
    else if (event.key === "ArrowRight") motionRef.current.rotationY += turn;
    else if (event.key === "ArrowUp") motionRef.current.rotationX -= turn;
    else if (event.key === "ArrowDown") motionRef.current.rotationX += turn;
    else return;
    event.preventDefault();
    wakeMotionRef.current();
  }

  return (
    <section
      ref={sectionRef}
      className={styles.stackSection}
      id="skills"
      aria-labelledby="stack-title"
    >
      <header className={styles.stackHeading}>
        <p className="eyebrow">The Stack</p>
        <h2 id="stack-title">Tools in the work.</h2>
      </header>

      <div
        ref={scrubRef}
        className={styles.stackScrub}
        data-enhanced={enhanced ? "true" : "false"}
      >
        <div ref={stageRef} className={styles.stackStage}>
          <div
            ref={sceneRef}
            className={styles.stackScene}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endPointerDrag}
            onPointerCancel={endPointerDrag}
          >
            <div className={styles.stackCategories}>
              {stackCategories.map((category) => (
                <section
                  className={styles.stackCategory}
                  data-stack-category={category.id}
                  key={category.id}
                >
                  <h3 className={styles.stackCategoryLabel}>{category.label}</h3>
                  <ul className={styles.stackToolList}>
                    {category.tools.map((tool: StackTool) => {
                      const Icon = tool.iconSlug
                        ? iconBySlug[tool.iconSlug]
                        : undefined;
                      const tooltipId = `stack-tooltip-${tool.id}`;
                      const isPinned = pinnedTool === tool.id;

                      return (
                        <li className={styles.stackToolItem} key={tool.id}>
                          <button
                            ref={(button) => registerButton(tool.id, button)}
                            data-stack-tool={tool.id}
                            className={styles.stackToolButton}
                            type="button"
                            style={{ "--tool-color": tool.color } as CSSProperties}
                            aria-label={tool.name}
                            aria-describedby={tooltipId}
                            aria-pressed={isPinned}
                            onClick={() =>
                              setPinnedTool((current) =>
                                current === tool.id ? null : tool.id,
                              )
                            }
                            onKeyDown={handleToolKeyDown}
                          >
                            <span className={styles.stackIcon} aria-hidden="true">
                              {Icon ? <Icon size={21} /> : monogram(tool.name)}
                            </span>
                            <span
                              className={styles.stackTooltip}
                              id={tooltipId}
                              role="tooltip"
                            >
                              {tool.name}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>

            <p className={styles.practices}>
              <span>Practices</span> {practices.join(" · ")}
            </p>
            <p className={styles.scrollCaption} aria-hidden="true">
              Scroll to unpack
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
