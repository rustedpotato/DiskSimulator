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

export const filesystems: ExperimentData = {
  id: 8,
  slug: 'file-systems',
  title: 'File Systems',
  topic: 'Storage',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of File Systems. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\nconsole.log("File Systems");'
    }
  ]
};

export default filesystems;
