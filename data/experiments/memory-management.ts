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

export const memorymanagement: ExperimentData = {
  id: 6,
  slug: 'memory-management',
  title: 'Memory Management',
  topic: 'Memory',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Memory Management. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Memory Management");'
    }
  ]
};

export default memorymanagement;
