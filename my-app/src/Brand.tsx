import React from "react";

export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="brand">
      <span className={light ? "brand-symbol auth-symbol" : "brand-symbol"} aria-hidden="true">
        <img src={light ? "/Assets/logo.png" : "/Assets/NovelNestLogo.png"} alt="" />
      </span>
      NovelNest
    </span>
  );
}
