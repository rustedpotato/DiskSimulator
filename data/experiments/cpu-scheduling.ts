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

export const cpuscheduling: ExperimentData = {
  id: 3,
  slug: 'cpu-scheduling',
  title: 'CPU Scheduling',
  topic: 'CPU',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of CPU Scheduling. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("CPU Scheduling");'
    }
  ]
};

export default cpuscheduling;
