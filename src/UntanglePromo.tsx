import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 39 * VIDEO_FPS;
const BGM_LOOP_FRAMES = Math.floor(23.919979 * VIDEO_FPS);

const colors = {
  ink: "#1d1d1f",
  muted: "#64748b",
  paper: "#fbfcfb",
  panel: "rgba(255,255,255,0.78)",
  panelSolid: "#ffffff",
  line: "#cbd5e1",
  lineSoft: "#e5e7eb",
  green: "#2fd6a3",
  greenSoft: "#eefdf8",
  blue: "#5ac8fa",
  blueSoft: "#f1f8ff",
  amber: "#ffb340",
  amberSoft: "#fff8e7",
  red: "#ff453a",
  redSoft: "#fff1f2",
  graySoft: "#f7f8fb",
};

const fontStack =
  '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif';

const titleStyle: React.CSSProperties = {
  fontFamily: fontStack,
  color: colors.ink,
  fontSize: 82,
  lineHeight: 0.98,
  fontWeight: 760,
  letterSpacing: 0,
};

const labelStyle: React.CSSProperties = {
  fontFamily: fontStack,
  color: colors.muted,
  fontSize: 24,
  lineHeight: 1.15,
  fontWeight: 700,
  letterSpacing: 0,
  textTransform: "uppercase",
};

const ease = {easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const fade = (frame: number, duration: number) => {
  const fadeIn = interpolate(frame, [0, 16], [0, 1], ease);
  const fadeOut = interpolate(frame, [duration - 18, duration], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(fadeIn, fadeOut);
};

const rise = (frame: number, distance = 28) =>
  interpolate(frame, [0, 24], [distance, 0], ease);

const BgmTrack = () => {
  const frame = useCurrentFrame();
  const intro = interpolate(frame, [0, VIDEO_FPS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outro = interpolate(
    frame,
    [VIDEO_DURATION_FRAMES - 2 * VIDEO_FPS, VIDEO_DURATION_FRAMES],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const volume = 0.22 * Math.min(intro, outro);
  const src = staticFile("audio/untangle-bgm-clean.mp3");

  return (
    <>
      <Audio src={src} volume={volume} />
      <Sequence from={BGM_LOOP_FRAMES} layout="none">
        <Audio src={src} volume={volume} />
      </Sequence>
    </>
  );
};

const DotBackground = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundColor: colors.paper,
      backgroundImage:
        "radial-gradient(circle, rgba(125,211,252,0.12) 1.6px, transparent 1.7px), radial-gradient(circle, rgba(52,211,153,0.10) 1.6px, transparent 1.7px), radial-gradient(circle, rgba(148,163,184,0.07) 1.3px, transparent 1.4px)",
      backgroundPosition: "10px 10px, 34px 8px, 55px 20px",
      backgroundSize: "64px 64px",
    }}
  />
);

const Brand = () => (
  <div
    style={{
      position: "absolute",
      top: 42,
      left: 56,
      display: "flex",
      alignItems: "center",
      gap: 14,
      fontFamily: fontStack,
      color: colors.ink,
      fontSize: 26,
      fontWeight: 760,
    }}
  >
    <div
      style={{
        width: 26,
        height: 26,
        border: `3px solid ${colors.green}`,
        borderRadius: 7,
        transform: "rotate(45deg)",
        background: colors.greenSoft,
      }}
    />
    Untangle
  </div>
);

const SceneShell: React.FC<{duration: number; children: React.ReactNode}> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{opacity: fade(frame, duration), overflow: "hidden"}}>
      <DotBackground />
      <Brand />
      {children}
    </AbsoluteFill>
  );
};

