export type AlgorithmInput = {
  diskSize: number;
  head: number;
  queue: number[];
  direction?: 'left' | 'right';
};

export type AlgorithmOutput = {
  path: number[];
  totalSeekTime: number;
};

export function fcfs({ head, queue }: AlgorithmInput): AlgorithmOutput {
  const path = [head, ...queue];
  let totalSeekTime = 0;
  for (let i = 0; i < path.length - 1; i++) {
    totalSeekTime += Math.abs(path[i] - path[i + 1]);
  }
  return { path, totalSeekTime };
}

export function sstf({ head, queue }: AlgorithmInput): AlgorithmOutput {
  const path = [head];
  const pending = [...queue];
  let totalSeekTime = 0;
  let current = head;

  while (pending.length > 0) {
    let closestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < pending.length; i++) {
      const distance = Math.abs(current - pending[i]);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = i;
      }
    }

    const next = pending.splice(closestIdx, 1)[0];
    path.push(next);
    totalSeekTime += minDistance;
    current = next;
  }

  return { path, totalSeekTime };
}

export function scan({ diskSize, head, queue, direction = 'right' }: AlgorithmInput): AlgorithmOutput {
  const atHead = queue.filter((q) => q === head);
  const left = queue.filter((q) => q < head).sort((a, b) => a - b);
  const right = queue.filter((q) => q > head).sort((a, b) => a - b);

  const path = [head, ...atHead];
  let totalSeekTime = 0;
  let current = head;

  if (direction === 'right') {
    for (const q of right) {
      path.push(q);
      totalSeekTime += Math.abs(current - q);
      current = q;
    }
    if (left.length > 0) {
      path.push(diskSize - 1);
      totalSeekTime += Math.abs(current - (diskSize - 1));
      current = diskSize - 1;

      for (let i = left.length - 1; i >= 0; i--) {
        path.push(left[i]);
        totalSeekTime += Math.abs(current - left[i]);
        current = left[i];
      }
    }
  } else {
    for (let i = left.length - 1; i >= 0; i--) {
      path.push(left[i]);
      totalSeekTime += Math.abs(current - left[i]);
      current = left[i];
    }
    if (right.length > 0) {
      path.push(0);
      totalSeekTime += Math.abs(current - 0);
      current = 0;

      for (const q of right) {
        path.push(q);
        totalSeekTime += Math.abs(current - q);
        current = q;
      }
    }
  }

  return { path, totalSeekTime };
}

export function cscan({ diskSize, head, queue, direction = 'right' }: AlgorithmInput): AlgorithmOutput {
  const atHead = queue.filter((q) => q === head);
  const left = queue.filter((q) => q < head).sort((a, b) => a - b);
  const right = queue.filter((q) => q > head).sort((a, b) => a - b);

  const path = [head, ...atHead];
  let totalSeekTime = 0;
  let current = head;

  if (direction === 'right') {
    for (const q of right) {
      path.push(q);
      totalSeekTime += Math.abs(current - q);
      current = q;
    }
    if (left.length > 0) {
      path.push(diskSize - 1);
      totalSeekTime += Math.abs(current - (diskSize - 1));
      
      path.push(0);
      totalSeekTime += (diskSize - 1); // jump distance
      current = 0;

      for (const q of left) {
        path.push(q);
        totalSeekTime += Math.abs(current - q);
        current = q;
      }
    }
  } else {
    for (let i = left.length - 1; i >= 0; i--) {
      path.push(left[i]);
      totalSeekTime += Math.abs(current - left[i]);
      current = left[i];
    }
    if (right.length > 0) {
      path.push(0);
      totalSeekTime += Math.abs(current - 0);
      
      path.push(diskSize - 1);
      totalSeekTime += (diskSize - 1); // jump distance
      current = diskSize - 1;

      for (let i = right.length - 1; i >= 0; i--) {
        path.push(right[i]);
        totalSeekTime += Math.abs(current - right[i]);
        current = right[i];
      }
    }
  }

  return { path, totalSeekTime };
}

export function look({ head, queue, direction = 'right' }: AlgorithmInput): AlgorithmOutput {
  const atHead = queue.filter((q) => q === head);
  const left = queue.filter((q) => q < head).sort((a, b) => a - b);
  const right = queue.filter((q) => q > head).sort((a, b) => a - b);

  const path = [head, ...atHead];
  let totalSeekTime = 0;
  let current = head;

  if (direction === 'right') {
    for (const q of right) {
      path.push(q);
      totalSeekTime += Math.abs(current - q);
      current = q;
    }
    if (left.length > 0) {
      for (let i = left.length - 1; i >= 0; i--) {
        path.push(left[i]);
        totalSeekTime += Math.abs(current - left[i]);
        current = left[i];
      }
    }
  } else {
    for (let i = left.length - 1; i >= 0; i--) {
      path.push(left[i]);
      totalSeekTime += Math.abs(current - left[i]);
      current = left[i];
    }
    if (right.length > 0) {
      for (const q of right) {
        path.push(q);
        totalSeekTime += Math.abs(current - q);
        current = q;
      }
    }
  }

  return { path, totalSeekTime };
}

export function clook({ head, queue, direction = 'right' }: AlgorithmInput): AlgorithmOutput {
  const atHead = queue.filter((q) => q === head);
  const left = queue.filter((q) => q < head).sort((a, b) => a - b);
  const right = queue.filter((q) => q > head).sort((a, b) => a - b);

  const path = [head, ...atHead];
  let totalSeekTime = 0;
  let current = head;

  if (direction === 'right') {
    for (const q of right) {
      path.push(q);
      totalSeekTime += Math.abs(current - q);
      current = q;
    }
    if (left.length > 0) {
      for (const q of left) {
        path.push(q);
        totalSeekTime += Math.abs(current - q);
        current = q;
      }
    }
  } else {
    for (let i = left.length - 1; i >= 0; i--) {
      path.push(left[i]);
      totalSeekTime += Math.abs(current - left[i]);
      current = left[i];
    }
    if (right.length > 0) {
      for (let i = right.length - 1; i >= 0; i--) {
        path.push(right[i]);
        totalSeekTime += Math.abs(current - right[i]);
        current = right[i];
      }
    }
  }

  return { path, totalSeekTime };
}
