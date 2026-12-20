import { projects } from "../constants/projectData";
import type { Project } from "../constants/projectData";

// 진행중인지 여부. END 가 null 이면 아직 진행중인 프로젝트
export const isOngoingProject = (project: Project) => project.END === null;

// 여러 작업을 묶은 항목은 해가 바뀌기도 하므로, 연도 폴더는 끝난 해를 기준으로 나눈다.
// (진행중이면 시작한 해)
export const getProjectYear = (project: Project) =>
  (project.END ?? project.DATE).split(".")[0];

// 목록의 Date 칸에 노출할 문구.
// 목록은 끝난 시점으로 정렬하므로, 기간이 있는 항목은 끝난 시점까지 보여줘야 순서가 자연스럽다.
// 해를 넘긴 묶음은 "2020~2022", 같은 해 안의 기간은 "2023.04~07" 처럼 줄여서 보여준다.
export const getProjectDateText = (project: Project) => {
  if (isOngoingProject(project)) return "진행중";
  if (!project.END || project.END === project.DATE) return project.DATE;

  const [startYear] = project.DATE.split(".");
  const [endYear, endMonth] = project.END.split(".");
  return endYear !== startYear ? `${startYear}~${endYear}` : `${project.DATE}~${endMonth}`;
};

// 정렬 기준이 되는 종료 시점.
// 진행중이면 항상 최상단, END 가 없으면 시작 시점을 종료 시점으로 본다
const getEndKey = (project: Project) => {
  if (isOngoingProject(project)) return "9999.99";
  return project.END ?? project.DATE;
};

// 진행중 > 최근에 끝난 순 > 최근에 시작한 순
const sortProjects = (list: Project[]) =>
  [...list].sort((a, b) => {
    const endDiff = getEndKey(b).localeCompare(getEndKey(a));
    return endDiff !== 0 ? endDiff : b.DATE.localeCompare(a.DATE);
  });

// 진행중 > 최근에 끝난 순으로 정렬한 전체 작업 목록 (웹사이트 창, IE, 찾기, MS-DOS 공통)
export const sortedProjects = sortProjects(Object.values(projects));
