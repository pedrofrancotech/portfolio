import { Fragment } from "react";
import { hero } from "@/content/profile";

function MarqueeGroup() {
  return (
    <div className="marquee-group">
      {hero.marquee.map((item) => (
        <Fragment key={item}>
          <span className="marquee-item">{item}</span>
          <span className="marquee-star" aria-hidden="true">
            ✳
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  );
}
