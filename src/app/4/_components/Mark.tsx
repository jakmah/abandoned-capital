import type { CSSProperties } from "react";

// The web mark sits at x 177–340, y 158–244 inside public/logo-light.png (510×489).
// It is used as a mask so the mark takes the current text colour.
const SRC = { w: 510, h: 489, x: 177, y: 158, mw: 163, mh: 86 };

export default function Mark({
  width = 56,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  const k = width / SRC.mw;
  const mask = {
    maskImage: "url(/logo-light.png)",
    maskRepeat: "no-repeat",
    maskSize: `${SRC.w * k}px ${SRC.h * k}px`,
    maskPosition: `${-SRC.x * k}px ${-SRC.y * k}px`,
  };
  const style: CSSProperties = {
    display: "inline-block",
    flex: "none",
    width,
    height: SRC.mh * k,
    backgroundColor: "currentColor",
    ...mask,
    WebkitMaskImage: mask.maskImage,
    WebkitMaskRepeat: mask.maskRepeat,
    WebkitMaskSize: mask.maskSize,
    WebkitMaskPosition: mask.maskPosition,
  };
  return <span role="img" aria-label="Abandoned Capital" className={className} style={style} />;
}
