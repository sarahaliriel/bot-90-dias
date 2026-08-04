export const roleGroups = {
  colors: {
    green: { value: 'color_green', name: 'verde', id: process.env.ROLE_COLOR_GREEN },
    orange: { value: 'color_orange', name: 'laranja', id: process.env.ROLE_COLOR_ORANGE },
    yellow: { value: 'color_yellow', name: 'amarelo', id: process.env.ROLE_COLOR_YELLOW },
    purple: { value: 'color_purple', name: 'roxo', id: process.env.ROLE_COLOR_PURPLE },
    blue: { value: 'color_blue', name: 'azul', id: process.env.ROLE_COLOR_BLUE },
    pink: { value: 'color_pink', name: 'rosa', id: process.env.ROLE_COLOR_PINK },
    red: { value: 'color_red', name: 'vermelho', id: process.env.ROLE_COLOR_RED },
    black: { value: 'color_black', name: 'preto', id: process.env.ROLE_COLOR_BLACK },
    white: { value: 'color_white', name: 'branco', id: process.env.ROLE_COLOR_WHITE },
  },
  technologies: {
    java: { value: 'tech_java', name: 'java', id: process.env.ROLE_TECH_JAVA },
    csharp: { value: 'tech_csharp', name: 'c#', id: process.env.ROLE_TECH_CSHARP },
    cpp: { value: 'tech_cpp', name: 'c/c++', id: process.env.ROLE_TECH_CPP },
    php: { value: 'tech_php', name: 'php', id: process.env.ROLE_TECH_PHP },
    nextjs: { value: 'tech_nextjs', name: 'next.js', id: process.env.ROLE_TECH_NEXTJS },
    javascript: {
      value: 'tech_javascript',
      name: 'javascript',
      id: process.env.ROLE_TECH_JAVASCRIPT,
    },
    react: { value: 'tech_react', name: 'react', id: process.env.ROLE_TECH_REACT },
    nodejs: { value: 'tech_nodejs', name: 'node.js', id: process.env.ROLE_TECH_NODEJS },
    typescript: {
      value: 'tech_typescript',
      name: 'typescript',
      id: process.env.ROLE_TECH_TYPESCRIPT,
    },
    go: { value: 'tech_go', name: 'go', id: process.env.ROLE_TECH_GO },
    rust: { value: 'tech_rust', name: 'rust', id: process.env.ROLE_TECH_RUST },
    python: { value: 'tech_python', name: 'python', id: process.env.ROLE_TECH_PYTHON },
    linux: { value: 'tech_linux', name: 'linux', id: process.env.ROLE_TECH_LINUX },
    figma: { value: 'tech_figma', name: 'figma', id: process.env.ROLE_TECH_FIGMA },
  },
  pings: {
    studyCalls: {
      value: 'ping_study_calls',
      name: 'calls de estudo',
      id: process.env.ROLE_PING_STUDY_CALLS,
    },
    questions: {
      value: 'ping_questions',
      name: 'tirar dúvidas',
      id: process.env.ROLE_PING_QUESTIONS,
    },
    news: { value: 'ping_news', name: 'novidades', id: process.env.ROLE_PING_NEWS },
  },
  areas: {
    programming: {
      value: 'area_programming',
      name: 'programação',
      id: process.env.ROLE_AREA_PROGRAMMING,
    },
    cybersecurity: {
      value: 'area_cybersecurity',
      name: 'cybersegurança',
      id: process.env.ROLE_AREA_CYBERSECURITY,
    },
    school: {
      value: 'area_school',
      name: 'matéria escolar',
      id: process.env.ROLE_AREA_SCHOOL,
    },
    languages: {
      value: 'area_languages',
      name: 'idiomas',
      id: process.env.ROLE_AREA_LANGUAGES,
    },
    design: { value: 'area_design', name: 'design', id: process.env.ROLE_AREA_DESIGN },
    other: {
      value: 'area_other',
      name: 'estudando outro tema',
      id: process.env.ROLE_AREA_OTHER,
    },
  },
};
