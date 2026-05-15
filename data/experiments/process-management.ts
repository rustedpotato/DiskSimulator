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

export const processmanagement: ExperimentData = {
  id: 2,
  slug: 'process-management',
  title: 'Process Management',
  topic: 'Processes',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Process Management. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Process Management");'
    }
  ]
};

export default processmanagement;
