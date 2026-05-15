export { default as linuxbasics } from './linux-basics';
export { default as processmanagement } from './process-management';
export { default as cpuscheduling } from './cpu-scheduling';
export { default as interprocesscommunication } from './inter-process-communication';
export { default as deadlock } from './deadlock';
export { default as memorymanagement } from './memory-management';
export { default as virtualmemory } from './virtual-memory';
export { default as filesystems } from './file-systems';
export { default as iomanagement } from './io-management';
export { default as diskscheduling } from './disk-scheduling';

export const allExperiments = [
  'linux-basics',
  'process-management',
  'cpu-scheduling',
  'inter-process-communication',
  'deadlock',
  'memory-management',
  'virtual-memory',
  'file-systems',
  'io-management',
  'disk-scheduling'
];