export const HOME_PATH = '~/Jon';

export const terminalLines = [
  {
    path: '~/Jon/Skills',
    input: 'ls',
    results: [
      'React',
      'TypeScript',
      'Go',
      'HTML',
      'CSS',
      'tailwind',
      'Node',
      'Github_Actions',
      'Turborepo',
      'SCSS',
      'AWS',
      'gRPC',
      'PostgreSQL',
      'Terraform',
      'SST',
      'Pulumi',
      'GraphQL',
      'Kotlin',
      'Jetpack_Compose',
      'Web_Components',
    ],
  },
  {
    path: '~/Jon/Skills',
    input: 'cd ..',
    results: [],
  },
  {
    path: '~/Jon',
    input: 'ls',
    results: ['Skills', 'My_Work'],
  },
  {
    path: '~/Jon',
    input: 'cd My_Work',
    results: [],
  },
  {
    path: '~/Jon/My_Work',
    input: 'ls',
    results: [
      'American_Express',
      'Always_Shining_ABA',
      'Center',
      'optimize_health',
      'Inovalon',
      'RBI',
      'Burger_King',
      'Popeyes',
      'Tim_Hortons',
      'CareCloud',
    ],
  },
  {
    path: '~/Jon/My_Work',
    input: 'cd ..',
    results: [],
  },
];

export const suggestions = ['ls Skills', 'ls My_Work', 'whoami', 'cat cat.gif'];

export type CommandOutput = {
  results: string[];
  message?: string;
  image?: { src: string; alt: string; type: string; height: number; width: number };
};

export type CommandLine = { path: string; input: string } & CommandOutput;

// The intro already lists every directory, so its results double as the file system
const directories = ['Skills', 'My_Work'];

const findDirectory = (name: string) =>
  directories.find(
    (directory) => directory.toLowerCase() === name.replace(/\/$/, '').toLowerCase(),
  );

const listPath = (path: string) =>
  terminalLines.find((line) => line.path === path && line.input === 'ls')?.results ?? [];

export const runCommand = (input: string, path: string): CommandOutput & { nextPath: string } => {
  const [command, ...args] = input.trim().split(/\s+/);
  const arg = args.join(' ');
  const directory = findDirectory(arg);
  const output = { nextPath: path, results: [] };

  switch (command) {
    case '':
      return output;
    case 'ls':
      if (arg && !directory) {
        return { ...output, message: `ls: ${arg}: No such file or directory` };
      }
      return { ...output, results: listPath(directory ? `${HOME_PATH}/${directory}` : path) };
    case 'cd':
      if (['', '~', '..'].includes(arg)) return { ...output, nextPath: HOME_PATH };
      if (directory) return { ...output, nextPath: `${HOME_PATH}/${directory}` };
      return { ...output, message: `cd: no such file or directory: ${arg}` };
    case 'whoami':
      return { ...output, message: 'Jon Rose, VP of Engineering at American Express' };
    case 'cat':
      if (arg === 'cat.gif') {
        return {
          ...output,
          image: {
            src: '/images/cat.gif',
            alt: 'A black cat with its head tilted at a tap',
            type: 'image/gif',
            height: 153,
            width: 221,
          },
        };
      }
      return { ...output, message: `cat: ${arg}: No such file or directory` };
    case 'mkdir':
      return { ...output, message: 'mkdir: Permission denied' };
    default:
      return { ...output, message: `command not found: ${command}` };
  }
};