const Pill: React.FC<{
  children: React.ReactNode;
  tone?: "green" | "blue" | "amber" | "red" | "gray";
  style?: React.CSSProperties;
}> = ({children, tone = "gray", style}) => {
  const palette = {
    green: [colors.greenSoft, colors.green, "#0b3b2e"],
    blue: [colors.blueSoft, colors.blue, "#123a5f"],
    amber: [colors.amberSoft, colors.amber, "#5c3b00"],
    red: [colors.redSoft, colors.red, "#6b1010"],
    gray: [colors.graySoft, colors.line, colors.ink],
  }[tone];

  return (
    <div
      style={{
        border: `2px solid ${palette[1]}`,
        background: palette[0],
        color: palette[2],
        borderRadius: 999,
        padding: "12px 20px",
        fontFamily: fontStack,
        fontSize: 25,
        lineHeight: 1,
        fontWeight: 760,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const TextWall = () => {
  const frame = useCurrentFrame();
  const rows = [
    "The feature is mostly complete, except for validation, rollout, ownership, edge cases...",
    "The module interacts with a service that depends on an adapter that wraps a provider...",
    "The latest status is nuanced. The bottleneck depends on which thread you mean...",
    "Industry chain analysis requires mapping demand, supply, margins, capex, and risk...",
    "This paragraph continues because apparently entropy won the sprint.",
    "Somewhere in here is the answer. Your scroll wheel has resigned.",
  ];

  return (
    <div
      style={{
        position: "absolute",
        right: 72,
        top: 126,
        width: 790,
        height: 760,
        borderRadius: 26,
        border: `2px solid ${colors.lineSoft}`,
        background: "rgba(255,255,255,0.62)",
        overflow: "hidden",
        boxShadow: "0 24px 70px rgba(15,23,42,0.05)",
      }}
    >
      {Array.from({length: 22}).map((_, index) => {
        const y = (index * 68 + frame * 3.2) % 1540;
        const opacity = interpolate(y, [0, 90, 700, 820], [0, 0.85, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: 32,
              right: 32,
              top: y - 90,
              height: 46,
              borderRadius: 11,
              background:
                index % 5 === 0 ? colors.redSoft : "rgba(247,248,251,0.92)",
              color: colors.muted,
              opacity,
              fontFamily: fontStack,
              fontSize: 22,
              lineHeight: "46px",
              padding: "0 18px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {rows[index % rows.length]}
          </div>
        );
      })}
    </div>
  );
};

const IntroScene = () => {
  const frame = useCurrentFrame();
  const prompt = spring({frame: frame - 34, fps: VIDEO_FPS, config: {damping: 200}});

  return (
    <SceneShell duration={5 * VIDEO_FPS}>
      <TextWall />
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 230 + rise(frame, 36),
          width: 900,
          ...titleStyle,
        }}
      >
        AI output got huge.
        <br />
        Human attention did not.
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 545,
          transform: `scale(${prompt})`,
          transformOrigin: "left center",
        }}
      >
        <Pill tone="red">Your scroll wheel has resigned.</Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 120,
          width: 720,
          padding: "28px 32px",
          borderRadius: 20,
          background: colors.panel,
          border: `2px solid ${colors.lineSoft}`,
          fontFamily: fontStack,
          color: colors.ink,
          fontSize: 34,
          lineHeight: 1.22,
          fontWeight: 700,
          boxShadow: "0 24px 70px rgba(15,23,42,0.07)",
        }}
      >
        "What's our latest status and bottleneck?
        <br />
        Answer concisely."
      </div>
    </SceneShell>
  );
};

const StageCard: React.FC<{
  x: number;
  y: number;
  title: string;
  body: string;
  tone?: "green" | "blue" | "amber" | "gray";
  delay?: number;
}> = ({x, y, title, body, tone = "gray", delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const show = spring({frame: frame - delay, fps, config: {damping: 200}});
  const palette = {
    green: [colors.greenSoft, colors.green, "#0b3b2e"],
    blue: [colors.blueSoft, colors.blue, "#123a5f"],
    amber: [colors.amberSoft, colors.amber, "#5c3b00"],
    gray: [colors.graySoft, colors.line, colors.ink],
  }[tone];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 290,
        minHeight: 132,
        borderRadius: 0,
        border: `3px solid ${palette[1]}`,
        background: palette[0],
        padding: "23px 24px",
        fontFamily: fontStack,
        color: palette[2],
        opacity: show,
        transform: `translateY(${interpolate(show, [0, 1], [20, 0])}px)`,
        boxShadow: "0 18px 46px rgba(15,23,42,0.04)",
      }}
    >
      <div style={{fontSize: 28, fontWeight: 780, marginBottom: 11}}>{title}</div>
      <div style={{fontSize: 21, lineHeight: 1.25, fontWeight: 520}}>{body}</div>
    </div>
  );
};

