const fs = require('fs');
const path = require('path');

const experiments = [
  { id: 1, slug: 'linux-basics', title: 'Linux Commands', topic: 'Linux Basics' },
  { id: 2, slug: 'process-management', title: 'Process Management', topic: 'Processes' },
  { id: 3, slug: 'cpu-scheduling', title: 'CPU Scheduling', topic: 'CPU' },
  { id: 4, slug: 'inter-process-communication', title: 'IPC', topic: 'IPC' },
  { id: 5, slug: 'deadlock', title: 'Deadlock Detection', topic: 'Deadlocks' },
  { id: 6, slug: 'memory-management', title: 'Memory Management', topic: 'Memory' },
  { id: 7, slug: 'virtual-memory', title: 'Virtual Memory', topic: 'Memory' },
  { id: 8, slug: 'file-systems', title: 'File Systems', topic: 'Storage' },
  { id: 9, slug: 'io-management', title: 'I/O Management', topic: 'I/O' },
  { id: 10, slug: 'disk-scheduling', title: 'Disk Scheduling', topic: 'Storage' }
];

const dir = path.join(__dirname, 'data', 'experiments');

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

experiments.forEach(exp => {
  const content = `export type ExperimentData = {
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

export const ${exp.slug.replace(/-/g, '')}: ExperimentData = {
  id: ${exp.id},
  slug: '${exp.slug}',
  title: '${exp.title}',
  topic: '${exp.topic}',
  theory: [
    {
      heading: 'Introduction',
      body: 'This section covers the fundamental concepts of ${exp.title}. Understanding these principles is crucial for building robust operating systems.'
    },
    {
      heading: 'Core Concepts',
      body: 'Here we discuss the underlying mechanisms.',
      codeBlock: '// Example snippet\\nconsole.log("${exp.title}");'
    }
  ]
};

export default ${exp.slug.replace(/-/g, '')};
`;
  fs.writeFileSync(path.join(dir, `${exp.slug}.ts`), content);
});

const indexContent = experiments.map(exp => `export { default as ${exp.slug.replace(/-/g, '')} } from './${exp.slug}';`).join('\n') + '\n\n' +
`export const allExperiments = [
${experiments.map(exp => `  '${exp.slug}'`).join(',\n')}
];`;

fs.writeFileSync(path.join(dir, 'index.ts'), indexContent);
