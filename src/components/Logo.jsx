import logo from "../assets/stem-pe-logo.png";

const presets = {
  small: { w: 44, h: 53, img: 107.5, left: -31.5, top: -13.1, alt: "" },
  large: { w: 141, h: 150, img: 232.7, left: -46.6, top: -29.5, alt: "STEM.pe" },
};

export default function Logo({ size = "small" }) {
  const p = presets[size];
  return (
    <span className="relative block shrink-0 overflow-hidden in-data-[theme=light]:rounded-md in-data-[theme=light]:bg-[#0b1721]" style={{ width: p.w, height: p.h }}>
      <img className="absolute max-w-none" src={logo} alt={p.alt} style={{ width: p.img, height: p.img, left: p.left, top: p.top }} />
    </span>
  );
}