const Edge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay?: number;
  color?: string;
}> = ({x1, y1, x2, y2, delay = 0, color = colors.line}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [delay, delay + 26], [0, 1], ease);
  const tx = x1 + (x2 - x1) * t;
  const ty = y1 + (y2 - y1) * t;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{position: "absolute", inset: 0, overflow: "visible"}}
    >
      <defs>
        <marker id={`arrow-${color.replace("#", "")}`} markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={tx}
        y2={ty}
        stroke={color}
        strokeWidth={4}
        markerEnd={t > 0.95 ? `url(#arrow-${color.replace("#", "")})` : undefined}
      />
    </svg>
  );
};

const SourceTruthScene = () => {
  const frame = useCurrentFrame();

  return (
    <SceneShell duration={6 * VIDEO_FPS}>
      <div style={{position: "absolute", left: 92, top: 160, width: 840}}>
        <div style={labelStyle}>The workflow</div>
        <div style={{...titleStyle, marginTop: 22, fontSize: 72}}>
          AI writes one thing:
          <br />
          the Mermaid.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 120,
          width: 760,
          fontFamily: fontStack,
          color: colors.muted,
          fontSize: 34,
          lineHeight: 1.25,
          fontWeight: 620,
        }}
      >
        HTML, SVG, and PNG are fixed render targets.
        <br />
        Div soup is not a strategy.
      </div>

      <Edge x1={870} y1={520} x2={1075} y2={520} delay={18} color={colors.green} />
      <Edge x1={1365} y1={520} x2={1560} y2={395} delay={58} />
      <Edge x1={1365} y1={585} x2={1560} y2={710} delay={70} />
      <StageCard x={595} y={444} title="AI agent" body="Codex / Claude / other" tone="blue" delay={4} />
      <StageCard x={1075} y={426} title="Mermaid" body="source of truth" tone="green" delay={30} />
      <StageCard x={1560} y={325} title="HTML viewer" body="derived preview" tone="gray" delay={68} />
      <StageCard x={1560} y={650} title="SVG / PNG" body="derived exports" tone="amber" delay={82} />
      <div
        style={{
          position: "absolute",
          right: 112,
          top: 142,
          opacity: interpolate(frame, [92, 118], [0, 1], ease),
        }}
      >
        <Pill tone="green">Mermaid is the source of truth.</Pill>
      </div>
    </SceneShell>
  );
};

type DemoCase = {
  asset: string;
  label: string;
  title: string;
  copy: string;
  scale: number;
  x: number;
  y: number;
  zoomOut?: {
    startScale: number;
    endScale: number;
    startX: number;
    endX: number;
    startY: number;
    endY: number;
  };
};

const demoCases: DemoCase[] = [
  {
    asset: "real-cases/purrview-camera-alert-pipeline.svg",
    label: "Feature flow",
    title: "Camera → alert pipeline",
    copy: "Status, filters, storage, user surface. One map.",
    scale: 1.25,
    x: 0,
    y: -8,
  },
  {
    asset: "real-cases/stayyoungclub-health-modules.svg",
    label: "Complex module",
    title: "StayYoungClub",
    copy: "Feature surface and critical code modules together.",
    scale: 1.18,
    x: 0,
    y: 0,
  },
  {
    asset: "real-cases/hermes-agent-codebase.svg",
    label: "Full codebase",
    title: "Hermes agent",
    copy: "Entry points, tool loop, providers, plugins, storage.",
    scale: 2.05,
    x: 0,
    y: 10,
    zoomOut: {
      startScale: 2.05,
      endScale: 1.04,
      startX: 0,
      endX: 0,
      startY: 10,
      endY: 0,
    },
  },
  {
    asset: "real-cases/optical-800g-1p6t-bottlenecks.svg",
    label: "Industry chain",
    title: "800G / 1.6T optics",
    copy: "Drivers, constraints, evidence, risks. Not just vibes.",
    scale: 1.32,
    x: 0,
    y: -4,
  },
];

