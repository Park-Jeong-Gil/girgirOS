import { atom } from 'recoil'

interface Program {
  program: string | null;
  name: string;
  initialSize:{
    width: number,
    height: number,
  }
}

export type AlertIcon = 'error' | 'info';

interface Alrert {
  id: string;
  name: string;
  description: string;
  icon?: AlertIcon;
}

export const programStatus = atom<Program[]>({
  key:'programArr',
  default: []
});

export const currentProgram = atom<string>({
  key:'activeProgram',
  default: ''
});

export const currentAlert = atom<Alrert[]>({
  key: 'activeAlert',
  default: []
});
// 창이 쌓이는 순서. 마지막 요소가 가장 위에 그려진다.
export const windowOrder = atom<string[]>({
  key: 'windowOrder',
  default: []
});
