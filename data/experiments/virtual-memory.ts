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

export const virtualmemory: ExperimentData = {
  id: 7,
  slug: 'virtual-memory',
  title: 'Virtual Memory',
  topic: 'Memory',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Virtual Memory. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Virtual Memory");'
    }
  ]
};

export default virtualmemory;
