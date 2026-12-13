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

// 같은 아이콘을 너무 빠르게 누르면 뜨는 블루스크린
export const blueScreenState = atom<boolean>({
  key: 'blueScreen',
  default: false,
});

export interface ScreenSaverSetting {
  type: 'none' | 'starfield';
  // 입력이 없을 때 실행되기까지의 분
  wait: number;
}

export const SCREEN_SAVER_KEY = 'girgirOS.screenSaver';

const loadScreenSaver = (): ScreenSaverSetting => {
  try {
    const saved = JSON.parse(localStorage.getItem(SCREEN_SAVER_KEY) || 'null');
    if (saved?.type && saved?.wait) return saved;
  } catch {
    // 저장값이 깨졌으면 기본값으로
  }
  return { type: 'starfield', wait: 2 };
};

export const screenSaverSettingState = atom<ScreenSaverSetting>({
  key: 'screenSaverSetting',
  default: loadScreenSaver(),
});

// 화면 보호기가 지금 실행 중인지 (대기 시간이 지났거나 Preview 를 눌렀을 때)
export const screenSaverActiveState = atom<boolean>({
  key: 'screenSaverActive',
  default: false,
});
