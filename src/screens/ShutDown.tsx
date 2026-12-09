import { useEffect, useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { shutDownMode, systemState } from "../store/useSystemStatus";
import useDesktopActions from "../hooks/useDesktopActions";

// closing: 종료 스플래시 → safe: "이제 컴퓨터를 꺼도 안전합니다" → epilogue
type Phase = "closing" | "safe" | "epilogue";

const CLOSING_DURATION = 2500;
const SAFE_DURATION = 5000;

const ShutDown = () => {
  const setSystemStatus = useSetRecoilState(systemState);
  const mode = useRecoilValue(shutDownMode);
  const { resetDesktop } = useDesktopActions();
  const [phase, setPhase] = useState<Phase>("closing");

  useEffect(() => {
    resetDesktop();

    const timer = setTimeout(() => {
      if (mode === "restart") {
        setSystemStatus("booting");
      } else {
        setPhase("safe");
      }
    }, CLOSING_DURATION);

    return () => clearTimeout(timer);
  }, [mode, resetDesktop, setSystemStatus]);

  useEffect(() => {
    if (phase !== "safe") return;

    const showEpilogue = () => setPhase("epilogue");
    const timer = setTimeout(showEpilogue, SAFE_DURATION);
    window.addEventListener("keydown", showEpilogue);
    window.addEventListener("click", showEpilogue);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", showEpilogue);
      window.removeEventListener("click", showEpilogue);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "epilogue") return;

    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "Enter") setSystemStatus("booting");
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [phase, setSystemStatus]);

  if (phase === "closing") {
    return (
      <section className="shutDownSplash">
        <h1 className="blind">girgir portfolio</h1>
        <h2 className="windowLogo">
          <span className="blind">window logo</span>
        </h2>
        <p>Please wait while your computer shuts down.</p>
      </section>
    );
  }

  if (phase === "safe") {
    return (
      <section className="shutDownSafe">
        <h1 className="blind">girgir portfolio</h1>
        <p>
          It's now safe to turn off
          <br />
          your computer.
        </p>
      </section>
    );
  }

  return (
    <section className="shutDownScreen">
      <h1 className="blind">girgir portfolio</h1>
      <strong>Epilogue</strong>
      <p>이 화면까지 와주셨다는건 제 포트폴리오를 디테일하게 봐주셨다는 의미군요!</p>
      <p>만약 재밌게 봐주셨다면 저에게 작게나마 관심을 표현 해주시길,</p>
      <p>그리고 앞으로도 좋은 인연을 이어갈 수 있길 진심으로 바라봅니다!</p>
      <p>여기까지 제 포트폴리오를 봐주셔서 감사 드립니다.</p>
      <p>Press <button onClick={() => setSystemStatus("booting")}>&lt;Enter&gt;</button> Key to Continue... </p>
    </section>
  );
};

export default ShutDown;
