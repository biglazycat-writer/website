"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Feather,
  FileText,
  Globe,
  HardDrive,
  ImagePlus,
  Layers,
  ListTree,
  Maximize,
  Minimize,
  Network,
  Pause,
  PenLine,
  Play,
  Plus,
  Puzzle,
  Search,
  Shapes,
  Sparkles,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "../lib/use-translation";
import { BUILTIN_THEMES } from "../lib/builtin-themes";
import { BrushDivider } from "./PortalArt";
import styles from "./PortalFeatures.module.css";

/** 能力网格的键前缀，与 portal 语言包 features.caps.* 一一对应。共十六格。 */
type CapabilityKey =
  | "files"
  | "workspace"
  | "search"
  | "ai"
  | "plugins"
  | "editing"
  | "longform"
  | "pdf"
  | "mindmap"
  | "canvas"
  | "image"
  | "clip"
  | "focus"
  | "rhythm"
  | "publish"
  | "more";

/** 产品截图的键前缀，与 portal 语言包 features.shots.* 一一对应。 */
type ShotKey = "pdf" | "mindmap" | "canvas";

interface Capability {
  icon: LucideIcon;
  /** features.caps.<key> 下的文案键前缀 */
  key: CapabilityKey;
  /** 卡片图标的强调色（浅色调色板，图标底色由它派生） */
  accent: string;
}

/** 产品场景：桌面端真实使用场景，整行交错排布。宽高一并写出来，图片加载前也先占好位。 */
const SHOTS: { key: ShotKey; src: string; width: number; height: number }[] = [
  { key: "pdf", src: `${import.meta.env.BASE_URL}portal/screenshots/pdf-reading.webp`, width: 1917, height: 1008 },
  { key: "mindmap", src: `${import.meta.env.BASE_URL}portal/screenshots/mindmap-reading.webp`, width: 1916, height: 1017 },
  { key: "canvas", src: `${import.meta.env.BASE_URL}portal/screenshots/canvas-architecture.webp`, width: 1912, height: 1013 },
];

/**
 * 双栏演示片：同内容的 GIF 有 38MB，压成 1280 宽的 H.264 只有 1.3MB，
 * 所以这里放视频而不是动图；首帧单独导成 JPG 当封面，preload="none"，
 * 不点就不下载——滚到这一屏也不会白白吃掉流量。
 */
const CLIP = {
  src: `${import.meta.env.BASE_URL}portal/video/dual-column.mp4`,
  poster: `${import.meta.env.BASE_URL}portal/video/dual-column-poster.jpg`,
  width: 1200,
  height: 676,
};

/**
 * 双栏演示：封面先占位，左下角一枚播放按钮引导点击。
 * 播放中按钮淡出，鼠标移上去（或键盘聚焦）才重新出现，方便暂停。
 */

/** iOS / iPadOS 的 video 上有 webkitEnterFullscreen，但元素级 requestFullscreen 不生效 */
type WebkitVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
};

function isAppleMobile() {
  if (typeof navigator === "undefined") return false;
  // iPadOS 13 起 UA 伪装成 Macintosh，只能靠触点数认出来
  return /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

/**
 * 视频全屏：手机上是这枚按钮唯一存在的意义——页内那点尺寸看不清界面文字。
 * 两套路径：iOS / 微信内置浏览器只认 video 元素的原生播放器（webkitEnterFullscreen，
 * 系统自带控制条，退出也由系统接管）；其余浏览器把外框整块 requestFullscreen，
 * 保留站内的黑底、圆角和等比完整显示，同时临时打开原生控制条以便拖动进度。
 */
function useVideoFullscreen() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const video = videoRef.current as WebkitVideo | null;
    if (!video) return;
    // 元素级全屏退出后要把控制条收回去，页内那点尺寸不需要它
    const onFrameChange = () => {
      const active = document.fullscreenElement != null && document.fullscreenElement === frameRef.current;
      setIsFull(active);
      if (!active) video.controls = false;
    };
    const onBegin = () => setIsFull(true);
    const onEnd = () => setIsFull(false);
    document.addEventListener("fullscreenchange", onFrameChange);
    video.addEventListener("webkitbeginfullscreen", onBegin);
    video.addEventListener("webkitendfullscreen", onEnd);
    return () => {
      document.removeEventListener("fullscreenchange", onFrameChange);
      video.removeEventListener("webkitbeginfullscreen", onBegin);
      video.removeEventListener("webkitendfullscreen", onEnd);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current as WebkitVideo | null;
    const frame = frameRef.current;
    if (!video) return;
    if (isFull) {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      else video.webkitExitFullscreen?.();
      return;
    }
    if (isAppleMobile() && video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
      return;
    }
    if (frame?.requestFullscreen) {
      video.controls = true;
      void frame.requestFullscreen().catch(() => {
        video.controls = false;
        video.webkitEnterFullscreen?.();
      });
      return;
    }
    video.webkitEnterFullscreen?.();
  };

  return { videoRef, frameRef, isFull, toggle };
}