const DemoShowcaseScene = () => {
  const frame = useCurrentFrame();
  const segment = 105;
  const active = Math.min(demoCases.length - 1, Math.floor(frame / segment));
  const local = frame - active * segment;
  const current = demoCases[active];
  const enter = spring({frame: local, fps: VIDEO_FPS, config: {damping: 200}});
  const zoomProgress = interpolate(local, [18, 98], [0, 1], ease);
  const imageScale = current.zoomOut
    ? interpolate(
        zoomProgress,
        [0, 1],
        [current.zoomOut.startScale, current.zoomOut.endScale],
        ease,
      )
    : current.scale;
  const imageX = current.zoomOut
    ? interpolate(zoomProgress, [0, 1], [current.zoomOut.startX, current.zoomOut.endX], ease)
    : current.x;
  const imageY = current.zoomOut
    ? interpolate(zoomProgress, [0, 1], [current.zoomOut.startY, current.zoomOut.endY], ease)
    : current.y;

  return (
    <SceneShell duration={14 * VIDEO_FPS}>
      <div style={{position: "absolute", left: 84, top: 142, width: 700}}>
        <div style={labelStyle}>{current.label}</div>
        <div
          style={{
            ...titleStyle,
            marginTop: 20,
            fontSize: 70,
            lineHeight: 1.02,
            transform: `translateY(${rise(local, 26)}px)`,
          }}
        >
          {current.title}
        </div>
        <div
          style={{
            marginTop: 30,
            width: 560,
            fontFamily: fontStack,
            color: colors.muted,
            fontSize: 34,
            lineHeight: 1.24,
            fontWeight: 620,
          }}
        >
          {current.copy}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 102,
          display: "grid",
          gridTemplateColumns: "repeat(4, 118px)",
          gap: 14,
        }}
      >
        {demoCases.map((item, index) => (
          <div
            key={item.title}
            style={{
              height: 9,
              borderRadius: 999,
              background: index <= active ? colors.green : colors.lineSoft,
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          right: 70,
          top: 88,
          width: 1050,
          height: 900,
          borderRadius: 28,
          background: "rgba(255,255,255,0.72)",
          border: `2px solid ${colors.lineSoft}`,
          boxShadow: "0 28px 80px rgba(15,23,42,0.07)",
          overflow: "hidden",
          opacity: enter,
          transform: `scale(${interpolate(enter, [0, 1], [0.965, 1])})`,
          transformOrigin: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 54,
            zIndex: 2,
            borderBottom: `1px solid ${colors.lineSoft}`,
            background: "rgba(255,255,255,0.62)",
          }}
        >
          <div style={{position: "absolute", left: 24, top: 18, display: "flex", gap: 8}}>
            {[colors.red, colors.amber, colors.green].map((c) => (
              <div key={c} style={{width: 13, height: 13, borderRadius: 999, background: c}} />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 15,
              fontFamily: fontStack,
              color: colors.muted,
              fontSize: 18,
              fontWeight: 640,
            }}
          >
            {current.asset.replace("real-cases/", "")}
          </div>
        </div>
        <Img
          src={staticFile(current.asset)}
          style={{
            position: "absolute",
            left: 52,
            top: 82,
            zIndex: 1,
            width: 946,
            height: 780,
            objectFit: "contain",
            transform: `translate(${imageX}px, ${imageY}px) scale(${imageScale})`,
            transformOrigin: "center",
          }}
        />
        {current.zoomOut ? (
          <div
            style={{
              position: "absolute",
              right: 26,
              bottom: 22,
              zIndex: 3,
              fontFamily: fontStack,
              color: colors.muted,
              fontSize: 18,
              fontWeight: 700,
              padding: "8px 12px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.72)",
              border: `1px solid ${colors.lineSoft}`,
              opacity: interpolate(local, [20, 36, 92, 104], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            zooming out to codebase complexity
          </div>
        ) : null}
      </div>
    </SceneShell>
  );
};

const TokenScene = () => {
  const frame = useCurrentFrame();
  const htmlWidth = interpolate(frame, [24, 84], [0, 1], ease);
  const mmdWidth = interpolate(frame, [56, 102], [0, 1], ease);

  return (
    <SceneShell duration={8 * VIDEO_FPS}>
      <div style={{position: "absolute", left: 92, top: 138, width: 1180}}>
        <div style={labelStyle}>Token surface</div>
        <div style={{...titleStyle, marginTop: 22, fontSize: 70}}>
          Mermaid is smaller because HTML is not the job.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 132,
          top: 410,
          width: 1490,
          height: 92,
          borderRadius: 14,
          background: colors.graySoft,
          border: `2px solid ${colors.lineSoft}`,
          overflow: "hidden",
        }}
      >
        <div style={{width: `${htmlWidth * 100}%`, height: "100%", background: colors.redSoft, borderRight: `5px solid ${colors.red}`}} />
        <BarLabel label="Custom HTML + CSS + JS + graph content" color={colors.red} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 132,
          top: 590,
          width: 1490,
          height: 92,
          borderRadius: 14,
          background: colors.graySoft,
          border: `2px solid ${colors.lineSoft}`,
          overflow: "hidden",
        }}
      >
        <div style={{width: `${mmdWidth * 14}%`, height: "100%", background: colors.greenSoft, borderRight: `5px solid ${colors.green}`}} />
        <BarLabel label="Mermaid: nodes + edges + classDefs" color={colors.green} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 132,
          bottom: 126,
          width: 1050,
          fontFamily: fontStack,
          color: colors.ink,
          fontSize: 42,
          lineHeight: 1.18,
          fontWeight: 740,
        }}
      >
        Often about an order of magnitude less authoring surface.
        <br />
        <span style={{color: colors.muted, fontSize: 31, fontWeight: 620}}>
          Not a benchmark. A very useful rule of thumb.
        </span>
      </div>
      <div style={{position: "absolute", right: 116, bottom: 138}}>
        <Pill tone="amber">Less prompt budget burned on div cosplay.</Pill>
      </div>
    </SceneShell>
  );
};

