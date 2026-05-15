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

export const deadlock: ExperimentData = {
  id: 5,
  slug: 'deadlock',
  title: 'Deadlock Detection',
  topic: 'Deadlocks',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of Deadlock Detection. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("Deadlock Detection");'
    }
  ]
};

export default deadlock;
