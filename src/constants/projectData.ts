export interface Project {
  ID: string;
  DATE: string; // "YYYY.MM" 형식의 시작 시점
  TITLE: string;
  SRC: string;
  DESCRIPTION: string;
  // 종료 시점. null 이면 진행중, 생략하면 DATE 를 종료 시점으로 본다
  END?: string | null;
  // 웹사이트 창의 "보기" 드롭다운에서 거르는 분류
  CATEGORY: ProjectCategory;
}

export type ProjectCategory = "nexon" | "personal" | "fave" | "early";

// 드롭다운에 보여줄 순서와 이름
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "nexon", label: "넥슨코리아" },
  { id: "personal", label: "개인 작업" },
  { id: "fave", label: "FAVE" },
  { id: "early", label: "이전 경력 (2016~2020)" },
];

const projects: Record<string, Project> = {
  maplelog: {
    ID: "maplelog",
    CATEGORY: "nexon",
    DATE: "2026.05",
    END: "2026.07",
    TITLE: "메이플로그(MapleLog) 리뉴얼",
    SRC: "https://blog.maplestory.nexon.com/#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    메이플로그(MapleLog) 리뉴얼
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-05">2026년 5월</time> ~
    <time dateTime="2026-07">2026년 7월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, scss, Figma, GitLab
  </p>
</header>
<div class="siteDesc">
  <p>메이플스토리의 공식 블로그인 <strong>메이플로그</strong> 개편 프로젝트의 프론트엔드 개발을 담당 했습니다.</p>
  <p>성격이 다른 3종류의 관리자 페이지를 하나의 서비스에 연동해야 했기 때문에, 각 관리자에서 내려오는 데이터의 형태를 파악하고 화면에서 일관되게 다룰 수 있는 구조로 정리하는 것이 핵심이었습니다.</p>
  <p>퍼블릭 API 키를 코드에서 분리해 GitLab 시크릿 변수로 관리하는 등 배포 환경의 보안 조치를 함께 진행 했으며, 개발부터 라이브 배포까지 전체 사이클을 반복 수행 했습니다.</p>
  <p>7월 21일 최종 라이브와 QA 대응을 마지막으로, 로컬 실행부터 배포까지의 방법과 인수인계 히스토리를 정리한 개발 가이드를 작성하며 프로젝트를 마무리 했습니다.</p>
</div>
    `,
  },
  liedetector: {
    ID: "liedetector",
    CATEGORY: "nexon",
    DATE: "2026.04",
    END: null,
    TITLE: "AI 거짓말 탐지기 (Lie Detector)",
    SRC: "#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    AI 거짓말 탐지기(Lie Detector) 프론트엔드 개발
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-04">2026년 4월</time> ~ 진행중
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, scss, CloudFront, Sentry, GitLab, k6
  </p>
</header>
<div class="siteDesc">
  <p>게임 중 이상 유저와 봇, 매크로가 감지되면 발동하는 <strong>AI 거짓말 탐지기</strong> 서비스의 프론트엔드를 담당하고 있습니다.</p>
  <p>이미 운영 중인 서비스에 중간 투입되었기 때문에 처음엔 인프라 구조와 개발 플로우를 파악하는 데 집중 했습니다. 그러다 마주한 첫 과제가 원인을 알 수 없던 타임아웃 이슈였는데, CloudFront 로그와 청크 로딩 과정을 하나씩 따라가다 SSR hydrate 실패가 원인이라는 걸 찾아내 해결 했습니다. 이어서 k6로 부하 테스트를 진행해 프론트 인프라가 감당할 수 있는 요청량도 산정 했습니다.</p>
  <p>그 뒤로는 렌더링 방식 자체를 <strong>SSR에서 CSR로 전환하는 마이그레이션</strong>을 맡고 있습니다. 이미 여러 게임에서 쓰이는 서비스라 무엇보다 기존과 똑같이 동작하는 것이 중요했기 때문에, 인프라와 백엔드가 함께 볼 로드맵과 체크리스트를 먼저 만들고 별도 테스트 환경에서 전환을 진행 했습니다.</p>
  <p>새로운 게임에 탐지기를 붙이는 작업도 계속 이어지고 있습니다. 모바일 웹뷰 화면을 대응하기도 하고, 해외 서비스에서는 영어와 스페인어를 지원하면서 기존 폰트에 없던 악센트 문자까지 다시 서브셋 하는 등 게임마다 다른 조건을 맞춰 가고 있습니다.</p>
</div>
    `,
  },
  mapleevent: {
    ID: "mapleevent",
    CATEGORY: "nexon",
    DATE: "2026.04",
    END: null,
    TITLE: "메이플스토리 이벤트 페이지 제작 및 운영",
    SRC: "https://maplestory.nexon.com/promotion/event/2026/20260416/event01#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    메이플스토리 이벤트 페이지 제작 및 운영
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-04">2026년 4월</time> ~ 진행중
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    React.js, Next.js, TypeScript, scss, Figma, GitLab
  </p>
</header>
<div class="siteDesc">
  <p>메이플스토리와 메이플M의 업데이트와 시즌 이벤트에 맞춰 이벤트 페이지를 PC와 Mobile로 제작하고, 라이브까지 배포하는 업무입니다.</p>
  <p>이벤트 페이지는 게임 업데이트와 함께 오픈 날짜가 정해져 있어서 하루도 미룰 수가 없습니다. 그래서 인터랙션 요소가 많은 화려한 페이지를 정해진 일정 안에 안정적으로 내보내는 것을 가장 중요하게 생각하며, 블루 아카이브 콜라보와 메이플M 10주년, 넥슨 어린이 재활병원 10주년 캠페인처럼 성격이 전혀 다른 페이지들을 꾸준히 만들어 왔습니다.</p>
  <p>최근에는 길드 아레나 이벤트에서 화면 작업에 앞서 설계 문서와 API 요청서를 직접 작성하며, 백엔드와 데이터 구조부터 함께 맞춰 나가고 있습니다.</p>
  <p>
    다른 작업물은 아래에서 확인하실 수 있습니다.<br />
    <a href="https://maplestory.nexon.com/promotion/event/2026/20261217/event04" target="_blank">메이플스토리 챌린저스 길드 아레나</a><br />
    <a href="https://maplestory.nexon.com/promotion/event/2026/20261203/event01" target="_blank">메이플스토리 손자국 메달 캠페인</a><br />
    <a href="https://maplestorym.nexon.com/event/2026/1203_hospital" target="_blank">메이플M 손자국 메달 캠페인</a><br />
    <a href="https://maplestory.nexon.com/promotion/event/2026/20261119/event02" target="_blank">메이플스토리 블루 아카이브 콜라보</a><br />
    <a href="https://maplestorym.nexon.com/event/2026/1013_10th" target="_blank">메이플M 10주년 기념 페이지</a><br />
    <a href="https://maplestory.nexon.com/promotion/event/2026/20260917/event02" target="_blank">메이플스토리 아르고 호의 방문객</a><br />
    <a href="https://maplestorym.nexon.com/event/2026/0716_reboost" target="_blank">메이플M 리부스트 이벤트</a><br />
    <a href="https://maplestory.nexon.com/promotion/event/2026/20260618/event02" target="_blank">메이플스토리 운명의 인도자 메이린</a>
  </p>
</div>
    `,
  },
  leaderboard: {
    ID: "leaderboard",
    CATEGORY: "nexon",
    DATE: "2026.09",
    END: "2026.10",
    TITLE: "메이플M 쇼케이스 보스 한마당 리더보드",
    SRC: "#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    메이플스토리M 쇼케이스 보스 한마당 리더보드 개발
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-09">2026년 9월</time> ~
    <time dateTime="2026-10">2026년 10월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, scss, WebSocket
  </p>
</header>
<div class="siteDesc">
  <p>강남 메이플 아지트에서 열린 메이플스토리M 쇼케이스의 <strong>보스 한마당</strong> 이벤트 리더보드 페이지 입니다.</p>
  <p>일반적인 이벤트 페이지와 달리, 유저 한 명 한 명의 화면이 아니라 오프라인 행사장의 대형 화면을 위해 만든 페이지 였습니다. 현장에서 유저들이 보스를 클리어하면 그 기록이 웹소켓으로 실시간 전달되고, 브라우저에서 바로 순위가 갱신되어 보스별 1위부터 5위까지 보여지는 방식 입니다.</p>
  <p>행사 당일엔 다시 기회가 없는 페이지라 엣지 케이스를 미리 정리하고, 테스트용 더미 페이지를 만들어 게임팀과 함께 QA를 진행 했습니다. 진행자가 행사 중에 쓸 수 있는 스톱워치와 초기화 버튼도 함께 만들었습니다.</p>
  <p>화면은 너무 화려하지 않은 모션으로 1위를 강조하고 보스마다 대표 컬러를 입혀, 멀리서도 순위가 한눈에 들어오도록 신경 썼습니다. 행사 당일엔 현장에서 직접 모니터링하며, 제가 만든 화면 앞에서 유저들이 기록을 겨루는 모습을 지켜볼 수 있었습니다.</p>
</div>
    `,
  },
  mapleisland: {
    ID: "mapleisland",
    CATEGORY: "nexon",
    DATE: "2026.06",
    END: "2026.07",
    TITLE: "메이플아일랜드 애니메이션 페이지 운영",
    SRC: "https://mapleisland.nexon.com/animation#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    메이플아일랜드 애니메이션 페이지 운영
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-06">2026년 6월</time> ~
    <time dateTime="2026-07">2026년 7월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    React, scss, webpack, GitLab
  </p>
</header>
<div class="siteDesc">
  <p>메이플스토리의 오리지널 애니메이션 <strong>디어 마이 히어로</strong> 페이지를 운영한 프로젝트입니다.</p>
  <p>매주 업데이트 되는 신규 굿즈에 맞춰 이미지와 콘텐츠를 업데이트하고 라이브 배포까지 진행하는 운영성 업무를 담당 했습니다.</p>
  <p>정해진 주기 안에서 실수 없이 반복되어야 하는 작업인 만큼, 콘텐츠 교체 지점을 일정한 구조로 정리해 매주 동일한 흐름으로 배포할 수 있도록 관리 했습니다.</p>
</div>
    `,
  },
  figmatocode: {
    ID: "figmatocode",
    CATEGORY: "nexon",
    DATE: "2026.08",
    END: null,
    TITLE: "Figma 게시판 제너레이터 플러그인",
    SRC: "#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    공식 홈페이지 게시판 검색 개선 및 Figma 플러그인 개발
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-08">2026년 8월</time> ~ 진행중
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Figma Plugin API, TypeScript, HTML, Figma
  </p>
</header>
<div class="siteDesc">
  <p>메이플스토리 공식 홈페이지의 캐시샵과 이벤트 게시판은 통 이미지로 만들어지는 경우가 많습니다. 보기에는 화려하지만, 정작 유저가 아이템 이름을 검색하면 아무것도 찾을 수 없는 구조였습니다.</p>
  <p>이미지 안의 글자가 검색되게 하려면 게시판마다 검색용 텍스트를 따로 넣어야 하는데, 매번 손으로 넣는 방식은 오래 유지될 수 없다고 생각했습니다. 그래서 디자이너가 시안에서 키워드만 지정하면 검색용 텍스트가 포함된 게시판 코드가 바로 만들어지는 <strong>Figma 플러그인</strong>을 직접 만들었습니다.</p>
  <p>디자인팀이 실제로 써 보면서 준 피드백이 가장 큰 도움이 됐습니다. 복사해 온 글자에 숨어 있던 보이지 않는 특수 문자 때문에 검색이 안 되던 문제나 이미지가 잘못 추출되던 문제를 하나씩 고쳤고, 링크와 배경 높이를 자동으로 검사하는 기능까지 더해 개선 버전과 사용 가이드를 배포 했습니다.</p>
  <p>지금도 게시판 제작 업무에서 쓰이고 있어서, 피드백이 올 때마다 조금씩 다듬어 가고 있습니다.</p>
</div>
    `,
  },
  workautomation: {
    ID: "workautomation",
    CATEGORY: "nexon",
    DATE: "2026.04",
    END: null,
    TITLE: "AI 업무 자동화 R&D",
    SRC: "#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    AI 업무 자동화 R&D
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-04">2026년 4월</time> ~ 진행중
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Claude Code, Claude(MCP), Notion API, Notion AI, n8n, Slack, Figma
  </p>
</header>
<div class="siteDesc">
  <p>팀의 반복 업무와 제작 과정을 AI로 덜어 낼 방법을 찾는 R&D 입니다.</p>
  <h4>이벤트 페이지 작업 스킬화</h4>
  <p>이벤트 페이지는 프론트 업무 중 가장 반복적인 작업이지만, 게임 사이트 특성상 화면 대부분이 디자인 폰트로 되어 있어 모든 요소를 이미지로 잘라 내고 하나하나 코딩으로 화면을 만들어야 했습니다.</p>
  <p>처음엔 Figma 시안을 Claude로 코드로 바꿔 보는 실험을 했는데, SKILL.md와 레이어 네이밍 컨벤션을 다듬으며 테스트해 보니 정확도를 좌우하는 건 AI가 아니라 시안이 얼마나 규칙적으로 그려졌는가였습니다. 그래서 시안을 통째로 AI에 맡기기보다 그동안의 작업 패턴을 분석해 Claude 스킬로 만들고, 작업 워크플로우를 가이드로 정리해 팀에 공유 했습니다. 결과적으로 Claude와 함께 이벤트 페이지 작업을 훨씬 효율적으로 진행할 수 있게 됐습니다.</p>
  <h4>기획 와이어프레임 자동화</h4>
  <p>지금은 한 단계 더 앞에서, PPT 기획서를 Figma 와이어프레임으로 바꿔 주는 Claude 스킬을 만들고 있습니다. 기획서에 주석이 너무 많거나 넓은 영역을 모호하게 가리키면 결과가 흐트러진다는 걸 확인하고, 기획서를 번호와 표로 정리하는 방식과 사람이 직접 고치는 단계를 함께 두는 방향으로 개선하고 있습니다.</p>
  <h4>담당자 자동 추천</h4>
  <p>프로젝트 담당자를 정하려면 팀원마다 일정과 진행 중인 업무를 일일이 확인해야 했습니다. 지금은 Notion에 프로젝트를 만들면 Notion AI가 목표를 읽고 난이도를 제안하고, 추천을 요청하면 n8n이 난이도와 기간 겹침, 진행 상태를 바탕으로 팀원별 여유를 계산해 담당자 후보를 기록해 줍니다. 최종 선택은 관리자의 몫으로 남겨 두어, 판단은 사람이 하고 계산만 자동화했습니다.</p>
  <h4>주간 업무와 알림 자동화</h4>
  <p>매주 팀의 주간 업무 페이지와 보고서 취합본이 자동으로 만들어지게 했고, Figma에서 멘션 댓글이 달리면 Slack으로 바로 알림이 가도록 연결해 디자이너와 개발자가 댓글을 놓치지 않도록 했습니다.</p>
  <h4>문서화와 공유</h4>
  <p>만든 워크플로우는 히스토리와 입력 규칙까지 문서로 남기고, 사내 Claude 활용 가이드를 작성해 공유하며 팀 누구나 이어서 쓸 수 있도록 하고 있습니다.</p>
</div>
    `,
  },
  taptapburger: {
    ID: "taptapburger",
    CATEGORY: "personal",
    DATE: "2026.02",
    TITLE: "Tap Tap Burger",
    SRC: "https://tabtab-burger.vercel.app/",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    Tap Tap Burger
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-02">2026년 2월</time> ~
    <time dateTime="2026-02">2026년 2월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, scss, framer motion, supabase, vercel, Github Actions
  </p>
</header>
<div class="siteDesc">
  <p><strong>Tap Tap Burger</strong>는 순발력을 발휘하여 시간내에 주문서에 맞춰 아래에서 부터 위로 재료를 쌓고 번을 덮는 아주 단순한 게임 입니다.</p>
  <p>주문서를 많이 쳐낼 수록 주어진 시간이 짧아지며 난이도가 올라가서 플레이 타임은 빠르면서, 높은 스코어를 기록하기도 쉽지 않은 게임을 계획 했습니다.</p>
  <p>이번엔 게임 자체가 단순한 구조와 목표를 가졌다보니, 이전작들과 달리 ‘2인 멀티 플레이’ 를 시도 했습니다.</p>
  <p>기획, 디자인, 프론트엔드, API, CI/CD 등 모두 직접 개발 했습니다.</p>
  <p>햄버거 이미지 에셋은 AI를 활용하여 제작했고, Next.js로 프론트를 개발하고, 멀티 플레이에서 실시간 통신을 위해 supabase realtime을 활용했습니다.</p>
</div>
    `,
  },
  ddatge: {
    ID: "ddatge",
    CATEGORY: "personal",
    DATE: "2026.02",
    TITLE: "DDatge Survival",
    SRC: "https://ddatge-survival.vercel.app/",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    DDatge Survival
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-02">2026년 2월</time> ~
    <time dateTime="2026-02">2026년 2월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, tailwind, scss, supabase, vercel, Github Actions
  </p>
</header>
<div class="siteDesc">
  <p><strong>DDatge Survival</strong>은 빠른 시간 안에 먹이를 사냥하지 못하면 죽을 수 밖에 없는, 가혹한 운명을 타고난 땃쥐의 삶을 체험 해보는 컨셉의 웹 게임 입니다.</p>
  <p>기획, 디자인, 프론트엔드, API, CI/CD 등 모두 직접 개발 했습니다.</p>
  <p>배경과 캐릭터 등은 AI를 활용하여 에셋을 제작했고, Next.js로 프론트를 개발하고, 클리어 시간을 기록하고 공유하기 위해 supabase를 활용했습니다.</p>
</div>
    `,
  },
  goatBackHome: {
    ID: "goatBackHome",
    CATEGORY: "personal",
    DATE: "2026.01",
    TITLE: "Goat Back Home",
    SRC: "https://goat-back-home.vercel.app/",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    Goat Back Home
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2026-01">2026년 1월</time> ~
    <time dateTime="2026-01">2026년 1월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, tailwind, scss, supabase, vercel, Github Actions
  </p>
</header>
<div class="siteDesc">
  <p>'점프킹' 이라는 게임에서 영감받아 만든 웹 게임 <strong>Goat Back Home</strong> 입니다. 기획, 디자인, 프론트엔드, API, CI/CD 등 모두 직접 개발 했습니다.</p>
  <p>모든 이동을 점프만으로 골인 지점까지 이동해야 하고 골인 지점에 도달하면 클리어 되는 간단한 웹 게임입니다.</p>
  <p>배경과 캐릭터 등은 AI를 활용하여 제작했고, Next.js로 프론트를 개발하고, 클리어 시간을 기록하고 공유하기 위해 supabase를 활용했습니다.</p>
</div>
    `,
  },
  rhythmtube: {
    ID: "rhythmtube",
    CATEGORY: "personal",
    DATE: "2025.08",
    TITLE: "Rhythm Tube",
    SRC: "https://rhythmtube.vercel.app/",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    Rhythm Tube
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2025-08">2025년 8월</time> ~
    <time dateTime="2025-08">2025년 8월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Next.js, TypeScript, tailwind, scss, Docker, python, vercel, Github Actions
  </p>
</header>
<div class="siteDesc">
  <p>1인 토이 프로젝트인 <strong>Rhythm Tube</strong> 입니다. 기획, 디자인, 프론트엔드, API, CI/CD 모든 부분을 맡아 직접 개발 했습니다.</p>
  <p>시중에 나와있는 리듬 게임의 노래는 제한적이고 유튜브에 많은 노래들이 있으니, 유튜브에 있는 노래를 활용해서 리듬 게임을 만들 수 있다면? 하는 생각으로 시작했습니다.</p>
  <p>입력란에 유튜브 공유 링크를 입력하게 되면, Nas에 구축한 API 서버(python)가 음원을 추출합니다(yt-dlp). 추출된 음원은 곧바로 분석 데이터(파형, 스펙트럼, 주파수 분석 등)화 하고(ffmpeg) 클라이언트(Next.js)로 이 분석 데이터 전달하여 노트를 생성 합니다. 다시 API 서버로 부터 추출된 음원을 받아 모든 준비가 끝나면, 플레이 가능한 상태가 되어 유튜브의 음원을 통한 리듬 게임이 가능해집니다.</p>
  <p>처음엔 OpenAI를 활용하여 보다 리듬 게임스러운 고품질의 노트를 생성하려 시도했으나, 아직은 AI의 성능이 만족스럽지 못하여, 추출된 음원의 분석 데이터를 통한 노트 생성으로 최적화 하였습니다.</p>
  <p>결정적으로 유튜브의 음원 추출은 합법이 아니기 때문에 퍼블릭하게 노출 할 수 없는 아쉬움이 있습니다. 🥲</p>
</div>
    `,
  },
  gesesis: {
    ID: "gesesis",
    CATEGORY: "fave",
    DATE: "2025.06",
    TITLE: "Genesis brand Home Renewal",
    SRC: "#",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    현대 제네시스 브랜드 페이지 리뉴얼
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2025-06">2025년 6월</time> ~
    <time dateTime="2025-08">2025년 8월</time>
  </p>
  <p class="skill">
    <strong class="titItem">
      <span class="emoji">🛠️</span> 사용기술 :
    </strong>
    Vite, React, TypeScript, scss, Axios, tanstack/react-query, Express.js
  </p>
</header>
<div class="siteDesc">
  <p><strong>현대 제네시스 브랜드 (관리자) 리뉴얼 프로젝트</strong>입니다. 일반 사용자가 아닌 제네시스의 직원들이 사용하는 관리자 페이지이기 때문에 직관적이고 편리한 페이지를 구축하는 것이 중요했습니다.</p>
  <p>기존의 JSP로 구축된 제네시스 브랜드 페이지를 리뉴얼하면서, 리액트로 제작 된 일부 페이지의 UI/UX 개선과 신규 페이지 추가 및 기능 개발을 맡았습니다.</p>
  <p>레거시 코드를 파악하여 최대한 기존 구조에 맞춰 작업하면서도 새로운 기능 추가와 최적화 작업을 통해 기존 페이지의 효율성을 높였습니다.</p>
  <p>i18n 국/영문 작업을 통해 다국어 지원을 추가했습니다.</p>
</div>
    `,
  },
  cosmofy: {
    ID: "cosmofy",
    CATEGORY: "personal",
    DATE: "2025.03",
    TITLE: "Cosmofy App",
    SRC: "https://cosmofy.app/",
    DESCRIPTION: `
<header class="siteHeader">
  <h3>          
    <strong class="titItem">
      <span class="emoji">💾</span> 프로젝트 :
    </strong>
    Cosmofy App (Next.js)
  </h3>
  <p>
    <strong class="titItem">
      <span class="emoji">⏱️</span> 작업 기간 :
    </strong>
    <time dateTime="2025-02">2025년 2월</time> ~
    <time dateTime="2025-03">2025년 3월</time>
  </p>
  <p class="skill">
    <p class="skill"><strong class="titItem"><span class="emoji">🖥️</span> 프론트엔드 : </strong> Next.js, React.js, TypeScript / @tanstack/react-query, zustand, axios, NextAuth / CSS Module</p>
    <p class="skill"><strong class="titItem"><span class="emoji">🛰️</span> API 서버 : </strong> Node.js, Express.js, TypeScript/ MongoDB(mongoose), JWT, Passport.js, bcryptjs / PM2, nodemon / GitHub Actions</p>
    <p class="skill"><strong class="titItem"><span class="emoji">🗄️</span> DB 서버 : </strong> Synology NAS, Docker, MongoDB, MongoDB Express</p>
    <p class="skill"><strong class="titItem"><span class="emoji">🎨</span> 디자인 : </strong> Figma, Adobe Photoshop, Adobe Illustrator </p>
  </p>
</header>
<div class="siteDesc">
  <p><strong>Cosmofy</strong>는 cosmos(우주) + comfy(편안함)의 합성어로 온전하게 개인만을 위한 프라이빗 SNS 입니다.</p>
  <p>현재의 SNS는 사용자들에게 소통의 즐거움을 주는 반면, 피로감도 동반 할 수 밖에 없다고 생각 합니다. 사적인 기록마저 익명의 불특정 다수에게 노출 되어야 하는 구조니까요.</p>
  <p>저는 이 부분이 SNS의 명암이라 생각했습니다.</p><p>그래서 반대로 비공개를 디폴트로 경우에 따라 제한적인 공유와 소통이 가능한, 새로운 SNS도 필요하다는 생각에서 <strong>Cosmofy</strong>의 개발을 시작했습니다.</p>
  <p>아직은 서비스라 부르기도 민망한 1인 프로젝트이지만, 언젠가 저 처럼 현재의 SNS에 피로감을 느끼는 사람들에게 편안함을 줄 수 있는 정식 SNS가 되길 바라며, 꾸준히 업데이트 해보겠습니다.</p>
</div>
    `,
  },
  KG: {
    ID: "kg",
    CATEGORY: "fave",
    DATE: "2024.04",
    TITLE: "KG Mobility",
    SRC: "https://girgir.synology.me/dev/KG-Mobility/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>          
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          KG Mobility 3D 상세 페이지
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2024-03">2024년 3월</time> ~
          <time dateTime="2024-04">2024년 4월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Vite, WebGL, three.js, blender
        </p>
      </header>
      <div class="siteDesc">
        <p><strong>KG Mobility</strong> 홈페이지의 리뉴얼 프로젝트를 위해 개발하게 된 제안용(PC only) 웹페이지 입니다. </p>
        <p>컨셉은 <strong>'풀 3D로 차량을 보면서 심리스하게 정보를 전달하는 상세 페이지.'</strong> 이며, 페이지 내에서 사용자가 실시간으로 차체의 색상을 바꾸거나 휠 컬러를 바꾸는 경험을 할 수 있는 것이 특징 입니다.</p>
        <p>3D로 차량이 등장하는 모든 부분을 담당하여 개발 했습니다. 프로젝트 제안용이라 작업 할 수 있는 기간이 짧았고, 디자인에서는 3D로 어떻게 표현이 되는지 알 수 없었기 때문에 제가 실제 코란도 페이지의 내용을 토대로 직접 카메라 동선과 스토리보드를 만들어 공유하고, 디자인을 작업하는 동안 개발을 병행하여 작업 기간을 최대한 단축하는 방향으로 빠듯하게 작업을 진행 했습니다.</p>
        <p>블렌더를 통해 카메라 동선을 만들어서 스크롤 애니메이션을 적용하고, three.js를 통해 차량 모델을 컨트롤 했습니다. </p>
      </div>
    `,
  },
  WINE: {
    ID: "weeklywine",
    CATEGORY: "fave",
    DATE: "2023.10",
    TITLE: "Weekly wine",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Weekly wine 리뉴얼 프로젝트
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2023-07">2023년 7월</time> ~
          <time dateTime="2023-10">2023년 10월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          cafe24, HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>
          독일 프랑크푸르트에서 와인을 배송해주는 <strong>Weekly Wine</strong> 사이트를 리뉴얼 작업 했습니다. 
          기존에 카페24를 사용중 이였기 때문에 카페24의 환경에 맞춰 인터랙션과 다양한 기능들을 구현해야 했습니다.
        </p>
        <p>
          저는 메인 페이지와 게시판 페이지들을 맡았으며, 카페24 환경과 제품 특성상 표현 방법이 제한적이라, 인터랙션을 구상 하는데에 어려움이 있었으나 
          관리자가 등록하는 제품의 데이터에 따라 메인 페이지에 다양한 리스트를 표현했고, 리스트의 형태 또한 옵션으로 만들어 자유롭게 추가하고 뺄 수 있게 고려하여 작업 했습니다.
        </p>
        <p>특히 페이지 중간 <strong>조세핀 컬렉션</strong>에서 스크롤에 따라 로고에서 와인잔으로 변화하는 인터랙션으로 리스트가 나열된 정적인 페이지에 최대한 포인트를 주려고 노력 했습니다.</p>
      </div>
    `,
  },
  EASTPOLE: {
    ID: "eastpole",
    CATEGORY: "fave",
    DATE: "2023.07",
    TITLE: "직방 모바일 모델하우스 (롯데캐슬 이스트폴)",
    SRC: "https://girgir.synology.me/dev/lotte-eastpole/zigbang/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          직방 모바일 모델하우스 개발 (롯데 이스트폴) 1차
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2023-05">2023년 5월</time> ~
          <time dateTime="2023-07">2023년 7월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Vite, ejs
        </p>
      </header>
      <div class="siteDesc">
        <p>직방 어플내에서 WebView로 서비스 했던 <strong>'롯데캐슬 이스트폴'의 모바일 모델하우스</strong> 페이지 입니다. </p>
        <p>아파트 분양 정보의 특성상 내용이 많고 복잡하기 때문에 정보 전달을 쉽고 간결하게 하기 위한 인터랙션을 고민하며 제작 했습니다. </p>
        <p>이전 천안 유보라 프로젝트때 보다 컨텐츠의 규모가 컸기 때문에 (1-2차 나누어 오픈) 인터랙션으로 인한 퍼포먼스나 페이지 최적화를 위한 작업을 더 신중하게 했습니다.</p>
        <p>이미지 최적화는 'intersection observer'를 활용하여 모두 화면에 노출하지 않을땐 로드 되지 않도록 레이지 로드 처리를 했고, webp 확장자로 이미지 변환 및 압축 모듈을 사용하여 에셋 용량 또한 절반 이하로 줄였습니다. svg 아이콘도 dataimage로 압축하여 반영 했습니다.</p>
        <p><a href="https://s.zigbang.com/campaign/97/zigbang/index.html" target="_blank">2차 컨텐츠</a>에선 내용이 정말 방대한 pdf 문서와 타입별 평면도를 노출 시켜야 하는 이슈가 있었는데, 직접 스크립트로 이미지 확대, 축소, 드래그로 이동 기능을 구현하여 이슈를 해결 했습니다. </p>
        <p>개발 작업과 동시에 PL역할로 클라이언트와 프리렌서 디자이너의 소통을 원활하게 이끌며 프로젝트가 기간내에 무사히 완료 될 수 있게 리딩 했습니다.</p>
      </div>
    `,
  },
  UBORA: {
    ID: "ubora",
    CATEGORY: "fave",
    DATE: "2023.04",
    TITLE: "직방 모바일 모델하우스 (천안 유보라)",
    SRC: "https://girgir.synology.me/dev/ubora-cheonan/zigbang/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          직방 모바일 모델하우스 개발 (천안 유보라)
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2023-03">2023년 3월</time> ~
          <time dateTime="2023-04">2023년 4월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Vite, ejs
        </p>
      </header>
      <div class="siteDesc">
        <p>직방 어플내에서 WebView로 서비스 했던 <strong>'천안 유보라'의 모바일 모델하우스 </strong> 페이지 입니다. </p>
        <p>직방과 모바일 모델하우스를 처음 진행하는 프로젝트의 PL을 맡았기 때문에 기존 서비스 중이던 기능들(inquery, pinpoint 등)을 파악해서 구현하는 것도 어려움이 있었습니다. 때문에 직방 앱 개발자들과 소통 채널을 만들어 데이터가 정상적으로 반영 될 수 있게 커뮤니케이션을 하며 문제를 해결 했습니다.</p>
        <p>그리고 Vite를 처음으로 프로젝트에 도입하여 환경 셋팅과 공통 부분을 작업해서 다른 작업자들에게 가이드를 공유하며 진행 했습니다.</p>
        <p>처음 진행하는 만큼 소통부터 작업물의 퀄리티 까지 모두 챙기기 위해 유달리 신경을 많이 썼던 프로젝트 였습니다.</p>
      </div>
    `,
  },
  SPACEHUB: {
    ID: "spacehub",
    CATEGORY: "fave",
    DATE: "2023.05",
    TITLE: "Hanwha Spacehub",
    SRC: "https://www.hanwhaspacehub.com/media-room/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          한화 스페이스 허브
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2023-03">2023년 3월</time> ~
          <time dateTime="2023-05">2023년 5월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Vite, ejs
        </p>
      </header>
      <div class="siteDesc">
        <p>한화 그룹의<strong>스페이스 허브</strong> 웹사이트 입니다.</p>
        <p>인터랙션이 많이 들어가는 것으로 기획되어 많은 부분을 참여하려 했으나, 이스트폴 1차 오픈 시기와 작업 기간이 겹치는 바람에 비교적 비중이 적은 게시판 리스트 페이지를 담당하게 되었습니다.</p>
        <p>하지만 단순한 게시판 형태여도 페이지 전체 컨셉에 맞춰 생동감을 최대한 주기 위해 고민 했으며, 'intersection observer'를 활용하여 스크롤에 따라 각 썸네일 영역의 속도를 다르게 주고 마우스 호버 위치에 따라 3D 처럼 기울이며 움직이도록 작업 했습니다.</p>
        <p>게시판 작업은 vite ejs와 json파일을 활용하여 벡엔드 작업이 붙기 전에도 최대한 데이터를 통해 게시글과 상세 페이지가 생성 되도록 고려하여 작업 했습니다.</p>
      </div>
    `,
  },
  SEMICONDUCTOR: {
    ID: "semiconductor",
    CATEGORY: "fave",
    DATE: "2023.02",
    TITLE: "samsung semiconductor 삼성 반도체 ",
    SRC: "https://semiconductor.samsung.com/image-sensor/mobile-image-sensor/isocell-hp2/#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          삼성 반도체 다국어 웹사이트 운영 (2022 2H ~ 2023 1H)
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2022-09">2022년 9월</time> ~
          <time dateTime="2023-02">2023년 2월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, AEM
        </p>
      </header>
      <div class="siteDesc">
        <p>처음 삼성 반도체의 운영 프로젝트를 맡은 개발팀의 PL로 고객사와 소통 및 팀원들의 업무 배분을 담당 했습니다.</p>
        <p>글로벌 사이트인 만큼 규모가 굉장히 크고 JIRA, Slack 등 개발 업무 외에 이미 운영 중인 환경에 대해 파악해야 하는 범위가 넓었지만 최대한 먼저 파악해서 팀원들에게 가이드를 만들어 공유 했습니다. 
          특히 AEM(Adobe Experience Manager) 이라는 CMS 환경이 특징이였으며, 총 6개국어의 삼성 반도체 웹페이지를 운영, 유지 보수 및 신규 페이지 개발을 진행 했습니다.</p>
        <p>프로젝트를 담당하는 동안 많은 신규 페이지를 오픈 했지만 그중에서 가장 고려사항이 많았던 <strong>Isocell-HP2</strong> 페이지를 링크로 걸었습니다.</p><br> 
        <p><strong>Isocell-HP2</strong> 페이지는 처음 로드하는 순간 페이지 로드 속도를 체크해서 모션, 스태틱 페이지를 한 페이지 내에서 구분하여 컨텐츠를 제공 합니다.
          그리고 모션 페이지 일때 각 섹션을 스크롤로 제어하는 요건들이 까다로웠기 때문에 구현해야 하는 고려사항이 아주 많았습니다.
        </p>
        <p>  
          1. 스크롤이 해당 위치에 왔을때 배경 영상 재생<br> 
          2. 지정된 영상의 시간이 될 때 까지 스크롤 제어X<br> 
          3. 재생이 끝나면 다음 스크롤 가능<br> 
          4. 하지만 역방향 스크롤은 제어 가능<br> 
          5. 모달 팝업 창이 열리면 지정된 스크롤 위치로 이동
        </p>
        <p>  
          이렇게 순수 바닐라 자바스크립트로 각 요건에 맞는 상태를 계속 체크하고 업데이트 하면서 요건들을 충족하여 작업 했습니다.
        </p>
      </div>
    `,
  },
  GALAXY_Z_FLIP4: {
    ID: "z-flip4",
    CATEGORY: "fave",
    DATE: "2022.08",
    TITLE: "Galaxy Z Flip4",
    SRC: "https://girgir.synology.me/global/galaxy/galaxy-z-flip4/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy Z Flip4 Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2022-06">2022년 6월</time> ~
          <time dateTime="2022-08">2022년 8월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Gulp, ejs
        </p>
      </header>
      <div class="siteDesc">
        <p><strong>Galaxy Z Flip4</strong>모델의 제품 페이지 입니다.</p>
        <p>갤럭시 신제품 페이지를 작업 할 땐 고려해야 할 사항이 많습니다. 짧은 작업 기간과 퍼포먼스 최적화 작업, 전세계를 대상으로 하는 웹페이지인 만큼 엄격한 크로스 브라우징과 웹 접근성 준수 등 일반 웹페이지 개발보다 각별히 신경써야 하는 부분들이 많았습니다.</p>
        <p>그렇지만 이만큼 인터랙션을 유려하게 할 수 있는 기회 또한 흔치 않기 때문에 매번 설레는 마음으로 갤럭시 프로젝트에 참여 했습니다.</p>
        <p>모든 컨텐츠에 모션을 신경 써서 작업 했지만, VIDEO CALL 영역에서 스크롤 애니메이션으로 각 요소의 포지션을 계산하는 식을 직접 만들고, 퍼포먼스가 하락하지 않도록 각별히 주의하여 작업 했습니다.</p>
        <p class="blind">만약 보안 이슈가 발생한다면 페이지를 제거 하겠습니다.</p>
      </div>
    `,
  },
  GALAXY_S22: {
    ID: "s22-ultra",
    CATEGORY: "fave",
    DATE: "2022.02",
    TITLE: "Galaxy S22 Ultra",
    SRC: "https://girgir.synology.me/global/galaxy/galaxy-s22-ultra/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy S22 Series Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2021-12">2021년 12월</time> ~
          <time dateTime="2022-02">2022년 2월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Gulp, ejs
        </p>
      </header>
      <div class="siteDesc">
        <p><strong>Galaxy S22 Ultra</strong> 모델의 제품 페이지 입니다.</p>
        <p>신제품의 다양한 기능을 유려하게 인터랙션으로 표현함과 동시에 전세계를 대상으로 하는 웹페이지인 만큼 엄격한 크로스 브라우징과 웹 접근성을 준수하여 작업 했습니다.</p>
        <p>특히 PRODUCTIVITY 영역에 S pen 기능을 스크롤 애니메이션으로 보여주는 부분은 많은 요소를 스크롤 값에 따라 스크립트로 계산하여 애니메이션을 줘야 했기 때문에 페이지의 퍼포먼스가 떨어지지 않도록 각별히 주의하여 작업 했습니다.</p>
        <p>이후 언팩 행사 날에는 큐 사인에 맞춰 직접 페이지 라이브를 진행 했습니다.</p>
        <p class="blind">만약 보안 이슈가 발생한다면 페이지를 제거 하겠습니다.</p>
      </div>
    `,
  },
  GALAXY_Zflip3: {
    ID: "flip3",
    CATEGORY: "fave",
    DATE: "2021.08",
    TITLE: "Galaxy Z Flip3 Unpacked",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy Z Flip3 Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2021-06">2021년 6월</time> ~
          <time dateTime="2021-08">2021년 8월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, three.js, Gulp, scss
        </p>
      </header>
      <div class="siteDesc">
        <p>Galaxy Z Flip3 글로벌 페이지 개발, 삼성닷컴 80여개국 동시 언팩 프로젝트 참여</p>
      </div>
    `,
  },
  GALAXY_20211H: {
    ID: "galaxy20211h",
    CATEGORY: "fave",
    DATE: "2021.06",
    TITLE: "Samsung Galaxy Global 공식 페이지 운영 (2021 1H)",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Samsung Galaxy Global 공식 페이지 운영 (2021 1H)
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2021-01">2021년 1월</time> ~
          <time dateTime="2021-06">2021년 6월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>Samsung Galaxy Global 공식 페이지 운영 및 유지보수 작업</p>
      </div>
    `,
  },
  GALAXY_S21: {
    ID: "galaxyS21",
    CATEGORY: "fave",
    DATE: "2021.06",
    TITLE: "Galaxy S21 Series Unpacked",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy S21 Series Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2020-12">2020년 12월</time> ~
          <time dateTime="2021-01">2021년 1월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Gulp scss
        </p>
      </header>
      <div class="siteDesc">
        <p>Galaxy S21 Series 글로벌 페이지 개발, 삼성닷컴 80여개국 동시 언팩 프로젝트 참여</p>
      </div>
    `,
  },
  GALAXY_20202H: {
    ID: "galaxy20202h",
    CATEGORY: "fave",
    DATE: "2020.12",
    TITLE: "Samsung Galaxy Global 공식 페이지 운영 (2020 2H)",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Samsung Galaxy Global 공식 페이지 운영 (2020 2H)
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2020-09">2020년 9월</time> ~
          <time dateTime="2020-12">2020년 12월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>Samsung Galaxy Global 공식 페이지 운영 및 유지보수 작업</p>
      </div>
    `,
  },
  GALAXY_Zfold2: {
    ID: "galaxyZfold2",
    CATEGORY: "fave",
    DATE: "2020.09",
    TITLE: "Galaxy Z Fold2 Unpacked",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy Z Fold2 Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2020-08">2020년 8월</time> ~
          <time dateTime="2020-09">2020년 9월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>Galaxy Z Fold2 글로벌 페이지 개발, 삼성닷컴 80여개국 동시 언팩 프로젝트 참여</p>
      </div>
    `,
  },
  GALAXY_note20: {
    ID: "galaxyNote20",
    CATEGORY: "fave",
    DATE: "2020.08",
    TITLE: "Galaxy Note20 Unpacked",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Galaxy Note20 Unpacked
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2020-06">2020년 6월</time> ~
          <time dateTime="2020-08">2020년 8월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>Galaxy Note20 글로벌 페이지 개발, 삼성닷컴 80여개국 동시 언팩 프로젝트 참여</p>
      </div>
    `,
  },
  FAVE: {
    ID: "fave",
    CATEGORY: "fave",
    DATE: "2022.06",
    TITLE: "FAVE 3D 웹사이트",
    SRC: "https://fave.kr/#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          fave 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2022-03">2022년 3월</time> ~
          <time dateTime="2022-06">2022년 6월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Gulp, ejs, three.js
        </p>
      </header>
      <div class="siteDesc">
        <p>인터랙션을 전문적으로 연구하고 개발하는 웹에이전시 <strong>fave</strong> 홈페이지 입니다.</p>
        <p>기획자, 디자이너 없이 순수 개발자들만 모여서 진행했던 프로젝트 입니다. 때문에 여러 레퍼런스를 모아 아이디어 회의를 하며 페이지의 스토리텔링을 구상하고, 풀 3D 웹사이트로 만들기 위해 모델링 소스를 작업하며 직접 디자인을 하는 등 많은 노력이 필요 했습니다.</p>
        <p>이 웹페이지는 여러번의 반전을 보여주는 컨셉으로 제작 하였으며, 2D 페이지 에서 3D 공간으로, 사무실 공간에서 외부 전경으로, 건물에서 지도로 점점 확장하는 모습을 담았습니다. </p>
        <p>저는 프로젝트 PL로서 공통 부분을 맡아 개발하고 팀원들에게 공유하며 업무 배분과 디자이너의 공백을 채우기 위한 디자인 작업도 함께 진행 했습니다.</p>
      </div>
    `,
  },
  GOBLINS: {
    ID: "goblins",
    CATEGORY: "fave",
    DATE: "2022.02",
    TITLE: "Raving Goblins",
    SRC: "https://girgir.synology.me/dev/RV/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          Raving Goblins 홈페이지
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2021-12">2021년 12월</time> ~
          <time dateTime="2022-02">2022년 2월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, React, scss
        </p>
      </header>
      <div class="siteDesc">
        <p><strong>Raving Goblins</strong> NFT 발행을 위해 개발된 웹페이지 입니다. </p>
        <p>리액트를 기반으로 프론트 엔드를 작업을 담당 했으며, 특히 css 애니메이션을 적극 사용하여 픽셀 아트 컨셉을 극대화 했습니다. MINT 영역은 가챠 머신을 통해 실제 opensea 지갑에 추가가 될 수 있도록 벡엔드와 연동이 되어있습니다. (현재는 작동x)</p>
        <p>MINT 버튼을 누름과 동시에 각 단계별로 애니메이션과 음원 소스가 게임처럼 재생 될 수 있도록 상태를 업데이트 해가면서 작업 했습니다.</p>
      </div>
    `,
  },
  JANGSU: {
    ID: "jangsu",
    CATEGORY: "fave",
    DATE: "2021.10",
    TITLE: "장수문화원 웹사이트",
    SRC: "https://jangsuculture.or.kr/",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          장수문화원 웹사이트 리뉴얼
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2021-09">2021년 9월</time> ~
          <time dateTime="2021-10">2021년 10월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, React, scss
        </p>
      </header>
      <div class="siteDesc">
        <p>전북 장수에 있는 장수 문화원 홈페이지 리뉴얼 작업 참여 했습니다.</p>
      </div>
    `,
  },
  ENUMNET: {
    ID: "enumnet",
    CATEGORY: "early",
    DATE: "2020.01",
    TITLE: "이넘넷 홈페이지 리뉴얼",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          이넘넷 홈페이지 리뉴얼 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-12">2019년 12월</time> ~
          <time dateTime="2020-01">2020년 1월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>이미지 프로세싱과 SI, 솔루션을 개발 및 제공하는 이넘넷 홈페이지 개발</p>
        <p>직접 디자인과 개발을 진행 했으며, 서비스 영역별로 최대한 직관적인 정보 전달을 하는데에 중점을 두고 프로젝트를 진행 했습니다.</p>
      </div>
    `,
  },
  BROADCAST: {
    ID: "broadcast",
    CATEGORY: "early",
    DATE: "2019.10",
    TITLE: "방통위 전자 심의 시스템",
    SRC: "https://girgir.notion.site/26bec283ac8680b4bbdbd8a47f948df6?source=copy_link/#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          방통위 전자 심의 시스템 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-09">2019년 9월</time> ~
          <time dateTime="2019-10">2019년 10월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>방송통신 위원회의 전자 심의 시스템을 PC, Mobile 버전으로 개발 했습니다.</p>
        <p>디자인과 프론트 개발을 모두 진행 했으며, 복잡한 데이터 구조를 효율적으로 처리할 수 있는 UI/UX를 구현했습니다.</p>
      </div>
    `,
  },
  ENUMCUT: {
    ID: "enumcut",
    CATEGORY: "early",
    DATE: "2019.07",
    TITLE: "이넘컷 홈페이지 리뉴얼",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          이넘컷 홈페이지 리뉴얼
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-05">2019년 5월</time> ~
          <time dateTime="2019-07">2019년 7월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>이미지 배경 제거 서비스 이넘컷 홈페이지의 디자인 리뉴얼 및 퍼블리싱 개발</p>
        <p>전반적인 디자인을 수정하며 무엇보다 부족했던 동적 요소들을 추가 개발 했습니다.</p>
      </div>
    `,
  },
  LAWYER: {
    ID: "lawyer",
    CATEGORY: "early",
    DATE: "2019.05",
    TITLE: "법률 사무소 웹 클라우드",
    SRC: "https://girgir.notion.site/26bec283ac86809f947ee336c6d9113c?source=copy_link/#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          법률 사무소 웹 클라우드 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-04">2019년 4월</time> ~
          <time dateTime="2019-05">2019년 5월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>강남 소재의 법률 사무소에서 사건 자료를 저장하고 관리하는 웹 클라우드 솔루션 개발</p>
        <p>클라우드 서비스에 맞춘 자체 디렉토리, 확장자 별 아이콘 등 디자인 작업과 드래그 앤 드롭, 파일 등록, 검색 결과 화면 등 UI/UX 개발을 진행 했습니다.</p>
      </div>
    `,
  },
  FLOWYLINE: {
    ID: "flowyline",
    CATEGORY: "early",
    DATE: "2019.02",
    TITLE: "flowyline",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          flowyline 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-02">2019년 2월</time> ~
          <time dateTime="2019-02">2019년 2월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, WordPress
        </p>
      </header>
      <div class="siteDesc">
        <p>호주에서 영업 중인 수작업 가구 회사 홈페이지 개발</p>
        <p>WordPress를 기반으로 개발 했으며, 제품 홍보용 브로셔를 홈페이지내에서 바로 볼 수 있는 뷰어를 제공하는 기능을 추가 했습니다.</p>
      </div>
    `,
  },
  HOOK: {
    ID: "hook",
    CATEGORY: "early",
    DATE: "2019.02",
    TITLE: "훅깬당",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          훅깬당 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2019-01">2019년 1월</time> ~
          <time dateTime="2019-02">2019년 2월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, Gnuboard
        </p>
      </header>
      <div class="siteDesc">
        <p>승리를 모델로 내세운 숙취 해소 제품을 소개하는 홈페이지 개발</p>
        <p>모델 이미지 보정 부터 제품 상세 페이지 디자인 까지 패키지 디자인를 제외 거의 모든 작업 담당 했습니다.</p>
        <p>* 작업이 끝날 쯤에 버닝썬 게이트가 점점 커지면서 결국 서비스 오픈이 무산 되었습니다. </p>
      </div>
    `,
  },
  BRANDIN: {
    ID: "brandin",
    CATEGORY: "early",
    DATE: "2018.12",
    TITLE: "브랜딘",
    SRC: "http://www.brand-in.kr/#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          브랜딘 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2018-12">2018년 12월</time> ~
          <time dateTime="2018-12">2018년 12월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, WordPress
        </p>
      </header>
      <div class="siteDesc">
        <p>패키지 디자인 및 브랜딩을 전문으로 하는 Brandin' 홈페이지 개발을 진행 했습니다.</p>
      </div>
    `,
  },
  NOAH: {
    ID: "noah",
    CATEGORY: "early",
    DATE: "2018.12",
    TITLE: "노아베이커리",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          노아베이커리 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2018-11">2018년 11월</time> ~
          <time dateTime="2018-12">2018년 12월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>압구정 3대 베이커리 중 하나인 노아 베이커리 홈페이지 개발을 진행 했습니다.</p>
      </div>
    `,
  },
  BURNINGSUN: {
    ID: "burningsun",
    CATEGORY: "early",
    DATE: "2018.05",
    TITLE: "클럽 버닝썬",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          클럽 버닝썬
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2018-03">2018년 3월</time> ~
          <time dateTime="2018-05">2018년 5월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, WordPress
        </p>
      </header>
      <div class="siteDesc">
        <p>강남 메르디앙 호텔에 있던 클럽 버닝썬 홈페이지 개발</p>
        <p>클럽 버닝썬 오픈 전 부터 홍보 포스터, 타임 테이블, 메뉴판 등 디자인 작업도 진행 했습니다.</p>
        <p>한낱 홈페이지 작업자에 불과했던 저는 아무런 관련이 없습니다.</p>
      </div>
    `,
  },
  DCTOMENC: {
    ID: "dctomenc",
    CATEGORY: "early",
    DATE: "2017.12",
    TITLE: "DCTOM E&C",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          DCTOM E&C 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2017-12">2017년 12월</time> ~
          <time dateTime="2017-12">2017년 12월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>마케팅과 브랜딩, 영상 촬영 및 제작을 하는 DCTOM E&C 홈페이지 개발을 진행 했습니다.</p>
        <p>직접 디자인과 개발을 진행 했으며, 서비스 영역별로 최대한 직관적인 정보 전달을 하는데에 중점을 두고 프로젝트를 진행 했습니다.</p>
      </div>
    `,
  },
  DCTOMTOUR: {
    ID: "dctomtour",
    CATEGORY: "early",
    DATE: "2017.10",
    TITLE: "디씨톰 투어",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          디씨톰 투어 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2017-10">2017년 10월</time> ~
          <time dateTime="2017-10">2017년 10월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>태국 바우처 판매를 전문으로 서비스 하는 홈페이지를 개발 했습니다.</p>
        <p>바우처 상세 페이지 디자인도 겸하여 작업 했습니다.</p>
      </div>
    `,
  },
  DCTOMENT: {
    ID: "dctoment",
    CATEGORY: "early",
    DATE: "2017.09",
    TITLE: "DCTOM ENTERTAINMENT",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          DCTOM ENTERTAINMENT 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2017-07">2017년 7월</time> ~
          <time dateTime="2017-09">2017년 9월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript, WordPress
        </p>
      </header>
      <div class="siteDesc">
        <p>DCTOM 아티스트 PR용 엔터테인먼트 홈페이지를 개발 했습니다.</p>
      </div>
    `,
  },
  MARKTOURCAR: {
    ID: "marktourcar",
    CATEGORY: "early",
    DATE: "2017.09",
    TITLE: "마크투어카",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          마크투어카 홈페이지 개발
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2017-07">2017년 7월</time> ~
          <time dateTime="2017-09">2017년 9월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>태국에서 정식 승인 받은 픽업 렌터카, 바우처 판매 서비스를 제공하는 홈페이지를 개발 했습니다.</p>
        <p>바우처 상세 페이지 디자인 작업도 진행 했습니다.</p>
      </div>
    `,
  },
  EDU: {
    ID: "edu",
    CATEGORY: "early",
    DATE: "2017.03",
    TITLE: "어린이 교육 학원 웹사이트",
    SRC: "#",
    DESCRIPTION: `
      <header class="siteHeader">
        <h3>
          <strong class="titItem">
            <span class="emoji">💾</span> 프로젝트 :
          </strong>
          어린이 교육 학원 웹사이트
        </h3>
        <p>
          <strong class="titItem">
            <span class="emoji">⏱️</span> 작업 기간 :
          </strong>
          <time dateTime="2016-08">2016년 8월</time> ~
          <time dateTime="2017-03">2017년 3월</time>
        </p>
        <p class="skill">
          <strong class="titItem">
            <span class="emoji">🛠️</span> 사용기술 :
          </strong>
          HTML, CSS, scss, Javascript
        </p>
      </header>
      <div class="siteDesc">
        <p>여러 어린이 교육 사업자 (속셈 학원, 태권도 도장 등)에 아동 심리 테스트와 동화 서비스를 제공하는 홈페이지를 개발 했습니다.</p>
      </div>
    `,
  },
} as const;

export { projects };