const BarLabel: React.FC<{label: string; color: string}> = ({label, color}) => (
  <div
    style={{
      position: "absolute",
      left: 28,
      top: 25,
      fontFamily: fontStack,
      fontSize: 31,
      color,
      fontWeight: 780,
    }}
  >
    {label}
  </div>
);

const FinalScene = () => {
  const frame = useCurrentFrame();
  const logo = spring({frame: frame - 28, fps: VIDEO_FPS, config: {damping: 200}});

  return (
    <SceneShell duration={6 * VIDEO_FPS}>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 172,
          width: 760,
          ...titleStyle,
          fontSize: 83,
          transform: `translateY(${rise(frame, 34)}px)`,
        }}
      >
        Turn complex output
        <br />
        into one readable map.
      </div>

      <div
        style={{
          position: "absolute",
          right: 90,
          top: 118,
          width: 850,
          height: 720,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          opacity: interpolate(frame, [18, 48], [0, 1], ease),
        }}
      >
        {demoCases.map((item) => (
          <div
            key={item.asset}
            style={{
              borderRadius: 18,
              border: `2px solid ${colors.lineSoft}`,
              background: colors.panel,
              overflow: "hidden",
              boxShadow: "0 20px 50px rgba(15,23,42,0.05)",
            }}
          >
            <Img
              src={staticFile(item.asset)}
              style={{width: "100%", height: "100%", objectFit: "contain", padding: 18}}
            />
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 150,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: logo,
          transform: `scale(${interpolate(logo, [0, 1], [0.94, 1])})`,
          transformOrigin: "left center",
        }}
      >
        <div
          style={{
            width: 66,
            height: 66,
            border: `6px solid ${colors.green}`,
            borderRadius: 17,
            transform: "rotate(45deg)",
            background: colors.greenSoft,
          }}
        />
        <div style={{fontFamily: fontStack, color: colors.ink, fontSize: 76, fontWeight: 820}}>
          Untangle
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 102,
          bottom: 96,
          fontFamily: fontStack,
          color: colors.muted,
          fontSize: 32,
          fontWeight: 650,
        }}
      >
        For Codex, Claude, and other AI coding agents.
      </div>
    </SceneShell>
  );
};

export const UntanglePromo = () => {
  return (
    <AbsoluteFill style={{background: colors.paper}}>
      <BgmTrack />
      <Sequence from={0} durationInFrames={5 * VIDEO_FPS} premountFor={VIDEO_FPS}>
        <IntroScene />
      </Sequence>
      <Sequence from={5 * VIDEO_FPS} durationInFrames={6 * VIDEO_FPS} premountFor={VIDEO_FPS}>
        <SourceTruthScene />
      </Sequence>
      <Sequence from={11 * VIDEO_FPS} durationInFrames={14 * VIDEO_FPS} premountFor={VIDEO_FPS}>
        <DemoShowcaseScene />
      </Sequence>
      <Sequence from={25 * VIDEO_FPS} durationInFrames={8 * VIDEO_FPS} premountFor={VIDEO_FPS}>
        <TokenScene />
      </Sequence>
      <Sequence from={33 * VIDEO_FPS} durationInFrames={6 * VIDEO_FPS} premountFor={VIDEO_FPS}>
        <FinalScene />
      </Sequence>
    </AbsoluteFill>
  );
};