function ClipPlayer({
  play,
  pause,
  fullscreen,
  exitFullscreen,
}: {
  play: string;
  pause: string;
  fullscreen: string;
  exitFullscreen: string;
}) {
  const { videoRef, frameRef, isFull, toggle: toggleFullscreen } = useVideoFullscreen();
  const [playing, setPlaying] = useState(false);

  // 滚出视野就暂停：读者已经滑到下一节，没必要继续解码和耗电
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting && !video.paused) video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      // 用户取消了播放权限或浏览器拦截时静默失败，画面仍停在封面上
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className={styles.clipFrame} ref={frameRef}>
      <video
        ref={videoRef}
        className={styles.clipVideo}
        poster={CLIP.poster}
        width={CLIP.width}
        height={CLIP.height}
        preload="none"
        muted
        playsInline
        disablePictureInPicture
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          // 播完回到封面：load() 会让 poster 重新生效，下一轮从第一帧开始
          const video = videoRef.current;
          if (!video) return;
          video.currentTime = 0;
          video.load();
        }}
      >
        <source src={CLIP.src} type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.clipToggle}
        data-playing={playing}
        aria-label={playing ? pause : play}
        onClick={toggle}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
        {!playing && <span>{play}</span>}
      </button>
      <button
        type="button"
        className={styles.clipFull}
        aria-label={isFull ? exitFullscreen : fullscreen}
        title={isFull ? exitFullscreen : fullscreen}
        onClick={toggleFullscreen}
      >
        {isFull ? <Minimize size={14} /> : <Maximize size={14} />}
      </button>
    </div>
  );
}

/**
 * 首屏介绍片：母片 2560×1440、86 秒、135MB，压成 1600 宽的 H.264 后 9.2MB（无音轨，原片是静音录屏），
 * 界面上的正文小字仍然清晰。首屏默认只显示静态截图，preload="none"，
 * 不点播放就不下载——不然每个访客都要为一段没看的视频付流量。
 */
const INTRO = {
  src: `${import.meta.env.BASE_URL}portal/video/intro.mp4`,
  width: 1600,
  height: 900,
};

type Phase = "idle" | "loading" | "playing" | "paused" | "ended";

/**
 * 首屏舞台：截图打底，正中一枚白色播放键，两圈光环不停外扩，催促点击。
 * 点开就在同一块位置换成视频播放（加载中保留截图 + 转圈，不闪黑屏）；
 * 播放中整块区域点一下即暂停，按钮缩成左下角一枚小胶囊，鼠标移入才出现。
 * 播完停在末帧并给「重新播放」，滚出视野自动暂停。
 */
