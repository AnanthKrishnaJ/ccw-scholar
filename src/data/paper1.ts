import { Question } from './questions';

export const paper1: Question[] = [
  {
    id: 'p1_1',
    text: '1. “MOVE Y, A” is a two address instruction.\n2. “MUL T, D, E” is a three address instruction.\nState True or False',
    options: ['1-True, 2-True', '1-True, 2-False', '1-False, 2-True', '1-False, 2-False'],
    answer: '1-True, 2-True'
  },
  {
    id: 'p1_2',
    text: '…….architecture is also known as systolic arrays for pipelined execution of specific algorithms.',
    options: ['MISD', 'SISD', 'SIMD', 'MIMD'],
    answer: 'MISD'
  },
  {
    id: 'p1_3',
    text: 'A _______________ interrupt is a system that establishes a priority over sources to determine which condition to service first.',
    options: ['software.', 'hardware.', 'priority.', 'device.'],
    answer: 'priority.'
  },
  {
    id: 'p1_4',
    text: '1. Program Counter (PC) holds the address of the next instruction to be fetched.\n2. Instruction Register (IR) holds the last instruction fetched.\nState True or False',
    options: ['1-True, 2-True', '1-True, 2-False', '1-False, 2-True', '1-False, 2-False'],
    answer: '1-True, 2-True'
  },
  {
    id: 'p1_5',
    text: 'Both the CISC and RISC architectures have been developed to reduce the ……………….',
    options: ['Time delay', 'Semantic gap', 'Cost', 'All of the mentioned'],
    answer: 'Semantic gap'
  },
  {
    id: 'p1_6',
    text: '………………. is a binary code of a group of elements consisting of 10 decimal digits, the 26 letters of the alphabet and a certain number of special symbols such as $.',
    options: ['Alphanumeric code.', 'Decimal code.', 'Error detection code.', 'Reflected code.'],
    answer: 'Alphanumeric code.'
  },
  {
    id: 'p1_7',
    text: 'The CPU responds to the interrupt signal by storing the ……... address from program counter.',
    options: ['stack.', 'memory.', 'return.', 'I/O.'],
    answer: 'return.'
  },
  {
    id: 'p1_8',
    text: 'To reduce the memory access time we generally make use of …………',
    options: ['SDRAM’s', 'Heaps', 'Cache’s', 'Higher capacity RAM’s'],
    answer: 'Cache’s'
  },
  {
    id: 'p1_9',
    text: 'In a 4M-bit chip organisation has a total of 19 external connections, then it has _______ address lines if 8 data lines are there.',
    options: ['2', '5', '9', '8'],
    answer: '8'
  },
  {
    id: 'p1_10',
    text: 'While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ……. ',
    options: ['Id', 'Word', 'Tag', 'Block'],
    answer: 'Tag'
  },
  {
    id: 'p1_11',
    text: 'What would be the asymptotic time complexity to find an element in the linked list?',
    options: ['O(1)', 'O(n)', 'O(n²)', 'O(n⁴)'],
    answer: 'O(n)'
  },
  {
    id: 'p1_12',
    text: 'If several elements are competing for the same bucket in the hash table, what is it called?',
    options: ['Diffusion', 'Replication', 'Collision', 'Duplication'],
    answer: 'Collision'
  },
  {
    id: 'p1_13',
    text: 'What is the value of the postfix expression 6 3 2 4 + – *? (Consider the numbers as single digit)',
    options: ['18', '24', '-24', '-18'],
    answer: '-18'
  },
  {
    id: 'p1_14',
    text: 'The following code belongs to which condition of a tree .\nif(ptr->left == NULL && ptr->right == NULL)',
    options: ['inserting a node', 'searching of a node', 'node with zero child', 'finding parent of a node'],
    answer: 'node with zero child'
  },
  {
    id: 'p1_15',
    text: 'In a stack, if a user tries to remove an element from empty stack it is called ........................',
    options: ['Empty collection', 'Overflow', 'Garbage Collection', 'Underflow'],
    answer: 'Underflow'
  },
  {
    id: 'p1_16',
    text: 'A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as a ........................',
    options: ['Stack', 'Queue', 'Tree', 'Linked List'],
    answer: 'Queue'
  },
  {
    id: 'p1_17',
    text: 'A normal queue, if implemented using an array of size MAX_SIZE, gets full when ................',
    options: ['Rear = MAX_SIZE – 1', 'Front = (rear + 1) mod MAX_SIZE', 'Front = rear + 1', 'Rear = front'],
    answer: 'Rear = MAX_SIZE – 1'
  },
  {
    id: 'p1_18',
    text: 'Consider the following data and specify which one is Preorder Traversal Sequence, Inorder and Postorder sequences.\nS1: N, M, P, O, Q\nS2: N, P, Q, O, M\nS3: M, N, O, P, Q',
    options: [
      'S1 is preorder, S2 is inorder and S3 is postorder',
      'S1 is inorder, S2 is preorder and S3 is postorder',
      'S1 is inorder, S2 is postorder and S3 is preorder',
      'S1 is postorder, S2 is inorder and S3 is preorder'
    ],
    answer: 'S1 is inorder, S2 is postorder and S3 is preorder'
  },
  {
    id: 'p1_19',
    text: 'Which of the following properties are obeyed by all three tree – traversals?',
    options: [
      'Left subtrees are visited before right subtrees',
      'Right subtrees are visited before left subtrees',
      'Root node is visited before left subtree',
      'Root node is visited before right subtree'
    ],
    answer: 'Left subtrees are visited before right subtrees'
  },
  {
    id: 'p1_20',
    text: 'The number of elements in the adjacency matrix of a graph having 7 vertices is',
    options: ['7', '14', '36', 'None of these'],
    answer: 'None of these'
  },
  {
    id: 'p1_21',
    text: 'Which is the initial program that runs when a computer is power up or rebooted',
    options: ['Bootstrap program', 'Operating system', 'Device Driver', 'All of the above'],
    answer: 'Bootstrap program'
  },
  {
    id: 'p1_22',
    text: 'Which among the following are functions of an OS?',
    options: ['Interface between user and hardware', 'Resource allocator', 'Memory management', 'All of the above'],
    answer: 'All of the above'
  },
  {
    id: 'p1_23',
    text: 'In ………………system, each processor is given a predefined task. There is a master processor that gives instruction to all the other processor.',
    options: ['Symmetric Multiprocessors', 'Asymmetric Multiprocessors', 'Hard real Time operating system', 'Soft real time operating system'],
    answer: 'Asymmetric Multiprocessors'
  },
  {
    id: 'p1_24',
    text: 'Time required by a process for CPU execution is called',
    options: ['Arrival time', 'Completion time', 'Burst time', 'None of the above'],
    answer: 'Burst time'
  },
  {
    id: 'p1_25',
    text: 'The strategy of making processes that are logically runnable to be temporarily suspended is called…',
    options: ['Non preemptive scheduling', 'Preemptive scheduling', 'shortest job first', 'First come First served'],
    answer: 'Preemptive scheduling'
  },
  {
    id: 'p1_26',
    text: 'A deadlock avoidance algorithm, Resource allocation state ids defined by…………….',
    options: ['The number of available resources', 'The number of allocated resources', 'The maximum demands of the processes', 'All of the above'],
    answer: 'All of the above'
  },
  {
    id: 'p1_27',
    text: 'When a process are loaded and removed from memory, the free memory space is broken into little pieces. This issue is termed as.',
    options: ['Paging', 'Fragmentation', 'Process Scheduling', 'Segmentation'],
    answer: 'Fragmentation'
  },
  {
    id: 'p1_28',
    text: 'Which of the following is a process of swapping in the virtual memory system?',
    options: ['Demand Paging', 'Page Fault', 'Thrashing', 'Process Scheduling'],
    answer: 'Demand Paging'
  },
  {
    id: 'p1_29',
    text: 'Which of the following results in the least number of page faults',
    options: ['First In First Out Algorithm', 'Last In First Out Algorithm', 'Optimal Page Replacement Algorithm', 'Least Recently Used (LRU) Page Replacement Algorithm'],
    answer: 'Optimal Page Replacement Algorithm'
  },
  {
    id: 'p1_30',
    text: 'In the bounded buffer problem, must maintain the count for ……..',
    options: ['The number of empty and full containers', 'The number of empty and full memory spaces', 'The number of empty and full queues', 'None of the above'],
    answer: 'The number of empty and full containers'
  },
  {
    id: 'p1_31',
    text: 'Which of the following is a component of Artificial Intelligence?',
    options: ['Learning', 'Training', 'Designing', 'Puzzling'],
    answer: 'Learning'
  },
  {
    id: 'p1_32',
    text: 'What is the function of an Artificial Intelligence “Agent”?',
    options: ['Mapping of goal sequence to an action', 'Work without the direct interference of the people', 'Mapping of percept sequence to an action', 'Mapping of environment sequence to an action'],
    answer: 'Mapping of percept sequence to an action'
  },
  {
    id: 'p1_33',
    text: 'Which of the following machine requires input from the humans but can interpret the outputs themselves?',
    options: ['Actuators', 'Sensor', 'Agents', 'AI system'],
    answer: 'AI system'
  },
  {
    id: 'p1_34',
    text: 'Which values are independent in minimax search algorithm?',
    options: ['Pruned leaves x and y', 'Every states are dependant', 'Root is independent', 'None of the mentioned'],
    answer: 'Pruned leaves x and y'
  },
  {
    id: 'p1_35',
    text: 'Which value is assigned to alpha and beta in the alpha-beta pruning?',
    options: ['Alpha = max', 'Beta = min', 'Beta = max', 'Both Alpha = max & Beta = min'],
    answer: 'Both Alpha = max & Beta = min'
  },
  {
    id: 'p1_36',
    text: 'Which is used to construct the complex sentences?',
    options: ['Symbols', 'Connectives', 'Logical connectives', 'All of the mentioned'],
    answer: 'Logical connectives'
  },
  {
    id: 'p1_37',
    text: 'Translate the following statement into First order logic. “For every a, if a is a philosopher, then a is a scholar”',
    options: [
      '∀ a philosopher(a) scholar(a)',
      '∃ a philosopher(a) scholar(a)',
      'All of the mentioned',
      'None of the mentioned'
    ],
    answer: '∀ a philosopher(a) scholar(a)'
  },
  {
    id: 'p1_38',
    text: 'Which are needed to compute the logical inference algorithm?',
    options: ['Logical equivalence', 'Validity', 'Satisfiability', 'All of the mentioned'],
    answer: 'All of the mentioned'
  },
  {
    id: 'p1_39',
    text: 'Which one of the following is the 5 big ideas of AI?',
    options: ['Perception', 'Human-AI Interaction', 'Societal Impact', 'All of the above'],
    answer: 'All of the above'
  },
  {
    id: 'p1_40',
    text: 'To which depth does the alpha-beta pruning can be applied?',
    options: ['10 states', '8 States', '6 States', 'Any depth'],
    answer: 'Any depth'
  },
  {
    id: 'p1_41',
    text: 'The values appearing in given attributes of any tuple in the referencing relation must likewise occur in specified attributes of at least one tuple in the referenced relation, according to ……….. integrity constraint.',
    options: ['Referential', 'Primary', 'Referencing', 'Specific'],
    answer: 'Referential'
  },
  {
    id: 'p1_42',
    text: '______________ is a set of one or more attributes taken collectively to uniquely identify a record.',
    options: ['Primary Key', 'Foreign key', 'Super key', 'Candidate key'],
    answer: 'Super key'
  },
  {
    id: 'p1_43',
    text: 'What are the different events in Triggers?',
    options: ['Define, Create', 'Drop, Comment', 'Insert, Update, Delete', 'Select, Commit'],
    answer: 'Insert, Update, Delete'
  },
  {
    id: 'p1_44',
    text: '………….. operations do not preserve non-matched tuples.',
    options: ['Left outer join', 'Inner join', 'Natural join', 'Right outer join'],
    answer: 'Inner join'
  },
  {
    id: 'p1_45',
    text: 'Which of the following is not the utility of DBMS?\ni) Backup ii) Loading iii) Process Organization iv) File organization',
    options: ['i, ii, and iv only', 'i, ii and iii only', 'i, iii and iv only', 'i, ii, iii, and iv'],
    answer: 'i, ii, iii, and iv'
  },
  {
    id: 'p1_46',
    text: 'For designing a normal RDBMS which of the following normal form is considered adequate?',
    options: ['4NF', '3NF', '2NF', '5NF'],
    answer: '3NF'
  },
  {
    id: 'p1_47',
    text: 'Consider the relation R (A, B, C, D, E) with the following functional dependencies: ABC -> DE and D ->AB. The maximum number of super keys for R is',
    options: ['3', '2', '8', '9'],
    answer: '8'
  },
  {
    id: 'p1_48',
    text: 'Which-one of the following statements about normal forms is FALSE?',
    options: [
      'BCNF is stricter than 3 NF',
      'Lossless, dependency-preserving decomposition into 3 NF is always possible',
      'Loss less, dependency – preserving decomposition into BCNF is always possible',
      'Any relation with two attributes is BCNF'
    ],
    answer: 'Loss less, dependency – preserving decomposition into BCNF is always possible'
  },
  {
    id: 'p1_49',
    text: 'Which refers to a property of computer to run several operation simultaneously and possible as computers await response of each other?',
    options: ['Concurrency', 'Deadlock', 'Backup', 'Recovery'],
    answer: 'Concurrency'
  },
  {
    id: 'p1_50',
    text: 'The database system must take special actions to ensure that transactions operate properly without interference from concurrently executing database statements. This property is referred to as ……..',
    options: ['Atomicity', 'Durability', 'Isolation', 'All of the mentioned'],
    answer: 'Isolation'
  }
];
