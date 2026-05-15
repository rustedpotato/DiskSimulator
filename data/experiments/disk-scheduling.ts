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

export const diskscheduling: ExperimentData = {
  id: 10,
  slug: 'disk-scheduling',
  title: 'Disk Scheduling',
  topic: 'Storage',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Disk Scheduling. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Disk Scheduling");'
    }
  ]
};

export default diskscheduling;