function HeroStage({
  alt,
  altMobile,
  playLabel,
  pauseLabel,
  replayLabel,
  fullscreen,
  exitFullscreen,
}: {
  alt: string;
  altMobile: string;
  playLabel: string;
  pauseLabel: string;
  replayLabel: string;
  fullscreen: string;
  exitFullscreen: string;
}) {
  const { videoRef, frameRef, isFull, toggle: toggleFullscreen } = useVideoFullscreen();
  const [phase, setPhase] = useState<Phase>("idle");
  // 视频真正出帧之后才淡入：加载中留着静态截图，点击不会先被一片黑打断
  const [revealed, setRevealed] = useState(false);

  const start = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    // 没有音轨，点击手势内直接播放不会被浏览器拦截；真被拦下就退回封面
    void video.play().catch(() => setPhase(revealed ? "paused" : "idle"));
  };

  const activate = () => {
    if (phase === "idle") {
      setPhase("loading");
      start();
      return;
    }
    if (phase === "loading") return;
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) start();
    else video.pause();
  };

  // 滚出视野就暂停：读者已经在看下一节，没必要继续解码耗电
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting && !video.paused) video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const playing = phase === "playing";
  // 画面里不再放文字说明，只有键盘/读屏需要知道这枚按钮此刻是干什么的
  const actionLabel = phase === "ended" ? replayLabel : playLabel;

  // 全屏是「放大看」的入口，没播过就先播：否则全屏里只剩一张静止的封面
  const goFullscreen = () => {
    if (!isFull && (phase === "idle" || phase === "ended")) {
      setPhase("loading");
      start();
    }
    toggleFullscreen();
  };

  return (
    <div
      className={styles.heroDevices}
      ref={frameRef}
      data-active={phase === "idle" ? "false" : "true"}
      data-revealed={revealed ? "true" : "false"}
    >
      {/* 优先 AVIF：同体积下细节更实，界面文字在高分屏上更清晰；不支持时回落 WebP */}
      <picture>
        <source
          type="image/avif"
          srcSet={`${import.meta.env.BASE_URL}portal/screenshots/hero-desktop.avif`}
        />
        <img
          className={styles.heroDesktop}
          src={`${import.meta.env.BASE_URL}portal/screenshots/hero-desktop.webp`}
          alt={alt}
          width={1948}
          height={1069}
          decoding="async"
          fetchPriority="high"
        />
      </picture>
      <video
        ref={videoRef}
        className={styles.heroVideo}
        width={INTRO.width}
        height={INTRO.height}
        preload="none"
        playsInline
        disablePictureInPicture
        onPlaying={() => {
          setRevealed(true);
          setPhase("playing");
        }}
        onPause={(event) => {
          // ended 也会触发 pause：末帧留给「重新播放」，别在这里打断
          if (!event.currentTarget.ended) setPhase("paused");
        }}
        onEnded={() => setPhase("ended")}
        onError={() => {
          setRevealed(false);
          setPhase("idle");
        }}
      >
        <source src={INTRO.src} type="video/mp4" />
      </video>
      <img
        className={styles.heroMobile}
        src={`${import.meta.env.BASE_URL}portal/screenshots/hero-mobile.webp`}
        alt={altMobile}
        width={1012}
        height={2195}
        decoding="async"
      />
      <button
        type="button"
        className={styles.heroHit}
        data-playing={playing ? "true" : "false"}
        aria-label={playing ? pauseLabel : actionLabel}
        onClick={activate}
      >
        <span className={styles.heroDisc} data-phase={phase}>
          {phase === "loading" ? (
            <span className={styles.heroSpinner} aria-hidden="true" />
          ) : (
            <Play className={styles.heroPlayIcon} size={28} strokeWidth={0} fill="currentColor" aria-hidden="true" />
          )}
        </span>
        <span className={styles.heroChip} aria-hidden="true">
          <Pause size={12} strokeWidth={2.4} />
          {pauseLabel}
        </span>
      </button>
      <button
        type="button"
        className={styles.heroFull}
        aria-label={isFull ? exitFullscreen : fullscreen}
        title={isFull ? exitFullscreen : fullscreen}
        onClick={goFullscreen}
      >
        {isFull ? <Minimize size={15} /> : <Maximize size={15} />}
      </button>
    </div>
  );
}

/**
 * 倾斜展开的主题样张：挑四套气质差异最大的内置主题（原 PortalThemes 栏并入场景区）。
 * 样张是预渲染好的真实图片素材（public/portal/themes/*.webp，由编辑器同源的主题 CSS 渲染成图）。
 */
const FAN_THEME_IDS = ["chineseTraditional", "darkTech", "qingfengMagazine", "latexAcademic"] as const;

