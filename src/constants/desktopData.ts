const programs = {
  CONTACT: {
    ID: "myPc",
    NAME: "My Profile",
    TYPE: "folder",
    SIZE: {
      width: 840,
      height: 600,
    },
    DESCRIPTION: "girgir's 프로필과 정보를 확인 할 수 있습니다.",
  },
  PROJECTS: {
    ID: "myDoc",
    NAME: "My Projects",
    TYPE: "folder",
    SIZE: {
      width: 840,
      height: 600,
    },
    DESCRIPTION: "참여 및 진행했던 프로젝트 입니다.",
  },
  TRASHCAN: {
    ID: "trashCan",
    NAME: "Recycle Bin",
    TYPE: "folder",
    SIZE: {
      width: 840,
      height: 600,
    },
    DESCRIPTION: "휴지통 입니다.(?)",
  },
  INTERNET: {
    ID: "ie",
    NAME: "Internet\n Explorer",
    TYPE: "internet",
    SIZE: {
      width: 948,
      height: 950,
    },
    DESCRIPTION: "개발한 웹사이트를 볼 수 있습니다.",
  },
  ABOUT_ME: {
    ID: "about",
    NAME: "help",
    TYPE: "application",
    SIZE: {
      width: 820,
      height: 650,
    },
    DESCRIPTION: "포트폴리오 가이드 입니다.",
  },
} as const;

interface itemData {
  ID: string;
  NAME: string;
  TYPE: string;
  DESCRIPTION: string;
  SIZE?: {
    width: number;
    height: number;
  };
  LINK?: string;
}

const contact: { [key: string]: itemData } = {
  PROFILE: {
    ID: "profile",
    NAME: "프로필",
    TYPE: "application",
    SIZE: {
      width: 664,
      height: 772,
    },
    DESCRIPTION: "프로필을 확인 할 수 있습니다.",
  },
  SELF_INTRO: {
    ID: "notepad",
    NAME: "자기소개",
    TYPE: "application",
    SIZE: {
      width: 550,
      height: 450,
    },
    DESCRIPTION: "자기 소개 글 입니다.",
  },
  WANTED: {
    ID: "wanted",
    NAME: "이력서",
    TYPE: "link",
    LINK: "https://girgir.synology.me/dev/Codegrapher.pdf",
    DESCRIPTION: "새 탭으로 원티드 지원서를 엽니다.",
  },
  GITHUB: {
    ID: "github",
    NAME: "Github",
    TYPE: "link",
    LINK: "https://github.com/Park-Jeong-Gil/",
    DESCRIPTION: "새 탭으로 Github를 엽니다.",
  },
} as const;

const works: { [key: string]: itemData } = {
  WEBSITE: {
    ID: "website",
    NAME: "웹사이트",
    TYPE: "application",
    SIZE: {
      width: 700,
      height: 940,
    },
    DESCRIPTION: "개발한 웹사이트 목록을 볼 수 있습니다.",
  },
  DESIGN: {
    ID: "design",
    NAME: "디자인",
    TYPE: "application",
    SIZE: {
      width: 920,
      height: 800,
    },
    DESCRIPTION: "디자인 작업을 볼 수 있습니다.",
  },
} as const;

const recycle = {
  trash: {
    ID: "note1",
    NAME: "TMI (흑역사.ver)",
    TYPE: "alert",
    DESCRIPTION: "친해지면 대방출 합니다.",
  },
  // trash2: {
  //   ID: 'note2',
  //   NAME:'부정적 에너지',
  //   TYPE: 'alert',
  //   DESCRIPTION: '부정적 마인드는 과감히 버립니다.',
  // },
} as const;

// 바탕화면 아이콘 없이 메뉴로만 여는 시스템 창
const system: { [key: string]: itemData } = {
  DISPLAY: {
    ID: "display",
    NAME: "Display Properties",
    TYPE: "application",
    SIZE: {
      width: 404,
      height: 432,
    },
    DESCRIPTION: "바탕화면 배경과 화면 정보를 확인할 수 있습니다.",
  },
  FIND: {
    ID: "find",
    NAME: "Find: All Files",
    TYPE: "application",
    SIZE: {
      width: 600,
      height: 420,
    },
    DESCRIPTION: "프로젝트를 이름과 내용으로 찾습니다.",
  },
  MSDOS: {
    ID: "msdos",
    NAME: "MS-DOS Prompt",
    TYPE: "application",
    SIZE: {
      width: 660,
      height: 440,
    },
    DESCRIPTION: "명령어로 포트폴리오를 둘러봅니다.",
  },
};

export { programs, contact, works, recycle, system };
