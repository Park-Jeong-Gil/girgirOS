import { useEffect } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import {
  blueScreenState,
  screenSaverActiveState,
  screenSaverSettingState,
} from "../store/useSystemStatus";
import Starfield from "./Starfield";

const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "wheel", "touchstart"] as const;

// 마우스가 이만큼은 움직여야 깨어난다. (실수로 살짝 닿은 정도는 무시)
const WAKE_DISTANCE = 6;

function ScreenSaver() {
  const setting = useRecoilValue(screenSaverSettingState);
  const blueScreen = useRecoilValue(blueScreenState);
  const [active, setActive] = useRecoilState(screenSaverActiveState);

  // 입력이 없는 시간이 대기 시간을 넘으면 실행한다.
  useEffect(() => {
    if (setting.type === "none" || active || blueScreen) return;

    const waitMs = setting.wait * 60_000;
    let timer = 0;

    // IE 창의 iframe 안에서 사이트를 보는 동안에는 입력 이벤트가 이 페이지로 오지 않으므로,
    // iframe 에 포커스가 있거나 탭이 백그라운드면 켜지 않고 다시 기다린다.
    const fire = () => {
      if (document.hidden || document.activeElement?.tagName === "IFRAME") {
        timer = window.setTimeout(fire, waitMs);
        return;
      }
      setActive(true);
    };
    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fire, waitMs);
    };
    reset();

    ACTIVITY_EVENTS.forEach((type) => window.addEventListener(type, reset, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      ACTIVITY_EVENTS.forEach((type) => window.removeEventListener(type, reset));
    };
  }, [setting, active, blueScreen, setActive]);

  // 실행 중에는 아무 입력이나 들어오면 해제한다.
  useEffect(() => {
    if (!active) return;

    let origin: { x: number; y: number } | null = null;
    const wake = () => setActive(false);
    const handleMove = (e: MouseEvent) => {
      origin ??= { x: e.clientX, y: e.clientY };
      if (Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > WAKE_DISTANCE) wake();
    };

    // Preview 버튼을 누른 그 클릭/키 입력으로 바로 꺼지지 않도록 다음 틱부터 듣는다.
    const timer = window.setTimeout(() => {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mousedown", wake);
      window.addEventListener("keydown", wake);
      window.addEventListener("wheel", wake);
      window.addEventListener("touchstart", wake);
    }, 300);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("touchstart", wake);
    };
  }, [active, setActive]);

  // 바탕화면을 벗어나면(종료 등) 상태를 초기화해서, 다음에 바탕화면이 뜰 때 바로 켜지지 않게 한다.
  useEffect(() => () => setActive(false), [setActive]);

  if (!active) return null;

  return (
    <div className="screenSaver" role="presentation">
      <Starfield />
    </div>
  );
}

export default ScreenSaver;