const FAN_THEMES = FAN_THEME_IDS.map((id) => {
  const theme = BUILTIN_THEMES.find((item) => item.id === id) ?? BUILTIN_THEMES[0];
  return { id: theme.id, name: theme.name };
});

/**
 * 能力清单：十六格排成 4 × 4，不做标签切换，一屏看完。
 * 顺序按一天写作的真实路径走：稿件存在哪 → 知识怎么攒 → AI 与插件 → 怎么写 → 读完画完 → 写完怎么发。
 * 三种资料形态各占一格（搜索 / PDF / 剪藏），三种图形各占一格（导图 / 画布 / 图片），都写清具体能做什么。
 * 末格是「更多功能」清单，装不下的 TAB / 双屏 / 主题收在这里。
 */
const CAPABILITIES: Capability[] = [
  { icon: HardDrive, key: "files", accent: "#3b6ff0" },
  { icon: Layers, key: "workspace", accent: "#159a6b" },
  { icon: Search, key: "search", accent: "#4f5bd5" },
  { icon: Sparkles, key: "ai", accent: "#7c5cf7" },
  { icon: Puzzle, key: "plugins", accent: "#d98324" },
  { icon: PenLine, key: "editing", accent: "#3f3f46" },
  { icon: ListTree, key: "longform", accent: "#0e8f96" },
  { icon: FileText, key: "pdf", accent: "#c9506f" },
  { icon: Network, key: "mindmap", accent: "#a8577e" },
  { icon: Shapes, key: "canvas", accent: "#c2410c" },
  { icon: ImagePlus, key: "image", accent: "#5f8c2a" },
  { icon: Globe, key: "clip", accent: "#2c6ea8" },
  { icon: Feather, key: "focus", accent: "#0b7285" },
  { icon: Timer, key: "rhythm", accent: "#9061a8" },
  { icon: BookOpen, key: "publish", accent: "#3b6ff0" },
  { icon: Plus, key: "more", accent: "#8a8a93" },
];

