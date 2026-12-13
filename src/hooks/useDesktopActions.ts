import { useCallback } from "react";
import { useSetRecoilState } from "recoil";
import {
  currentAlert,
  currentProgram,
  programStatus,
  windowOrder,
} from "../store/useProgramStatus";
import type { AlertIcon } from "../store/useProgramStatus";
import { contact, programs, system, works } from "../constants/desktopData";

const DEFAULT_SIZE = { width: 840, height: 600 };

interface DesktopItem {
  ID: string;
  NAME: string;
  SIZE?: { width: number; height: number };
  LINK?: string;
}

const findDesktopItem = (id: string): DesktopItem | undefined =>
  [
    ...Object.values(programs),
    ...Object.values(contact),
    ...Object.values(works),
    ...Object.values(system),
  ].find((item) => item.ID === id);

function useDesktopActions() {
  const setProgramArr = useSetRecoilState(programStatus);
  const setActiveProgram = useSetRecoilState(currentProgram);
  const setActiveAlert = useSetRecoilState(currentAlert);
  const setWindowOrder = useSetRecoilState(windowOrder);

  // 프로그램 ID로 창을 열거나, 이미 열려 있으면 앞으로 가져온다.
  // 링크 타입은 새 탭으로 연다. 찾지 못하면 false.
  const openProgram = useCallback(
    (id: string) => {
      const item = findDesktopItem(id);
      if (!item) return false;

      if (item.LINK) {
        window.open(item.LINK, "_blank");
        return true;
      }

      setProgramArr((prev) =>
        prev.some((prog) => prog.program === id)
          ? prev
          : [
              ...prev,
              { program: id, name: item.NAME, initialSize: item.SIZE ?? DEFAULT_SIZE },
            ]
      );
      setActiveProgram(id);
      document.querySelector(`#${id}App`)?.classList.remove("minimized");
      return true;
    },
    [setProgramArr, setActiveProgram]
  );

  const showAlert = useCallback(
    (id: string, name: string, description: string, icon?: AlertIcon) => {
      setActiveAlert((prev) =>
        prev.some((alert) => alert.id === id)
          ? prev
          : [...prev, { id, name, description, icon }]
      );
    },
    [setActiveAlert]
  );

  const resetDesktop = useCallback(() => {
    setProgramArr([]);
    setActiveAlert([]);
    setActiveProgram("");
    setWindowOrder([]);
  }, [setProgramArr, setActiveAlert, setActiveProgram, setWindowOrder]);

  return { openProgram, showAlert, resetDesktop };
}

export default useDesktopActions;
