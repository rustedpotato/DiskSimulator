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

export const interprocesscommunication: ExperimentData = {
  id: 4,
  slug: 'inter-process-communication',
  title: 'IPC',
  topic: 'IPC',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of IPC. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("IPC");'
    }
  ]
};

export default interprocesscommunication;
