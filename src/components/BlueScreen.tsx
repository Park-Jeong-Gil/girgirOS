import { useEffect } from "react";
import { useRecoilState } from "recoil";
import { blueScreenState } from "../store/useSystemStatus";

// 같은 아이콘을 너무 빠르게 연달아 누르면 뜨는 9x 스타일 블루스크린.
// 아무 키나 누르거나 클릭하면 바탕화면으로 돌아간다.
function BlueScreen() {
  const [visible, setVisible] = useRecoilState(blueScreenState);

  useEffect(() => {
    if (!visible) return;

    const dismiss = () => setVisible(false);
    // 블루스크린을 띄운 마지막 클릭으로 바로 닫히지 않도록 잠깐 기다린다.
    const timer = window.setTimeout(() => {
      window.addEventListener("keydown", dismiss);
      window.addEventListener("mousedown", dismiss);
    }, 500);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("mousedown", dismiss);
    };
  }, [visible, setVisible]);

  // 바탕화면을 벗어나면(종료 등) 상태를 초기화해서, 다음에 바탕화면이 뜰 때 바로 켜지지 않게 한다.
  useEffect(() => () => setVisible(false), [setVisible]);

  if (!visible) return null;

  return (
    <section className="blueScreen" role="alertdialog" aria-label="Fatal exception">
      <div className="blueScreenInner">
        <p className="blueScreenTitle">
          <span>GirgirOS</span>
        </p>
        <p>
          A fatal exception 0E has occurred at 0028:C0011E36 in VXD PORTFOLIO(01) +
          00010E36. The current application will be terminated.
        </p>
        <p>(아이콘을 너무 빠르게 누르셨어요. 그만큼 궁금하셨던 거죠?)</p>
        <ul>
          <li>Press any key to terminate the current application.</li>
          <li>
            Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved
            information in all applications.
          </li>
        </ul>
        <p className="blueScreenContinue">
          Press any key to continue <span className="blueScreenCursor">_</span>
        </p>
      </div>
    </section>
  );
}

export default BlueScreen;
