// Sample algorithm data for testing
export const sampleAlgorithms = {
  'bubble-sort': {
    name: 'Bubble Sort',
    description:
      'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    category: 'sorting',
    baseDifficulty: 1,
    challenges: [
      {
        id: 'bubble-1',
        type: 'multiple-choice',
        question:
          'What is the time complexity of Bubble Sort in the worst case?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'],
        correct: 2,
        explanation:
          'Bubble Sort has a worst-case time complexity of O(n²) because it uses nested loops to compare and swap elements.',
        timeLimit: 120,
        hints: [
          'Consider how many comparisons are needed for each element',
          'Think about nested loops in the algorithm',
        ],
      },
      {
        id: 'bubble-2',
        type: 'multiple-choice',
        question: 'In which scenario does Bubble Sort perform best?',
        options: [
          'Random array',
          'Reverse sorted array',
          'Already sorted array',
          'All scenarios are equal',
        ],
        correct: 2,
        explanation:
          'Bubble Sort performs best on already sorted arrays with O(n) complexity when optimized with a flag to detect if any swaps occurred.',
        timeLimit: 90,
        hints: [
          'Think about when the algorithm would do the least work',
          'Consider when no swaps would be needed',
        ],
      },
    ],
  },
  'binary-search': {
    name: 'Binary Search',
    description:
      'Binary Search is an efficient algorithm for finding an item from a sorted list by repeatedly dividing the search interval in half.',
    category: 'searching',
    baseDifficulty: 2,
    challenges: [
      {
        id: 'binary-1',
        type: 'multiple-choice',
        question:
          'What is a prerequisite for using Binary Search?',
        options: [
          'Array must be sorted',
          'Array must have unique elements',
          'Array must be of even length',
          'No prerequisites needed',
        ],
        correct: 0,
        explanation:
          'Binary Search requires the array to be sorted because it relies on comparing the target with the middle element and eliminating half of the search space.',
        timeLimit: 90,
        hints: [
          'Think about how the algorithm divides the search space',
          'What property allows eliminating half the elements?',
        ],
      },
      {
        id: 'binary-2',
        type: 'multiple-choice',
        question: 'What is the time complexity of Binary Search?',
        options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
        correct: 1,
        explanation:
          'Binary Search has O(log n) time complexity because it halves the search space with each iteration.',
        timeLimit: 120,
        hints: [
          'How many times can you divide n by 2?',
          'Think about the height of a binary tree',
        ],
      },
    ],
  },
  'quick-sort': {
    name: 'Quick Sort',
    description:
      'Quick Sort is an efficient, divide-and-conquer sorting algorithm that works by selecting a pivot element and partitioning the array around it.',
    category: 'sorting',
    baseDifficulty: 3,
    challenges: [
      {
        id: 'quick-1',
        type: 'multiple-choice',
        question: 'What is the average time complexity of Quick Sort?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correct: 1,
        explanation:
          'Quick Sort has an average time complexity of O(n log n) due to its divide-and-conquer approach with balanced partitions.',
        timeLimit: 120,
        hints: [
          'Consider the divide and conquer strategy',
          'How deep is the recursion tree on average?',
        ],
      },
      {
        id: 'quick-2',
        type: 'multiple-choice',
        question:
          'When does Quick Sort exhibit its worst-case performance of O(n²)?',
        options: [
          'Random array',
          'Already sorted array with bad pivot selection',
          'Array with duplicates',
          'Never exhibits O(n²)',
        ],
        correct: 1,
        explanation:
          'Quick Sort degrades to O(n²) when the pivot is poorly chosen (e.g., always smallest or largest), creating unbalanced partitions.',
        timeLimit: 150,
        hints: [
          'Think about unbalanced partitions',
          'What happens if the pivot is always the minimum or maximum?',
        ],
      },
    ],
  },
  'merge-sort': {
    name: 'Merge Sort',
    description:
      'Merge Sort is a stable, divide-and-conquer sorting algorithm that divides the array into halves, sorts them, and merges them back together.',
    category: 'sorting',
    baseDifficulty: 3,
    challenges: [
      {
        id: 'merge-1',
        type: 'multiple-choice',
        question: 'What is the space complexity of Merge Sort?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correct: 2,
        explanation:
          'Merge Sort requires O(n) auxiliary space for the temporary arrays used during the merge process.',
        timeLimit: 120,
        hints: [
          'Consider the temporary arrays needed',
          'How much extra space is used for merging?',
        ],
      },
    ],
  },
  'linear-search': {
    name: 'Linear Search',
    description:
      'Linear Search is a simple search algorithm that checks every element in the list sequentially until the target is found.',
    category: 'searching',
    baseDifficulty: 1,
    challenges: [
      {
        id: 'linear-1',
        type: 'multiple-choice',
        question: 'What is the worst-case time complexity of Linear Search?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correct: 2,
        explanation:
          'Linear Search has O(n) worst-case complexity as it may need to check every element in the array.',
        timeLimit: 90,
        hints: [
          'What if the element is at the end?',
          'How many comparisons in the worst case?',
        ],
      },
    ],
  },
  'dijkstra': {
    name: "Dijkstra's Algorithm",
    description:
      "Dijkstra's algorithm finds the shortest path between nodes in a graph with non-negative edge weights.",
    category: 'graph',
    baseDifficulty: 4,
    challenges: [
      {
        id: 'dijkstra-1',
        type: 'multiple-choice',
        question: 'What data structure is commonly used to implement Dijkstra\'s algorithm efficiently?',
        options: ['Stack', 'Queue', 'Priority Queue', 'Array'],
        correct: 2,
        explanation:
          'A priority queue (min-heap) is used to efficiently select the next vertex with minimum distance.',
        timeLimit: 150,
        hints: [
          'What structure helps find minimum values quickly?',
          'Think about selecting the next closest vertex',
        ],
      },
    ],
  },
};
