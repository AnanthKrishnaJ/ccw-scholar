import { Question } from './questions';

export interface AnalyzedQuestion extends Question {
  freq: number;
  papers: string[];
  subject: string;
}

export const mostAskedQuestions: AnalyzedQuestion[] = [
  {
    id: "p1_8",
    text: "To reduce the memory access time we generally make use of …………",
    options: ["SDRAM’s","Heaps","Cache’s","Higher capacity RAM’s"],
    answer: "Cache’s",
    freq: 3,
    papers: ["June 2023","Dec 2025","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p1_19",
    text: "Which of the following properties are obeyed by all three tree – traversals?",
    options: ["Left subtrees are visited before right subtrees","Right subtrees are visited before left subtrees","Root node is visited before left subtree","Root node is visited before right subtree"],
    answer: "Left subtrees are visited before right subtrees",
    freq: 3,
    papers: ["June 2023","April 2025","Dec 2025"],
    subject: "Data Structures"
  },
  {
    id: "p1_20",
    text: "The number of elements in the adjacency matrix of a graph having 7 vertices is",
    options: ["7","14","36","None of these"],
    answer: "None of these",
    freq: 3,
    papers: ["June 2023","April 2025","Dec 2025"],
    subject: "Data Structures"
  },
  {
    id: "p1_21",
    text: "Which is the initial program that runs when a computer is power up or rebooted",
    options: ["Bootstrap program","Operating system","Device Driver","All of the above"],
    answer: "Bootstrap program",
    freq: 3,
    papers: ["June 2023","April 2025","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p2_15",
    text: "Which of the following is the most widely used external memory data structure?",
    options: ["AVL tree","B-tree","Red-black tree","Both AVL tree and Red-black tree"],
    answer: "B-tree",
    freq: 3,
    papers: ["Jan 2024","Dec 2025","May 2026"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p3_32",
    text: "A technique that was developed to determine whether a machine could or could not demonstrate the artificial intelligence known as the",
    options: ["Boolean Algebra","Turing Test","Logarithm","Algorithm"],
    answer: "Turing Test",
    freq: 3,
    papers: ["May 2024","April 2025","Dec 2025"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_12",
    text: "Which data structure follows the Last In First Out (LIFO) principle?",
    options: ["Queue","Stack","Linked List","Tree"],
    answer: "Stack",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Data Structures"
  },
  {
    id: "p4_15",
    text: "Which data structure is used to implement priority queues?",
    options: ["Stack","Queue","Binary Search Tree","Heap"],
    answer: "Heap",
    freq: 3,
    papers: ["Dec 2024","April 2025","Dec 2025"],
    subject: "Data Structures"
  },
  {
    id: "p4_17",
    text: "Which data structure is used to implement Breadth First Search (BFS)?",
    options: ["Stack","Queue","Linked List","Tree"],
    answer: "Queue",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Data Structures"
  },
  {
    id: "p4_19",
    text: "Which data structure is suitable for implementing recursive algorithms?",
    options: ["Queue","Stack","Linked List","Tree"],
    answer: "Stack",
    freq: 3,
    papers: ["Dec 2024","April 2025","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p4_31",
    text: "Which of the following is the branch of Artificial Intelligence?",
    options: ["Machine Learning","Cyber forensics","Full-Stack Developer","Network Design"],
    answer: "Machine Learning",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_34",
    text: "In the context of AI, what does NLP stand for?",
    options: ["Neural Language Processing","Natural Language Processing","Non-linear Processing","None of the above"],
    answer: "Natural Language Processing",
    freq: 3,
    papers: ["Dec 2024","April 2025","Dec 2025"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_36",
    text: "Which one of the following is not a type of neural network?",
    options: ["Convolutional Neural Network (CNN)","Recurrent Neural Network (RNN)","Recursive Neural Network","Batch Normalization Network"],
    answer: "Batch Normalization Network",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_38",
    text: "Which activation function is commonly used in deep learning?",
    options: ["Sigmoid","Tanh","ReLU","All of the above"],
    answer: "All of the above",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_42",
    text: "Which of the following is NOT a type of database model?",
    options: ["Relational","Hierarchical","Network","Sequential"],
    answer: "Sequential",
    freq: 3,
    papers: ["Dec 2024","April 2025","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p4_48",
    text: "Which type of join combines rows from two or more tables based on a related column between them?",
    options: ["Inner join","Outer join","Cross join","Self join"],
    answer: "Inner join",
    freq: 3,
    papers: ["Dec 2024","Dec 2025","May 2026"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p4_50",
    text: "What is the purpose of normalization in database design?",
    options: ["To reduce data redundancy","To increase data security","To improve query performance","To encrypt data"],
    answer: "To reduce data redundancy",
    freq: 3,
    papers: ["Dec 2024","April 2025","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p5_12",
    text: "Which tree traversal performed on a binary search tree, results in ascending order listing of the keys?",
    options: ["Pre-order","In-order","Post-order","Level-order"],
    answer: "In-order",
    freq: 3,
    papers: ["April 2025","Dec 2025","May 2026"],
    subject: "Data Structures"
  },
  {
    id: "p1_3",
    text: "A _______________ interrupt is a system that establishes a priority over sources to determine which condition to service first.",
    options: ["software.","hardware.","priority.","device."],
    answer: "priority.",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p1_5",
    text: "Both the CISC and RISC architectures have been developed to reduce the ……………….",
    options: ["Time delay","Semantic gap","Cost","All of the mentioned"],
    answer: "Semantic gap",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p1_15",
    text: "In a stack, if a user tries to remove an element from empty stack it is called ........................",
    options: ["Empty collection","Overflow","Garbage Collection","Underflow"],
    answer: "Underflow",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Data Structures"
  },
  {
    id: "p1_23",
    text: "In ………………system, each processor is given a predefined task. There is a master processor that gives instruction to all the other processor.",
    options: ["Symmetric Multiprocessors","Asymmetric Multiprocessors","Hard real Time operating system","Soft real time operating system"],
    answer: "Asymmetric Multiprocessors",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p1_24",
    text: "Time required by a process for CPU execution is called",
    options: ["Arrival time","Completion time","Burst time","None of the above"],
    answer: "Burst time",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p1_26",
    text: "A deadlock avoidance algorithm, Resource allocation state ids defined by…………….",
    options: ["The number of available resources","The number of allocated resources","The maximum demands of the processes","All of the above"],
    answer: "All of the above",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p1_28",
    text: "Which of the following is a process of swapping in the virtual memory system?",
    options: ["Demand Paging","Page Fault","Thrashing","Process Scheduling"],
    answer: "Demand Paging",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p1_29",
    text: "Which of the following results in the least number of page faults",
    options: ["First In First Out Algorithm","Last In First Out Algorithm","Optimal Page Replacement Algorithm","Least Recently Used (LRU) Page Replacement Algorithm"],
    answer: "Optimal Page Replacement Algorithm",
    freq: 2,
    papers: ["June 2023","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p1_46",
    text: "For designing a normal RDBMS which of the following normal form is considered adequate?",
    options: ["4NF","3NF","2NF","5NF"],
    answer: "3NF",
    freq: 2,
    papers: ["June 2023","Jan 2024"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p1_49",
    text: "Which refers to a property of computer to run several operation simultaneously and possible as computers await response of each other?",
    options: ["Concurrency","Deadlock","Backup","Recovery"],
    answer: "Concurrency",
    freq: 2,
    papers: ["June 2023","May 2024"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p2_1",
    text: "Which of the following is used in main memory?",
    options: ["DDR","DRAM","SRAM","PRAM"],
    answer: "DRAM",
    freq: 2,
    papers: ["Jan 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p2_5",
    text: "The instruction -> Add LOCA, R0 does _______",
    options: ["Adds the value of LOCA to R0 and stores in the temp register","Adds the value of R0 to the address of LOCA","Adds the values of both LOCA and R0 and stores it in R0","Adds the value of LOCA with a value in accumulator and stores it in R0"],
    answer: "Adds the value of LOCA to R0 and stores in the temp register",
    freq: 2,
    papers: ["Jan 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p2_13",
    text: "In a stack, if a user tries to remove an element from an empty stack it is called _________",
    options: ["Underflow","Empty collection","Overflow","Garbage Collection"],
    answer: "Underflow",
    freq: 2,
    papers: ["Jan 2024","May 2026"],
    subject: "Data Structures"
  },
  {
    id: "p2_14",
    text: "What is the value of the postfix expression 6 3 2 4 + – *?",
    options: ["1","40","74","-18"],
    answer: "-18",
    freq: 2,
    papers: ["Jan 2024","April 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p2_23",
    text: "Which is the most optimal scheduling algorithm?",
    options: ["FCFS – First come First served","SJF – Shortest Job First","RR – Round Robin","None of the mentioned"],
    answer: "SJF – Shortest Job First",
    freq: 2,
    papers: ["Jan 2024","May 2026"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p2_35",
    text: "Which Machine Learning Type Is Based On Reward?",
    options: ["Supervised Learning","Reinforcement","A & B Both","Un-Supervised Learning"],
    answer: "Reinforcement",
    freq: 2,
    papers: ["Jan 2024","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p2_49",
    text: "Key to represent the relationship between tables is called",
    options: ["primary key","secondary key","foreign key","none of the above"],
    answer: "foreign key",
    freq: 2,
    papers: ["Jan 2024","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p2_50",
    text: "In an E-R diagram an entity set is represent by a",
    options: ["rectangle","ellipse","Diamond box","circle"],
    answer: "rectangle",
    freq: 2,
    papers: ["Jan 2024","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p3_1",
    text: "The _____unit is often known as the computer system's nerve center.",
    options: ["Input unit","Output unit","Arithmetic and logic unit","Control unit"],
    answer: "Control unit",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p3_2",
    text: "According to the identity law, what will be the output of A+0?",
    options: ["1","A","0","None"],
    answer: "A",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p3_6",
    text: "Each cache location in ________cache memory holds both the memory address and the contents",
    options: ["Direct mapping","Full Associative","Set-Associative","None of these"],
    answer: "Full Associative",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p3_21",
    text: "Banker's algorithm is used ?",
    options: ["To prevent deadlock","For deadlock recovery","To solve the deadlock","None of these"],
    answer: "To prevent deadlock",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p3_28",
    text: "Which conditions must be satisfied to solve a critical section problem?",
    options: ["Bounded Waiting","Progress","Mutual Exclusion","All of these"],
    answer: "All of these",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p3_34",
    text: "Which rule is applied for the Simple reflex agent?",
    options: ["Simple-action rule","Simple & Condition-action rule","Condition-action rule","None of these"],
    answer: "Condition-action rule",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p3_36",
    text: "The name of the Artificial Intelligence system developed by Daniel Bobrow ?",
    options: ["BACON","SIMD","STUDENT","None of these"],
    answer: "STUDENT",
    freq: 2,
    papers: ["May 2024","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p4_28",
    text: "Which file system is commonly used in Windows operating systems?",
    options: ["NTFS","ext4","FAT32","HFS+"],
    answer: "NTFS",
    freq: 2,
    papers: ["Dec 2024","May 2026"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p4_33",
    text: "Which algorithm is used for classification and regression tasks?",
    options: ["K-means","K-nearest neighbors (KNN)","Apriori","QuickSort"],
    answer: "K-nearest neighbors (KNN)",
    freq: 2,
    papers: ["Dec 2024","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p4_35",
    text: "Which of the following is a Python library used for data manipulation and analysis?",
    options: ["NumPy","Pandas","Matplotlib","TensorFlow"],
    answer: "Pandas",
    freq: 2,
    papers: ["Dec 2024","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p4_39",
    text: "Which of the following is not an evaluation metric for classification problems?",
    options: ["Accuracy","Precision","Recall","Mean Squared Error"],
    answer: "Mean Squared Error",
    freq: 2,
    papers: ["Dec 2024","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p4_45",
    text: "What is the purpose of a primary key in a relational database table?",
    options: ["To uniquely identify each record","To store large amounts of data","To perform complex calculations","To link multiple tables"],
    answer: "To uniquely identify each record",
    freq: 2,
    papers: ["Dec 2024","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p4_46",
    text: "Which SQL command is used to retrieve data from a database table?",
    options: ["SELECT","UPDATE","INSERT","DELETE"],
    answer: "SELECT",
    freq: 2,
    papers: ["Dec 2024","Dec 2025"],
    subject: "Database Management Systems (DBMS)"
  },
  {
    id: "p5_2",
    text: "In cache memory, what does the \"hit ratio\" represent?",
    options: ["Percentage of cache used","Access speed of RAM","Fraction of memory accesses satisfied by cache","Number of CPU cycles saved"],
    answer: "Fraction of memory accesses satisfied by cache",
    freq: 2,
    papers: ["April 2025","May 2026"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p5_3",
    text: "The advantage of ............... is that it can reference memory without paying the price of having a full memory address in the instruction.",
    options: ["Direct addressing","Indexed addressing","Register addressing","Register Indirect addressing"],
    answer: "Indexed addressing",
    freq: 2,
    papers: ["April 2025","Dec 2025"],
    subject: "Computer Organization and Architecture (COA)"
  },
  {
    id: "p5_4",
    text: "The central processing unit and memory are located on the",
    options: ["Expansion board","Motherboard","Storage device","None of these"],
    answer: "Motherboard",
    freq: 2,
    papers: ["April 2025","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p5_25",
    text: "Calculate the internal fragmentation if page size is 4KB and process size is 103KB.",
    options: ["3KB","4KB","1KB","2KB"],
    answer: "3KB",
    freq: 2,
    papers: ["April 2025","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p5_28",
    text: "Which of the following is true with regard to Round Robin scheduling technique?",
    options: ["Responds poorly to short process with small time quantum.","Works like SJF for larger time quantum","Does not use a prior knowledge of burst times of processes.","Ensure that the ready queue is always of the same size."],
    answer: "Does not use a prior knowledge of burst times of processes.",
    freq: 2,
    papers: ["April 2025","Dec 2025"],
    subject: "Operating Systems (OS)"
  },
  {
    id: "p5_31",
    text: "The component of an Expert system is_________.",
    options: ["Knowledge Base","Inference Engine","User Interface","All of the above"],
    answer: "All of the above",
    freq: 2,
    papers: ["April 2025","Dec 2025"],
    subject: "Artificial Intelligence (AI)"
  },
  {
    id: "p5_37",
    text: "The performance of an agent can be improved by __________",
    options: ["Learning","Observing","Perceiving","None of the mentioned"],
    answer: "Learning",
    freq: 2,
    papers: ["April 2025","May 2026"],
    subject: "Artificial Intelligence (AI)"
  },
];
