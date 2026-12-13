import desktopBg from "../assets/images/common/desktopBg.jpg";

export type WallpaperDisplay = "center" | "tile" | "stretch";

export interface Wallpaper {
  ID: string;
  NAME: string;
  // 이미지 배경만 Display(가운데/바둑판/늘이기) 설정을 쓴다. 패턴은 항상 바둑판.
  IMAGE?: string;
  BACKGROUND?: string;
}

export const DESKTOP_COLOR = "#008080";

// 98 처럼 (None) 이 맨 위, 나머지는 이름순
export const wallpapers: Wallpaper[] = [
  { ID: "none", NAME: "(None)" },
  {
    ID: "checker",
    NAME: "Checker",
    BACKGROUND: `repeating-conic-gradient(#007070 0 25%, ${DESKTOP_COLOR} 0 50%) 0 0 / 16px 16px`,
  },
  {
    ID: "dots",
    NAME: "Dots",
    BACKGROUND: `radial-gradient(#33a3a3 1.5px, transparent 2px) 0 0 / 12px 12px, ${DESKTOP_COLOR}`,
  },
  { ID: "girgirSky", NAME: "Girgir Sky", IMAGE: desktopBg },
  {
    ID: "stripes",
    NAME: "Stripes",
    BACKGROUND: `repeating-linear-gradient(45deg, #007373 0 4px, ${DESKTOP_COLOR} 4px 12px)`,
  },
];

export const findWallpaper = (id: string) =>
  wallpapers.find((wallpaper) => wallpaper.ID === id) ?? wallpapers[0];

// 바탕화면(과 미리보기)에 그대로 넣을 background 값
export const getWallpaperBackground = (id: string, display: WallpaperDisplay) => {
  const wallpaper = findWallpaper(id);

  if (wallpaper.IMAGE) {
    const layout = {
      center: "center / auto no-repeat",
      tile: "0 0 / auto repeat",
      stretch: "center / cover no-repeat",
    }[display];
    return `url("${wallpaper.IMAGE}") ${layout}, ${DESKTOP_COLOR}`;
  }

  return wallpaper.BACKGROUND ?? DESKTOP_COLOR;
};
