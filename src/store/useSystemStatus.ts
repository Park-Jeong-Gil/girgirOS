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
