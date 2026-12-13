import { sortedProjects, getProjectDateText } from "./projectHelper";
import { developmentSkills, toolSkills } from "../constants/skills";

// 콘솔을 열어본 개발자를 위한 이스터에그.
// React 밖에서 창을 열 수 있도록 커스텀 이벤트를 보내고, Start 컴포넌트가 받아서 연다.
export const OPEN_PROGRAM_EVENT = "girgir:open";

const TITLE_STYLE = "color:#fff;background:#000080;padding:2px 8px;font-weight:bold";
const TEXT_STYLE = "color:inherit";

// 부팅 중이라 바탕화면이 아직 없으면 창을 열 수 없으므로 false 를 돌려준다.
const openProgram = (id: string) => {
  if (!document.querySelector(".DeskTopScreen")) return false;
  window.dispatchEvent(new CustomEvent(OPEN_PROGRAM_EVENT, { detail: id }));
  return true;
};

const NOT_READY = "아직 부팅 중이에요. 바탕화면이 뜬 뒤에 다시 입력해 주세요.";

const girgir = {
  help() {
    console.log(
      "%c girgir.help() %c\n\n" +
        "girgir.hire()      채용 담당자님을 위한 버튼\n" +
        "girgir.projects()  프로젝트 목록\n" +
        "girgir.skills()    기술 스택\n" +
        "girgir.dos()       MS-DOS 프롬프트 열기",
      TITLE_STYLE,
      TEXT_STYLE
    );
  },

  hire() {
    const opened = openProgram("profile");
    console.log(
      "%c 탁월한 선택입니다! %c\n\n" +
        (opened ? "바탕화면에 프로필 창을 열었습니다. 연락처는 그곳에 있어요. :)" : NOT_READY),
      "color:#fff;background:#008080;padding:4px 10px;font-size:14px;font-weight:bold",
      TEXT_STYLE
    );
  },

  projects() {
    console.table(
      sortedProjects
        .filter((project) => !project.SRC.endsWith("#"))
        .map((project) => ({
          title: project.TITLE,
          date: getProjectDateText(project),
          url: project.SRC,
        }))
    );
  },

  skills() {
    console.table(
      Object.fromEntries([...developmentSkills, ...toolSkills].map(([label, value]) => [label, value]))
    );
  },

  dos() {
    console.log(openProgram("msdos") ? "C:\\> 바탕화면에 MS-DOS 프롬프트를 열었습니다." : NOT_READY);
  },
};

export const registerConsoleEasterEgg = () => {
  window.girgir = girgir;
};

declare global {
  interface Window {
    girgir: typeof girgir;
  }
}
