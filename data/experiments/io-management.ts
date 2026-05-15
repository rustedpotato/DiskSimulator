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

export const iomanagement: ExperimentData = {
  id: 9,
  slug: 'io-management',
  title: 'I/O Management',
  topic: 'I/O',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of I/O Management. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("I/O Management");'
    }
  ]
};

export default iomanagement;
