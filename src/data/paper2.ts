import { Question } from './questions';

export const paper2: Question[] = [
  {
    id: 'p2_1',
    text: 'Which of the following is used in main memory?',
    options: ['DDR', 'DRAM', 'SRAM', 'PRAM'],
    answer: 'DRAM'
  },
  {
    id: 'p2_2',
    text: 'The interrupt service mechanism in which the requesting device identifies itself to the processor to be serviced is',
    options: ['Polling', 'Vectored interrupts', 'Interrupt nesting', 'none of these'],
    answer: 'Vectored interrupts'
  },
  {
    id: 'p2_3',
    text: 'Which interrupt provides system clock in the context switching?',
    options: ['Software interrupt', 'hardware interrupt', 'peripheral', 'memory'],
    answer: 'hardware interrupt'
  },
  {
    id: 'p2_4',
    text: 'The main advantage of multiple bus organisation over a single bus is ____',
    options: [
      'Reduction in the number of cycles for execution',
      'Increase in size of the registers',
      'Better Connectivity',
      'None of the mentioned'
    ],
    answer: 'Reduction in the number of cycles for execution'
  },
  {
    id: 'p2_5',
    text: 'The instruction -> Add LOCA, R0 does _______',
    options: [
      'Adds the value of LOCA to R0 and stores in the temp register',
      'Adds the value of R0 to the address of LOCA',
      'Adds the values of both LOCA and R0 and stores it in R0',
      'Adds the value of LOCA with a value in accumulator and stores it in R0'
    ],
    answer: 'Adds the value of LOCA to R0 and stores in the temp register'
  },
  {
    id: 'p2_6',
    text: 'The addressing mode which makes use of in-direction pointers is ______',
    options: ['Indirect addressing mode', 'Index addressing mode', 'Relative addressing mode', 'Offset addressing mode'],
    answer: 'Indirect addressing mode'
  },
  {
    id: 'p2_7',
    text: 'In the following indexed addressing mode instruction, MOV 5(R1), LOC the effective address is ______',
    options: ['EA = 5+R1', 'EA = R1', 'EA = [R1]', 'EA = 5+[R1]'],
    answer: 'EA = 5+R1'
  },
  {
    id: 'p2_8',
    text: 'The effective address of the following instruction is MUL 5(R1, R2).',
    options: ['5+R1+R2', '5+(R1*R2)', '5+[R1]+[R2]', '5*([R1]+[R2])'],
    answer: '5+R1+R2'
  },
  {
    id: 'p2_9',
    text: 'After the completion of the DMA transfer, the processor is notified by __________',
    options: ['Acknowledge signal', 'Interrupt signal', 'WMFC signal', 'None of the mentioned'],
    answer: 'Interrupt signal'
  },
  {
    id: 'p2_10',
    text: 'To overcome the conflict over the possession of the BUS we use ______',
    options: ['Optimizers', 'BUS arbitrators', 'Multiple BUS structure', 'None of the mentioned'],
    answer: 'BUS arbitrators'
  },
  {
    id: 'p2_11',
    text: 'If we have a tree of n nodes, how many edges will it have?',
    options: ['1', '(n*(n-1))/2', '(n*(n-1))', 'n-1'],
    answer: 'n-1'
  },
  {
    id: 'p2_12',
    text: 'What is the time complexity of inserting at the end in dynamic arrays?',
    options: ['O(1)', 'O(n)', 'O(logn)', 'Either O(1) or O(n)'],
    answer: 'Either O(1) or O(n)'
  },
  {
    id: 'p2_13',
    text: 'In a stack, if a user tries to remove an element from an empty stack it is called _________',
    options: ['Underflow', 'Empty collection', 'Overflow', 'Garbage Collection'],
    answer: 'Underflow'
  },
  {
    id: 'p2_14',
    text: 'What is the value of the postfix expression 6 3 2 4 + – *?',
    options: ['1', '40', '74', '-18'],
    answer: '-18'
  },
  {
    id: 'p2_15',
    text: 'Which of the following is the most widely used external memory data structure?',
    options: ['AVL tree', 'B-tree', 'Red-black tree', 'Both AVL tree and Red-black tree'],
    answer: 'B-tree'
  },
  {
    id: 'p2_16',
    text: 'Which of the following is the correct way to declare a multidimensional array in Java?',
    options: ['int[] arr;', 'int arr[[]];', 'int[][]arr;', 'int[[]] arr;'],
    answer: 'int[][]arr;'
  },
  {
    id: 'p2_17',
    text: 'Assuming int is of 4bytes, what is the size of int arr[15];?',
    options: ['15', '19', '11', '60'],
    answer: '60'
  },
  {
    id: 'p2_18',
    text: 'Convert the following infix expressions into its equivalent postfix expressions. (A + B ⋀D)/(E – F)+G',
    options: [
      '(A B D ⋀ + E F – / G +)',
      '(A B D +⋀ E F – / G +)',
      '(A B D ⋀ + E F/- G +)',
      '(A B D E F + ⋀ / – G +)'
    ],
    answer: '(A B D ⋀ + E F – / G +)'
  },
  {
    id: 'p2_19',
    text: 'If the elements “A”, “B”, “C” and “D” are placed in a stack and are deleted one at a time, what is the order of removal?',
    options: ['ABCD', 'DCBA', 'DCAB', 'ABDC'],
    answer: 'DCBA'
  },
  {
    id: 'p2_20',
    text: 'What does the following piece of code do?\n\npublic void func(Tree root) {\n  System.out.println(root.data());\n  func(root.left());\n  func(root.right());\n}',
    options: ['Preorder traversal', 'Inorder traversal', 'Postorder traversal', 'Level order traversal'],
    answer: 'Preorder traversal'
  },
  {
    id: 'p2_21',
    text: 'For an effective operating system, when to check for deadlock?',
    options: [
      'every time a resource request is made at fixed time intervals',
      'at fixed time intervals',
      'at regular time intervals',
      'none of the mentioned'
    ],
    answer: 'every time a resource request is made at fixed time intervals'
  },
  {
    id: 'p2_22',
    text: 'On systems where there are multiple operating system, the decision to load a particular one is done by _____________',
    options: ['process control block', 'file control block', 'boot loader', 'bootstrap'],
    answer: 'boot loader'
  },
  {
    id: 'p2_23',
    text: 'Which is the most optimal scheduling algorithm?',
    options: ['FCFS – First come First served', 'SJF – Shortest Job First', 'RR – Round Robin', 'None of the mentioned'],
    answer: 'SJF – Shortest Job First'
  },
  {
    id: 'p2_24',
    text: 'Consider the following set of processes, the length of the CPU burst time given in milliseconds.\nP1: 6, P2: 8, P3: 7, P4: 3. Assuming SJF, waiting time for P1?',
    options: ['3ms', '0ms', '16ms', '9ms'],
    answer: '3ms'
  },
  {
    id: 'p2_25',
    text: 'What is the drawback of banker’s algorithm?',
    options: [
      'in advance processes rarely know how much resource they will need',
      'the number of processes changes as time progresses',
      'resource once available can disappear',
      'all of the mentioned'
    ],
    answer: 'all of the mentioned'
  },
  {
    id: 'p2_26',
    text: 'A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called ____________',
    options: ['data consistency', 'race condition', 'aging', 'starvation'],
    answer: 'race condition'
  },
  {
    id: 'p2_27',
    text: 'In multiprogramming environment, the OS decides which process gets the processor when and for how much time. This function is called _____________.',
    options: ['Process scheduling', 'Process rescheduling', 'Traffic controller', 'Process management'],
    answer: 'Process scheduling'
  },
  {
    id: 'p2_28',
    text: 'In which type of Fragmentation, Memory block assigned to process is bigger. Some portion of memory is left unused, as it cannot be used by another process.',
    options: ['External fragmentation', 'Internal fragmentation', 'Both A and B', 'None of the above'],
    answer: 'Internal fragmentation'
  },
  {
    id: 'p2_29',
    text: 'In Round Robin Scheduling, Each process is provided a fix time to execute, it is called a?',
    options: ['Batch Time', 'Job Time', 'quantum', 'Period'],
    answer: 'quantum'
  },
  {
    id: 'p2_30',
    text: 'How many state are there in Process Life Cycle?',
    options: ['4', '5', '6', '7'],
    answer: '5'
  },
  {
    id: 'p2_31',
    text: 'Which of the following is a widely used and effective machine learning algorithm based on the idea of bagging?',
    options: ['Decision Tree', 'Regression', 'Classification', 'Random Forest'],
    answer: 'Random Forest'
  },
  {
    id: 'p2_32',
    text: 'Which of the following produces hypotheses that are easy to read for humans?',
    options: ['Machine Learning', 'ILP', 'First-order logic', 'Propositional logic'],
    answer: 'ILP'
  },
  {
    id: 'p2_33',
    text: 'Formula Of A* Algorithm Is.',
    options: ['F(N)=G(N) + H(N)', 'F(N)=G(N) – H(N)', 'F(N)=G(N) / H(N)', 'F(N)=G(N) * H(N)'],
    answer: 'F(N)=G(N) + H(N)'
  },
  {
    id: 'p2_34',
    text: 'In case a machine is capable of changing its course of action based on the external environment without any external help then the machine is called ____.',
    options: ['Intelligent', 'Mobile', 'Both A and B', 'None of the above'],
    answer: 'Intelligent'
  },
  {
    id: 'p2_35',
    text: 'Which Machine Learning Type Is Based On Reward?',
    options: ['Supervised Learning', 'Reinforcement', 'A & B Both', 'Un-Supervised Learning'],
    answer: 'Reinforcement'
  },
  {
    id: 'p2_36',
    text: 'Decision Tree Is Which Type Of Machine Learning Algorithm.',
    options: ['Supervised Learning', 'Q-Learning', 'Unsupervised Learning', 'Semi Supervised Learning'],
    answer: 'Supervised Learning'
  },
  {
    id: 'p2_37',
    text: 'The Approach That Is Used By Naive Bayes To Solve A Problem.',
    options: ['Realistic Approach', 'Probabilistic Approach', 'Both A & B', 'None Of Them'],
    answer: 'Probabilistic Approach'
  },
  {
    id: 'p2_38',
    text: 'AI agent can interact with its environment by using ____.',
    options: ['only perceivers', 'only sensors', 'sensors and perceivers', 'None of the above'],
    answer: 'sensors and perceivers'
  },
  {
    id: 'p2_39',
    text: 'In many problems the path to the goal is irrelevant, this class of problems can be answered using which of the following Techniques.',
    options: ['Informed Search', 'Uninformed Search', 'Local Search', 'both a and b'],
    answer: 'Local Search'
  },
  {
    id: 'p2_40',
    text: 'According to the minimax search algorithm, which of the following values are independent?',
    options: ['Root is independent', 'Every state are dependant', 'Pruned leaves x and y', 'None of the above'],
    answer: 'Pruned leaves x and y'
  },
  {
    id: 'p2_41',
    text: 'Which of the following is known as a set of entities of the same type that share same properties, or attributes?',
    options: ['Relation set', 'Tuples', 'Entity set', 'Entity Relation model'],
    answer: 'Entity set'
  },
  {
    id: 'p2_42',
    text: 'Which command is used to remove a relation from an SQL?',
    options: ['Drop table', 'Delete', 'Purge', 'Remove'],
    answer: 'Drop table'
  },
  {
    id: 'p2_43',
    text: 'The traditional storage of data organized by the customer, stored in separate folders in filing cabinets is an example of ______________ type of ‘database’ management system.',
    options: ['Object-oriented', 'Relational', 'Network', 'Hierarchical'],
    answer: 'Hierarchical'
  },
  {
    id: 'p2_44',
    text: 'Which of the following is the subset of SQL commands used to manipulate Oracle Structures, including tables?',
    options: ['Data Described Language', 'Data Retrieval Language', 'Data Manipulation Language', 'Data Definition Language'],
    answer: 'Data Definition Language'
  },
  {
    id: 'p2_45',
    text: 'For designing a normal RDBMS which of the following normal form is considered adequate?',
    options: ['4NF', '3NF', '2NF', '5NF'],
    answer: '3NF'
  },
  {
    id: 'p2_46',
    text: 'What happens if a piece of data is stored in two places in the db?',
    options: [
      'Storage space is wasted & Changing the data in one spot will cause data inconsistency',
      'In can be more easily accessed',
      'Changing the data in one spot will cause data inconsistency',
      'Storage space is wasted'
    ],
    answer: 'Changing the data in one spot will cause data inconsistency'
  },
  {
    id: 'p2_47',
    text: 'Fifth Normal form is concerned with:',
    options: ['Join dependency', 'Domain-key', 'Multivalued dependency', 'Functional dependency'],
    answer: 'Join dependency'
  },
  {
    id: 'p2_48',
    text: 'What is termed to be used to insert, modify and delete the actual data?',
    options: ['User Administration', 'Data Definition', 'Data Updation', 'Data Retrieval'],
    answer: 'Data Retrieval'
  },
  {
    id: 'p2_49',
    text: 'Key to represent the relationship between tables is called',
    options: ['primary key', 'secondary key', 'foreign key', 'none of the above'],
    answer: 'foreign key'
  },
  {
    id: 'p2_50',
    text: 'In an E-R diagram an entity set is represent by a',
    options: ['rectangle', 'ellipse', 'Diamond box', 'circle'],
    answer: 'rectangle'
  }
];
