import Image from "next/image";

const LOGOS = {
  outline: { src: "/creatune/c-outline.png", width: 1265, height: 1580 },
  icon: { src: "/creatune/c-icon.png", width: 1279, height: 1617 },
  light: { src: "/creatune/wordmark-light.png", width: 2786, height: 1617 },
  dark: { src: "/creatune/wordmark-dark.png", width: 2734, height: 1580 },
};

export function Logo({ name, alt = "", sizes = "200px", className }) {
  return <Image {...LOGOS[name]} alt={alt} sizes={sizes} className={className} />;
}
