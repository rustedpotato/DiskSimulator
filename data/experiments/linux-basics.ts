export type ExperimentData = {
  id: number;
  slug: string;
  title: string;
  topic: string;
  theory: {
    heading: string;
    body: string;
    codeBlock?: string;
    table?: { headers: string[], rows: string[][] };
  }[];
};

export const linuxbasics: ExperimentData = {
  id: 1,
  slug: 'linux-basics',
  title: 'Linux Commands',
  topic: 'Linux Basics',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Linux Commands. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Linux Commands");'
    }
  ]
};

export default linuxbasics;
