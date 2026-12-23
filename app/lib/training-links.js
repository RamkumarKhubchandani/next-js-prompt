export function getTrainingLinksForSkill(skillId) {
  const id = String(skillId || '').trim().toLowerCase();
  let links = [];

  if (id === 'react' || id === 'nextjs' || id === 'redux' || id === 'zustand') {
    links = [
      {
        href: '/training/react-training',
        label: 'React Training: 1:1 and group',
      },
    ];
  } else if (
    id === 'node' ||
    id === 'mongodb' ||
    id === 'fullstack' ||
    id === 'web-development' ||
    id === 'javascript' ||
    id === 'typescript'
  ) {
    links = [
      {
        href: '/training/full-stack-mern-training',
        label: 'Full Stack MERN Training: 1:1 and group',
      },
    ];
  } else if (id === 'playwright') {
    links = [
      {
        href: '/training/playwright-typescript-training',
        label: 'Playwright with TypeScript Training',
      },
      {
        href: '/training/playwright-java-training',
        label: 'Playwright with Java Training',
      },
    ];
  } else if (id === 'python') {
    links = [
      {
        href: '/training/python-fastapi-training',
        label: 'Python and FastAPI Training: 1:1',
      },
    ];
  }

  if (links.length === 0) {
    return [];
  }

  return [
    ...links,
    { href: '/training', label: 'All training programs' },
  ].slice(0, 3);
}