/** 把 #rrggbb 强调色淡化成 10% 透明底色，做图标胶囊的底 */
function tint(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, .1)`;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const headingReveal = {
  initial: { opacity: 0, y: 32, filter: "blur(12px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.8, ease: EASE },
};

/** 十六张卡逐张浮现：一次入场，不再有切组重播 */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/**
 * 场景带顺序：双栏 → 主题 → PDF → 导图 → 画布，黑白交替；每行一种构图与介绍排版：
 * 图左文右（白）→ 文左图右（黑）→ 图左文右（白）→ 图左文右（黑）→ 上图下文居中（白）。
 * key 为 "themes" 的行不渲染整窗截图，而是渲染主题样张扇面 + themes.* 文案（原 PortalThemes 栏）。
 */
const SHOT_BANDS = [
  { key: "dual", band: "bandLight", row: "rowSplit", intro: "introBase" },
  { key: "themes", band: "bandDark", row: "rowSplitReverse", intro: "introRuleDark" },
  { key: "pdf", band: "bandLight", row: "rowSplit", intro: "introRuleLight" },
  { key: "mindmap", band: "bandDark", row: "rowSplit", intro: "introBase" },
  { key: "canvas", band: "bandLight", row: "rowStacked", intro: "introCenter" },
] as const;

// SHOT_BANDS 的 key → SHOTS 数据查找表。（文件顶部 Map 已被 lucide 图标占用，用 Record 而非 Map）
const SHOT_BY_KEY = SHOTS.reduce(
  (acc, shot) => ({ ...acc, [shot.key]: shot }),
  {} as Record<ShotKey, (typeof SHOTS)[number]>,
);

/**
 * 截图逐行浮现：自下而上淡入。
 * 触发挂在每行自己身上（不是整块列表）——否则列表顶部刚露头就整批播完，
 * 等滚到跟前动画已经结束，看起来就像「没有动画」。
 * band 是全宽色带，不做 scale：缩小会出现两侧露底。
 */
const shotReveal = {
  initial: { opacity: 0, y: 56 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.95, ease: EASE },
};

/** 停顿更久的标点：写到这里换口气，打字机才不像机器。 */
const PAUSE_AFTER = new Set(["，", "。", "、", "；", "：", "——", "！", "？", ",", ".", ";", ":", "!", "?"]);

/**
 * 打字机：逐字显示主张文案，标点处多停一拍，收尾后光标淡出。
 * 整段原文始终以 srOnly 形式留在无障碍树里；减少动效偏好下直接整句呈现。
 */
function Typewriter({ text }: { text: string }) {
  const reduced = useReducedMotion();
  // 按码点切分，避免把 emoji 或组合字符劈成半个
  const chars = useMemo(() => Array.from(text), [text]);
  const [typed, setTyped] = useState(0);
  const done = typed >= chars.length;

  useEffect(() => {
    if (reduced) {
      setTyped(chars.length);
      return;
    }
    setTyped(0);
    // 总时长控制在 2 秒上下：短句慢一点有书写感，长句快一点不让人干等。
    const speed = Math.min(54, Math.max(15, Math.round(2000 / chars.length)));
    let index = 0;
    let timer = 0;
    const step = () => {
      index += 1;
      setTyped(index);
      if (index >= chars.length) return;
      timer = window.setTimeout(step, PAUSE_AFTER.has(chars[index - 1]) ? 220 : speed);
    };
    const start = window.setTimeout(step, 360);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(timer);
    };
  }, [chars, reduced]);

  return (
    <span className={styles.typedLine} data-done={done ? "true" : "false"}>
      <span aria-hidden="true">{chars.slice(0, typed).join("")}</span>
      <span className={styles.caret} aria-hidden="true" />
      <span className={styles.srOnly}>{text}</span>
    </span>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function PortalFeatures() {
  const { t } = useTranslation("portal");
  const desc = t("features.hero.desc");

  return (
    <section className={styles.section} id="features">
      {/* 第一屏：产品主张 + 整窗截图，正好占满一屏 */}
      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <motion.h1
            className={styles.heroTitle}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {t("features.hero.sloganLead")}
            <em>{t("features.hero.sloganEm")}</em>
          </motion.h1>
          <motion.p
            className={styles.heroDesc}
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            {/* 隐形副本撑住整段文字的行高，打字过程中版面不上下跳 */}
            <span className={styles.ghost} aria-hidden="true">
              {desc}
            </span>
            <Typewriter text={desc} />
          </motion.p>
          {/* 主张副标语下的三枚小字提示：小号灰字 + 主色方点轻点，只做原则提示行，不与主 CTA 抢视线 */}
          <p className={styles.heroBadges}>
            {t("features.hero.badges")
              .split("·")
              .map((badge) => badge.trim())
              .filter(Boolean)
              .map((badge, index) => (
                <motion.span
                  key={badge}
                  className={styles.heroBadge}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 + index * 0.08, ease: EASE }}
                >
                  <span className={styles.heroBadgeDot} aria-hidden="true" />
                  {badge}
                </motion.span>
              ))}
          </p>
          <motion.a
            href="#download"
            className={styles.heroCta}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            onClick={(e) => {
              e.preventDefault();
              scrollToId("download");
            }}
          >
            {t("cta.startExperience")}
            <ArrowRight size={15} />
          </motion.a>
        </div>
        <motion.div
          className={styles.heroStage}
          initial={{ opacity: 0, y: 40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.18, ease: EASE }}
        >
          <HeroStage
            alt={t("features.hero.alt")}
            altMobile={t("features.hero.altMobile")}
            playLabel={t("features.hero.playLabel")}
            pauseLabel={t("features.hero.pauseLabel")}
            replayLabel={t("features.hero.replayLabel")}
            fullscreen={t("features.video.fullscreen")}
            exitFullscreen={t("features.video.exitFullscreen")}
          />
        </motion.div>
        {/* 首屏底部滚动提示：截图下沿预留的 48px 空隙正好容纳它 */}
        <motion.a
          href="#capabilities"
          className={styles.heroScroll}
          aria-label={t("features.hero.scrollHint")}
          title={t("features.hero.scrollHint")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          onClick={(e) => {
            e.preventDefault();
            scrollToId("capabilities");
          }}
        >
          <ChevronDown size={19} />
        </motion.a>
      </div>

      {/* 第二项：能力总览——十六格全部平铺，不做标签切换，一屏看完 */}
      <div className={styles.gridHead} id="capabilities">
        <div className={styles.gridTop}>
          <motion.div className={styles.gridHeading} {...headingReveal}>
            <h2 className={styles.gridTitle}>{t("features.title")}</h2>
            <BrushDivider />
            <p className={styles.gridSubtitle}>{t("features.subtitle")}</p>
          </motion.div>
        </div>
        <motion.div
          className={styles.capabilityGrid}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {CAPABILITIES.map((capability) => {
            const Icon = capability.icon;
            return (
              <motion.article key={capability.key} className={styles.capabilityCard} variants={item}>
                <div className={styles.capabilityHead}>
                  <span
                    className={styles.capabilityIcon}
                    style={{ color: capability.accent, background: tint(capability.accent) }}
                  >
                    <Icon size={15} strokeWidth={1.9} />
                  </span>
                  <h3>{t(`features.caps.${capability.key}.title`)}</h3>
                </div>
                <p>{t(`features.caps.${capability.key}.desc`)}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* 第三项：产品场景，不设区块标题；五条全宽色带（双栏 → 主题 → PDF → 导图 → 画布）黑白交替，滚动时逐行浮现 */}
      <div className={styles.shotsBand}>
        {SHOT_BANDS.map((variant) => {
          if (variant.key === "dual") {
            return (
              <motion.figure key="dual" className={`${styles.shotBand} ${styles[variant.band]}`} {...shotReveal}>
                <div className={`${styles.shotRow} ${styles[variant.row]}`}>
                  <ClipPlayer
                    play={t("features.shots.dual.play")}
                    pause={t("features.shots.dual.pause")}
                    fullscreen={t("features.video.fullscreen")}
                    exitFullscreen={t("features.video.exitFullscreen")}
                  />
                  <figcaption className={`${styles.shotIntro} ${styles[variant.intro]}`}>
                    <h3>{t("features.shots.dual.title")}</h3>
                    <p>{t("features.shots.dual.desc")}</p>
                  </figcaption>
                </div>
              </motion.figure>
            );
          }
          if (variant.key === "themes") {
            return (
              <motion.figure key="themes" id="themes" className={`${styles.shotBand} ${styles[variant.band]}`} {...shotReveal}>
                <div className={`${styles.shotRow} ${styles[variant.row]}`}>
                  <span className={styles.themeFan}>
                    {FAN_THEMES.map((theme, idx) => (
                      <div key={theme.id} className={`${styles.themeSheet} ${styles[`themeSheet${idx}`] ?? ""}`}>
                        <img
                          className={styles.themePreview}
                          src={`${import.meta.env.BASE_URL}portal/themes/${theme.id}.webp`}
                          alt={t("themes.previewTitle", { name: theme.name })}
                          width={1260}
                          height={1680}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    ))}
                  </span>
                  <figcaption className={`${styles.shotIntro} ${styles[variant.intro]}`}>
                    <h3>
                      {t("themes.titleLead")}
                      <em>{t("themes.titleEm")}</em>
                    </h3>
                    <p>{t("themes.desc")}</p>
                    <p className={styles.shotNote}>{t("themes.aiNote")}</p>
                  </figcaption>
                </div>
              </motion.figure>
            );
          }
          const shot = SHOT_BY_KEY[variant.key];
          return (
            <motion.figure
              key={shot.key}
              className={`${styles.shotBand} ${styles[variant.band]}`}
              {...shotReveal}
            >
              <div className={`${styles.shotRow} ${styles[variant.row]}`}>
                <span className={styles.shotFrame}>
                  <img
                    src={shot.src}
                    alt={t(`features.shots.${shot.key}.alt`)}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <figcaption className={`${styles.shotIntro} ${styles[variant.intro]}`}>
                  <h3>{t(`features.shots.${shot.key}.title`)}</h3>
                  <p>{t(`features.shots.${shot.key}.desc`)}</p>
                </figcaption>
              </div>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
