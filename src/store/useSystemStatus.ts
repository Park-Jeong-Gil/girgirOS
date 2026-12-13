import { atom } from 'recoil'

export const systemState = atom<string>({
  key: 'systemState', 
  default: 'booting',
});

export const soundState = atom<boolean>({
  key: 'soundActive', 
  default: false,
});

// 종료 대화상자에서 고른 동작. ShutDown 화면이 이 값을 보고 다음 단계를 정한다.
export const shutDownMode = atom<'shutdown' | 'restart'>({
  key: 'shutDownMode',
  default: 'shutdown',
});

export interface WallpaperSetting {
  id: string;
  display: 'center' | 'tile' | 'stretch';
}

export const WALLPAPER_KEY = 'girgirOS.wallpaper';

const loadWallpaper = (): WallpaperSetting => {
  try {
    const saved = JSON.parse(localStorage.getItem(WALLPAPER_KEY) || 'null');
    if (saved?.id && saved?.display) return saved;
  } catch {
    // 저장값이 깨졌으면 기본값으로
  }
  return { id: 'none', display: 'stretch' };
};

// 바탕화면 배경. Display Properties 에서 바꾸고 localStorage 에 저장한다.
export const wallpaperState = atom<WallpaperSetting>({
  key: 'wallpaper',
  default: loadWallpaper(),
});
