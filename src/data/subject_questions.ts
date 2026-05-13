import { Question } from './questions';

export interface SubjectQuestion extends Question {
  subject: string;
}

export const subjectQuestions: Record<string, SubjectQuestion[]> = {
  "Computer Organization and Architecture (COA)": [
    {
      id: "p1_1",
      text: "1. “MOVE Y, A” is a two address instruction.\n2. “MUL T, D, E” is a three address instruction.\nState True or False",
      options: ["1-True, 2-True","1-True, 2-False","1-False, 2-True","1-False, 2-False"],
      answer: "1-True, 2-True",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_3",
      text: "A _______________ interrupt is a system that establishes a priority over sources to determine which condition to service first.",
      options: ["software.","hardware.","priority.","device."],
      answer: "priority.",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_4",
      text: "1. Program Counter (PC) holds the address of the next instruction to be fetched.\n2. Instruction Register (IR) holds the last instruction fetched.\nState True or False",
      options: ["1-True, 2-True","1-True, 2-False","1-False, 2-True","1-False, 2-False"],
      answer: "1-True, 2-True",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_5",
      text: "Both the CISC and RISC architectures have been developed to reduce the ……………….",
      options: ["Time delay","Semantic gap","Cost","All of the mentioned"],
      answer: "Semantic gap",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_7",
      text: "The CPU responds to the interrupt signal by storing the ……... address from program counter.",
      options: ["stack.","memory.","return.","I/O."],
      answer: "return.",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_8",
      text: "To reduce the memory access time we generally make use of …………",
      options: ["SDRAM’s","Heaps","Cache’s","Higher capacity RAM’s"],
      answer: "Cache’s",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_9",
      text: "In a 4M-bit chip organisation has a total of 19 external connections, then it has _______ address lines if 8 data lines are there.",
      options: ["2","5","9","8"],
      answer: "8",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_10",
      text: "While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ……. ",
      options: ["Id","Word","Tag","Block"],
      answer: "Tag",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_16",
      text: "A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as a ........................",
      options: ["Stack","Queue","Tree","Linked List"],
      answer: "Queue",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_21",
      text: "Which is the initial program that runs when a computer is power up or rebooted",
      options: ["Bootstrap program","Operating system","Device Driver","All of the above"],
      answer: "Bootstrap program",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_33",
      text: "Which of the following machine requires input from the humans but can interpret the outputs themselves?",
      options: ["Actuators","Sensor","Agents","AI system"],
      answer: "AI system",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_34",
      text: "Which values are independent in minimax search algorithm?",
      options: ["Pruned leaves x and y","Every states are dependant","Root is independent","None of the mentioned"],
      answer: "Pruned leaves x and y",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_35",
      text: "Which value is assigned to alpha and beta in the alpha-beta pruning?",
      options: ["Alpha = max","Beta = min","Beta = max","Both Alpha = max & Beta = min"],
      answer: "Both Alpha = max & Beta = min",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_36",
      text: "Which is used to construct the complex sentences?",
      options: ["Symbols","Connectives","Logical connectives","All of the mentioned"],
      answer: "Logical connectives",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_40",
      text: "To which depth does the alpha-beta pruning can be applied?",
      options: ["10 states","8 States","6 States","Any depth"],
      answer: "Any depth",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_42",
      text: "______________ is a set of one or more attributes taken collectively to uniquely identify a record.",
      options: ["Primary Key","Foreign key","Super key","Candidate key"],
      answer: "Super key",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_43",
      text: "What are the different events in Triggers?",
      options: ["Define, Create","Drop, Comment","Insert, Update, Delete","Select, Commit"],
      answer: "Insert, Update, Delete",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_44",
      text: "………….. operations do not preserve non-matched tuples.",
      options: ["Left outer join","Inner join","Natural join","Right outer join"],
      answer: "Inner join",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p1_48",
      text: "Which-one of the following statements about normal forms is FALSE?",
      options: ["BCNF is stricter than 3 NF","Lossless, dependency-preserving decomposition into 3 NF is always possible","Loss less, dependency – preserving decomposition into BCNF is always possible","Any relation with two attributes is BCNF"],
      answer: "Loss less, dependency – preserving decomposition into BCNF is always possible",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_1",
      text: "Which of the following is used in main memory?",
      options: ["DDR","DRAM","SRAM","PRAM"],
      answer: "DRAM",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_3",
      text: "Which interrupt provides system clock in the context switching?",
      options: ["Software interrupt","hardware interrupt","peripheral","memory"],
      answer: "hardware interrupt",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_4",
      text: "The main advantage of multiple bus organisation over a single bus is ____",
      options: ["Reduction in the number of cycles for execution","Increase in size of the registers","Better Connectivity","None of the mentioned"],
      answer: "Reduction in the number of cycles for execution",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_5",
      text: "The instruction -> Add LOCA, R0 does _______",
      options: ["Adds the value of LOCA to R0 and stores in the temp register","Adds the value of R0 to the address of LOCA","Adds the values of both LOCA and R0 and stores it in R0","Adds the value of LOCA with a value in accumulator and stores it in R0"],
      answer: "Adds the value of LOCA to R0 and stores in the temp register",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_6",
      text: "The addressing mode which makes use of in-direction pointers is ______",
      options: ["Indirect addressing mode","Index addressing mode","Relative addressing mode","Offset addressing mode"],
      answer: "Indirect addressing mode",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_7",
      text: "In the following indexed addressing mode instruction, MOV 5(R1), LOC the effective address is ______",
      options: ["EA = 5+R1","EA = R1","EA = [R1]","EA = 5+[R1]"],
      answer: "EA = 5+R1",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_8",
      text: "The effective address of the following instruction is MUL 5(R1, R2).",
      options: ["5+R1+R2","5+(R1*R2)","5+[R1]+[R2]","5*([R1]+[R2])"],
      answer: "5+R1+R2",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_17",
      text: "Assuming int is of 4bytes, what is the size of int arr[15];?",
      options: ["15","19","11","60"],
      answer: "60",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_25",
      text: "What is the drawback of banker’s algorithm?",
      options: ["in advance processes rarely know how much resource they will need","the number of processes changes as time progresses","resource once available can disappear","all of the mentioned"],
      answer: "all of the mentioned",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_32",
      text: "Which of the following produces hypotheses that are easy to read for humans?",
      options: ["Machine Learning","ILP","First-order logic","Propositional logic"],
      answer: "ILP",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_33",
      text: "Formula Of A* Algorithm Is.",
      options: ["F(N)=G(N) + H(N)","F(N)=G(N) – H(N)","F(N)=G(N) / H(N)","F(N)=G(N) * H(N)"],
      answer: "F(N)=G(N) + H(N)",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_34",
      text: "In case a machine is capable of changing its course of action based on the external environment without any external help then the machine is called ____.",
      options: ["Intelligent","Mobile","Both A and B","None of the above"],
      answer: "Intelligent",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_39",
      text: "In many problems the path to the goal is irrelevant, this class of problems can be answered using which of the following Techniques.",
      options: ["Informed Search","Uninformed Search","Local Search","both a and b"],
      answer: "Local Search",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_40",
      text: "According to the minimax search algorithm, which of the following values are independent?",
      options: ["Root is independent","Every state are dependant","Pruned leaves x and y","None of the above"],
      answer: "Pruned leaves x and y",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_41",
      text: "Which of the following is known as a set of entities of the same type that share same properties, or attributes?",
      options: ["Relation set","Tuples","Entity set","Entity Relation model"],
      answer: "Entity set",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_46",
      text: "What happens if a piece of data is stored in two places in the db?",
      options: ["Storage space is wasted & Changing the data in one spot will cause data inconsistency","In can be more easily accessed","Changing the data in one spot will cause data inconsistency","Storage space is wasted"],
      answer: "Changing the data in one spot will cause data inconsistency",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_47",
      text: "Fifth Normal form is concerned with:",
      options: ["Join dependency","Domain-key","Multivalued dependency","Functional dependency"],
      answer: "Join dependency",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p2_48",
      text: "What is termed to be used to insert, modify and delete the actual data?",
      options: ["User Administration","Data Definition","Data Updation","Data Retrieval"],
      answer: "Data Retrieval",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_1",
      text: "The _____unit is often known as the computer system's nerve center.",
      options: ["Input unit","Output unit","Arithmetic and logic unit","Control unit"],
      answer: "Control unit",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_3",
      text: "Full-Adder circuit needs ______inputs and _______outputs.",
      options: ["Three binary inputs and Three binary outputs","Two binary inputs and Three binary outputs","Four binary inputs and Three binary outputs","Three binary inputs and Two binary outputs"],
      answer: "Three binary inputs and Two binary outputs",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_4",
      text: "When both S and R are set to logic 1 in an S-R flip flop, what happens?",
      options: ["0","1","Undefined","None of these"],
      answer: "Undefined",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_5",
      text: "Full adders are binary adders that add ______binary numbers and output two bits, the sum, and the carry.",
      options: ["One","Two","Three","Zero"],
      answer: "Three",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_6",
      text: "Each cache location in ________cache memory holds both the memory address and the contents",
      options: ["Direct mapping","Full Associative","Set-Associative","None of these"],
      answer: "Full Associative",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_9",
      text: "Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?",
      options: ["DMA based I/O transfer","Interrupt driven I/O transfer","Polling based I/O transfer","Programmed I/O transfer"],
      answer: "DMA based I/O transfer",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_12",
      text: "What will be the output of the following code snippet?\n\n```cpp\nvoid solve() {\n  int a[] = {1, 2, 3, 4, 5};\n  int sum = 0;\n  for(int i = 0; i < 5; i++) {\n    if(i % 2 == 0) {\n      sum += a[i];\n    }\n  }\n  cout << sum << endl;\n}\n```",
      options: ["5","15","9","6"],
      answer: "9",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_21",
      text: "Banker's algorithm is used ?",
      options: ["To prevent deadlock","For deadlock recovery","To solve the deadlock","None of these"],
      answer: "To prevent deadlock",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_28",
      text: "Which conditions must be satisfied to solve a critical section problem?",
      options: ["Bounded Waiting","Progress","Mutual Exclusion","All of these"],
      answer: "All of these",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_31",
      text: "If a robot is able to change its own trajectory as per the external conditions, then the robot is considered as the",
      options: ["Mobile","Open Loop","Non-Servo","Intelligent"],
      answer: "Intelligent",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_35",
      text: "What does the Bayesian network provide?",
      options: ["Partial description of the domain","Complete description of the problem","Complete description of the domain","None of the mentioned"],
      answer: "Complete description of the domain",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_37",
      text: "What is meant by a \"Complete Algorithm\"?",
      options: ["If a solution exists, the algorithm will find it before terminating.","It will find the solution in a finite amount of time.","Both A and B.","None of the above."],
      answer: "Both A and B.",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_42",
      text: "Which one of the following is a type of Data Manipulation Command?",
      options: ["Create","Alter","Delete","All of these"],
      answer: "Delete",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_48",
      text: "In general, a file is basically a collection of all related_________.",
      options: ["Rows & Columns","Fields","Database","Records"],
      answer: "Records",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p3_50",
      text: "Select the correct advantages of view.",
      options: ["Derived columns","Data security","Hiding of complex queries","All of these"],
      answer: "All of these",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_1",
      text: "What is the primary function of the Arithmetic Logic Unit (ALU) in a CPU?",
      options: ["Executes instructions","Stores data temporarily","Performs arithmetic and logical operations","Controls data flow between CPU and memory"],
      answer: "Performs arithmetic and logical operations",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_2",
      text: "Which of the following components is responsible for temporarily storing data and instructions during program execution?",
      options: ["Cache memory","Hard disk","Registers","RAM (Random Access Memory)"],
      answer: "RAM (Random Access Memory)",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_4",
      text: "Which of the following is NOT a characteristic of Reduced Instruction Set Computing (RISC) architecture?",
      options: ["Large instruction set","Simple instructions","Single clock cycle execution","High performance"],
      answer: "Large instruction set",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_6",
      text: "Which of the following is NOT a type of cache memory typically found in computer systems?",
      options: ["L1 cache","L2 cache","SRAM cache","DRAM cache"],
      answer: "DRAM cache",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_8",
      text: "Which of the following is a characteristic of pipelining in computer architecture?",
      options: ["Increases instruction latency","Decreases throughput","Allows multiple instructions to be processed simultaneously","Reduces the number of stages in instruction execution"],
      answer: "Allows multiple instructions to be processed simultaneously",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_9",
      text: "Which of the following is NOT a component of the Instruction Cycle in a CPU?",
      options: ["Fetch","Decode","Execute","Transmit"],
      answer: "Transmit",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_10",
      text: "Which organization developed the x86 architecture commonly used in personal computers?",
      options: ["IBM","Intel","AMD","ARM"],
      answer: "Intel",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_14",
      text: "Which sorting algorithm has the best average-case time complexity?",
      options: ["Bubble Sort","Insertion Sort","Quick Sort","Selection Sort"],
      answer: "Quick Sort",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_33",
      text: "Which algorithm is used for classification and regression tasks?",
      options: ["K-means","K-nearest neighbors (KNN)","Apriori","QuickSort"],
      answer: "K-nearest neighbors (KNN)",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_35",
      text: "Which of the following is a Python library used for data manipulation and analysis?",
      options: ["NumPy","Pandas","Matplotlib","TensorFlow"],
      answer: "Pandas",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p4_39",
      text: "Which of the following is not an evaluation metric for classification problems?",
      options: ["Accuracy","Precision","Recall","Mean Squared Error"],
      answer: "Mean Squared Error",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_1",
      text: "The instruction cycle includes which of the following?",
      options: ["Instruction Decode","Instruction Fetch","Instruction Execute","All of the above"],
      answer: "All of the above",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_2",
      text: "In cache memory, what does the \"hit ratio\" represent?",
      options: ["Percentage of cache used","Access speed of RAM","Fraction of memory accesses satisfied by cache","Number of CPU cycles saved"],
      answer: "Fraction of memory accesses satisfied by cache",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_3",
      text: "The advantage of ............... is that it can reference memory without paying the price of having a full memory address in the instruction.",
      options: ["Direct addressing","Indexed addressing","Register addressing","Register Indirect addressing"],
      answer: "Indexed addressing",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_5",
      text: "RISC stands for",
      options: ["Reduce Instruction Set Computer","Risk Instruction Sequential Compilation","Risk Instruction Source Compiler","None of the above"],
      answer: "Reduce Instruction Set Computer",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_6",
      text: "Which of the following is an example of a volatile memory?",
      options: ["ROM","Flash","Hard disk","RAM"],
      answer: "RAM",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_7",
      text: "The minimum time delay between two successive memory read operations is ____",
      options: ["Cycle time","Latency","Delay","None of the mentioned"],
      answer: "Cycle time",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_8",
      text: "Which register is used to store the memory location to be accessed next?",
      options: ["MAR","MDR","PC","IR"],
      answer: "PC",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_9",
      text: "The memory blocks are mapped on to the cache with the help of ______",
      options: ["Hash functions","Vectors","Mapping functions","None of the mentioned"],
      answer: "Mapping functions",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_10",
      text: "The CPU responds to the interrupt signal by storing the ________ address from the program counter.",
      options: ["Stack","Memory","Return","I/O"],
      answer: "Return",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_34",
      text: "Which is used for utility functions in game playing algorithm?",
      options: ["Linear polynomial","Weighted polynomial","Polynomial","Linear weighted polynomial"],
      answer: "Linear weighted polynomial",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p5_39",
      text: "The Face Recognition system is based on?",
      options: ["Strong Artificial Intelligence approach","Weak Artificial Intelligence approach","Cognitive Artificial Intelligence approach","Applied Artificial Intelligence approach"],
      answer: "Weak Artificial Intelligence approach",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p6_4",
      text: "Pipelining improves performance by:",
      options: ["Decreasing instruction latency","Eliminating data hazards","Exploiting instruction level parallelism","Decreasing the cache miss rate"],
      answer: "Exploiting instruction level parallelism",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p6_9",
      text: "Which of the following is used to overcome the difference in data transfer speeds of various devices?",
      options: ["Speed enhancing circuit","Bridge circuit","Buffer register","Combinational circuit"],
      answer: "Buffer register",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p6_10",
      text: "Which of the following is performed by half adder?",
      options: ["Binary addition operation for 2 decimal inputs","Binary addition operation for 2 binary inputs","Decimal addition operation for 2 decimal inputs","Binary addition operation for 2 binary inputs"],
      answer: "Binary addition operation for 2 binary inputs",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p6_32",
      text: "Among the given options, which is not the required property of Knowledge representation?",
      options: ["Inferential Efficiency","Inferential Adequacy","Representational Verification","Representational Adequacy"],
      answer: "Representational Verification",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_3",
      text: "The average number of key comparisons done in a successful sequential search in a list of length n is",
      options: ["log n","(n−1)/2","n/2","(n+1)/2"],
      answer: "(n+1)/2",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_8",
      text: "A*BCD is a prefix expression. If A=5, B=4, C=2, D=3 respectively, evaluate it.",
      options: ["13","7","11","15"],
      answer: "13",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_17",
      text: "Which is the initial program that runs when a computer is powered up or rebooted?",
      options: ["Bootstrap program","Operating system","Device driver","All of the above"],
      answer: "Bootstrap program",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_21",
      text: "______ interrupt has variable priorities over sources to determine which condition to service first.",
      options: ["Priority","Device","Hardware","Software"],
      answer: "Priority",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_28",
      text: "Which component temporarily stores data and instructions during execution?",
      options: ["Cache memory","Hard disk","Registers","RAM"],
      answer: "RAM",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_31",
      text: "Map the following statements to TRUE/FALSE respectively:\n(i) ORDER BY sorts data in descending order.\n(ii) SELECT automatically eliminates duplicates.",
      options: ["TRUE, TRUE","TRUE, FALSE","FALSE, TRUE","FALSE, FALSE"],
      answer: "TRUE, FALSE",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_32",
      text: "Which of the following is a DML command?",
      options: ["DELETE","CREATE","ALTER","DROP"],
      answer: "DELETE",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_41",
      text: "If a robot changes its own trajectory as per external conditions, then the robot is considered as",
      options: ["Mobile","Non-Servo Loop","Open Loop","Intelligent"],
      answer: "Intelligent",
      subject: "Computer Organization and Architecture (COA)"
    },
    {
      id: "p7_44",
      text: "A technique developed to determine whether a machine could demonstrate intelligence equivalent to a human is the",
      options: ["Boolean Algebra","Turing Test","Logarithm","Algorithm"],
      answer: "Turing Test",
      subject: "Computer Organization and Architecture (COA)"
    },
  ],
  "Data Structures": [
    {
      id: "p1_2",
      text: "…….architecture is also known as systolic arrays for pipelined execution of specific algorithms.",
      options: ["MISD","SISD","SIMD","MIMD"],
      answer: "MISD",
      subject: "Data Structures"
    },
    {
      id: "p1_11",
      text: "What would be the asymptotic time complexity to find an element in the linked list?",
      options: ["O(1)","O(n)","O(n²)","O(n⁴)"],
      answer: "O(n)",
      subject: "Data Structures"
    },
    {
      id: "p1_14",
      text: "The following code belongs to which condition of a tree .\nif(ptr->left == NULL && ptr->right == NULL)",
      options: ["inserting a node","searching of a node","node with zero child","finding parent of a node"],
      answer: "node with zero child",
      subject: "Data Structures"
    },
    {
      id: "p1_15",
      text: "In a stack, if a user tries to remove an element from empty stack it is called ........................",
      options: ["Empty collection","Overflow","Garbage Collection","Underflow"],
      answer: "Underflow",
      subject: "Data Structures"
    },
    {
      id: "p1_17",
      text: "A normal queue, if implemented using an array of size MAX_SIZE, gets full when ................",
      options: ["Rear = MAX_SIZE – 1","Front = (rear + 1) mod MAX_SIZE","Front = rear + 1","Rear = front"],
      answer: "Rear = MAX_SIZE – 1",
      subject: "Data Structures"
    },
    {
      id: "p1_19",
      text: "Which of the following properties are obeyed by all three tree – traversals?",
      options: ["Left subtrees are visited before right subtrees","Right subtrees are visited before left subtrees","Root node is visited before left subtree","Root node is visited before right subtree"],
      answer: "Left subtrees are visited before right subtrees",
      subject: "Data Structures"
    },
    {
      id: "p1_20",
      text: "The number of elements in the adjacency matrix of a graph having 7 vertices is",
      options: ["7","14","36","None of these"],
      answer: "None of these",
      subject: "Data Structures"
    },
    {
      id: "p2_11",
      text: "If we have a tree of n nodes, how many edges will it have?",
      options: ["1","(n*(n-1))/2","(n*(n-1))","n-1"],
      answer: "n-1",
      subject: "Data Structures"
    },
    {
      id: "p2_12",
      text: "What is the time complexity of inserting at the end in dynamic arrays?",
      options: ["O(1)","O(n)","O(logn)","Either O(1) or O(n)"],
      answer: "Either O(1) or O(n)",
      subject: "Data Structures"
    },
    {
      id: "p2_13",
      text: "In a stack, if a user tries to remove an element from an empty stack it is called _________",
      options: ["Underflow","Empty collection","Overflow","Garbage Collection"],
      answer: "Underflow",
      subject: "Data Structures"
    },
    {
      id: "p2_16",
      text: "Which of the following is the correct way to declare a multidimensional array in Java?",
      options: ["int[] arr;","int arr[[]];","int[][]arr;","int[[]] arr;"],
      answer: "int[][]arr;",
      subject: "Data Structures"
    },
    {
      id: "p2_19",
      text: "If the elements “A”, “B”, “C” and “D” are placed in a stack and are deleted one at a time, what is the order of removal?",
      options: ["ABCD","DCBA","DCAB","ABDC"],
      answer: "DCBA",
      subject: "Data Structures"
    },
    {
      id: "p2_20",
      text: "What does the following piece of code do?\n\npublic void func(Tree root) {\n  System.out.println(root.data());\n  func(root.left());\n  func(root.right());\n}",
      options: ["Preorder traversal","Inorder traversal","Postorder traversal","Level order traversal"],
      answer: "Preorder traversal",
      subject: "Data Structures"
    },
    {
      id: "p2_36",
      text: "Decision Tree Is Which Type Of Machine Learning Algorithm.",
      options: ["Supervised Learning","Q-Learning","Unsupervised Learning","Semi Supervised Learning"],
      answer: "Supervised Learning",
      subject: "Data Structures"
    },
    {
      id: "p3_11",
      text: "How the 2nd element in an array accessed is based on pointer notation?",
      options: ["*a + 2","*(a+2)","*(*a + 2)","&(a + 2)"],
      answer: "*(a+2)",
      subject: "Data Structures"
    },
    {
      id: "p3_13",
      text: "When a pop() operation is called on an empty queue, what is the condition called?",
      options: ["Overflow","Underflow","Syntax Error","Garbage Value"],
      answer: "Underflow",
      subject: "Data Structures"
    },
    {
      id: "p3_14",
      text: "Which of the following data structures finds its use in recursion?",
      options: ["Stack","Arrays","Linked List","Queues"],
      answer: "Stack",
      subject: "Data Structures"
    },
    {
      id: "p3_15",
      text: "If the elements '1', '2', '3' and '4' are inserted in a queue, what would be order for the removal?",
      options: ["1234","4321","3241","None of these"],
      answer: "1234",
      subject: "Data Structures"
    },
    {
      id: "p3_16",
      text: "The time complexity of enqueue operation in Queue is",
      options: ["O(1)","O(n)","O(logn)","O(nlogn)"],
      answer: "O(1)",
      subject: "Data Structures"
    },
    {
      id: "p3_17",
      text: "If circular queue is implemented using array having size MAX_SIZE in which array index starts with 0, front points to the first element in the queue, and rear points to the last element in the queue. Which one of the following conditions used to specify that the circular queue is empty?",
      options: ["Front=rear= -1","Front=rear=0","Front=rear+1","None of these"],
      answer: "Front=rear= -1",
      subject: "Data Structures"
    },
    {
      id: "p3_18",
      text: "The number of edges in a complete graph of n vertices is",
      options: ["n(n+1)/2","n(n-1)/2","n^2 /2","n"],
      answer: "n(n-1)/2",
      subject: "Data Structures"
    },
    {
      id: "p3_19",
      text: "Identify the data structure which allows deletions at both ends of the list but insertion at only one end. A",
      options: ["Input restricted dequeue","Output restricted dequeue","Priority queues","Stack"],
      answer: "Input restricted dequeue",
      subject: "Data Structures"
    },
    {
      id: "p3_20",
      text: "Minimum number of fields in each node of a doubly linked list is",
      options: ["2","3","4","None of these"],
      answer: "3",
      subject: "Data Structures"
    },
    {
      id: "p4_11",
      text: "What is the time complexity of searching an element in a binary search tree (BST) with n nodes in the worst case?",
      options: ["O(log n)","O(n)","O(n log n)","O(n^2)"],
      answer: "O(n)",
      subject: "Data Structures"
    },
    {
      id: "p4_12",
      text: "Which data structure follows the Last In First Out (LIFO) principle?",
      options: ["Queue","Stack","Linked List","Tree"],
      answer: "Stack",
      subject: "Data Structures"
    },
    {
      id: "p4_13",
      text: "Which of the following operations is NOT typically supported by a stack?",
      options: ["Push","Pop","Insert","Peek"],
      answer: "Insert",
      subject: "Data Structures"
    },
    {
      id: "p4_15",
      text: "Which data structure is used to implement priority queues?",
      options: ["Stack","Queue","Binary Search Tree","Heap"],
      answer: "Heap",
      subject: "Data Structures"
    },
    {
      id: "p4_16",
      text: "What is the time complexity of inserting an element at the beginning of an array list with n elements?",
      options: ["O(1)","O(log n)","O(n)","O(n^2)"],
      answer: "O(n)",
      subject: "Data Structures"
    },
    {
      id: "p4_17",
      text: "Which data structure is used to implement Breadth First Search (BFS)?",
      options: ["Stack","Queue","Linked List","Tree"],
      answer: "Queue",
      subject: "Data Structures"
    },
    {
      id: "p4_18",
      text: "Which of the following operations is NOT typically supported by a queue?",
      options: ["Enqueue","Dequeue","Push","Peek"],
      answer: "Push",
      subject: "Data Structures"
    },
    {
      id: "p5_11",
      text: "The asymptotic time complexity to find an element in a linked list is:",
      options: ["O(1)","O(n)","O(n^2)","O(n^4)"],
      answer: "O(n)",
      subject: "Data Structures"
    },
    {
      id: "p5_12",
      text: "Which tree traversal performed on a binary search tree, results in ascending order listing of the keys?",
      options: ["Pre-order","In-order","Post-order","Level-order"],
      answer: "In-order",
      subject: "Data Structures"
    },
    {
      id: "p5_13",
      text: "Which of the following is not the application of stack?",
      options: ["Data Transfer between two asynchronous process","Compiler Syntax Analyzer","Tracking of local variables at run time","A parentheses balancing program"],
      answer: "Data Transfer between two asynchronous process",
      subject: "Data Structures"
    },
    {
      id: "p5_17",
      text: "In a stack, if a user tries to remove an element from an empty stack, it is called as -----?",
      options: ["Empty Collection","Overflow","Garbage Collection","Underflow"],
      answer: "Underflow",
      subject: "Data Structures"
    },
    {
      id: "p5_20",
      text: "Which of the following application makes use of a circular linked list?",
      options: ["Recursive function calls","Undo operation in a text editor","Implement Hash Tables","Allocating CPU to resources"],
      answer: "Allocating CPU to resources",
      subject: "Data Structures"
    },
    {
      id: "p6_11",
      text: "A B-tree of order (degree)5 and of height 3 will have a maximum of ___ keys.",
      options: ["624","249","124","250"],
      answer: "124",
      subject: "Data Structures"
    },
    {
      id: "p7_1",
      text: "Which data structure is mainly used for implementing the recursive algorithm?",
      options: ["Queue","Stack","Binary tree","Array"],
      answer: "Stack",
      subject: "Data Structures"
    },
    {
      id: "p7_4",
      text: "Consider the operations on stack and queue. The value of s+q is",
      options: ["86","68","24","94"],
      answer: "86",
      subject: "Data Structures"
    },
    {
      id: "p7_10",
      text: "If the elements ‘1’, ‘2’, ‘3’ and ‘4’ are inserted in a queue, what would be the order for removal?",
      options: ["1234","4321","324","None of these"],
      answer: "",
      subject: "Data Structures"
    },
  ],
  "Artificial Intelligence (AI)": [
    {
      id: "p1_6",
      text: "………………. is a binary code of a group of elements consisting of 10 decimal digits, the 26 letters of the alphabet and a certain number of special symbols such as $.",
      options: ["Alphanumeric code.","Decimal code.","Error detection code.","Reflected code."],
      answer: "Alphanumeric code.",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p1_30",
      text: "In the bounded buffer problem, must maintain the count for ……..",
      options: ["The number of empty and full containers","The number of empty and full memory spaces","The number of empty and full queues","None of the above"],
      answer: "The number of empty and full containers",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p1_31",
      text: "Which of the following is a component of Artificial Intelligence?",
      options: ["Learning","Training","Designing","Puzzling"],
      answer: "Learning",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p1_32",
      text: "What is the function of an Artificial Intelligence “Agent”?",
      options: ["Mapping of goal sequence to an action","Work without the direct interference of the people","Mapping of percept sequence to an action","Mapping of environment sequence to an action"],
      answer: "Mapping of percept sequence to an action",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p1_38",
      text: "Which are needed to compute the logical inference algorithm?",
      options: ["Logical equivalence","Validity","Satisfiability","All of the mentioned"],
      answer: "All of the mentioned",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p1_39",
      text: "Which one of the following is the 5 big ideas of AI?",
      options: ["Perception","Human-AI Interaction","Societal Impact","All of the above"],
      answer: "All of the above",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p2_31",
      text: "Which of the following is a widely used and effective machine learning algorithm based on the idea of bagging?",
      options: ["Decision Tree","Regression","Classification","Random Forest"],
      answer: "Random Forest",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p2_35",
      text: "Which Machine Learning Type Is Based On Reward?",
      options: ["Supervised Learning","Reinforcement","A & B Both","Un-Supervised Learning"],
      answer: "Reinforcement",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p2_37",
      text: "The Approach That Is Used By Naive Bayes To Solve A Problem.",
      options: ["Realistic Approach","Probabilistic Approach","Both A & B","None Of Them"],
      answer: "Probabilistic Approach",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p2_38",
      text: "AI agent can interact with its environment by using ____.",
      options: ["only perceivers","only sensors","sensors and perceivers","None of the above"],
      answer: "sensors and perceivers",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_32",
      text: "A technique that was developed to determine whether a machine could or could not demonstrate the artificial intelligence known as the",
      options: ["Boolean Algebra","Turing Test","Logarithm","Algorithm"],
      answer: "Turing Test",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_33",
      text: "The available ways to solve a problem of state-space-search.",
      options: ["1","2","3","4"],
      answer: "2",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_34",
      text: "Which rule is applied for the Simple reflex agent?",
      options: ["Simple-action rule","Simple & Condition-action rule","Condition-action rule","None of these"],
      answer: "Condition-action rule",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_36",
      text: "The name of the Artificial Intelligence system developed by Daniel Bobrow ?",
      options: ["BACON","SIMD","STUDENT","None of these"],
      answer: "STUDENT",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_38",
      text: "What is the work of Task Environment and Rational Agents?",
      options: ["Problem and Solution","Solution and Problem","Observation and Problem","Observation and Solution"],
      answer: "Problem and Solution",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p3_39",
      text: "Which of the following are appropriate levels for a knowledge-based AI agent?",
      options: ["Knowledge Level","Logical Level","Implementation Level","All of the above"],
      answer: "All of the above",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_31",
      text: "Which of the following is the branch of Artificial Intelligence?",
      options: ["Machine Learning","Cyber forensics","Full-Stack Developer","Network Design"],
      answer: "Machine Learning",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_32",
      text: "Which of the following is not a type of machine learning?",
      options: ["Supervised Learning","Unsupervised Learning","Reinforcement Learning","Discriminative Learning"],
      answer: "Discriminative Learning",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_34",
      text: "In the context of AI, what does NLP stand for?",
      options: ["Neural Language Processing","Natural Language Processing","Non-linear Processing","None of the above"],
      answer: "Natural Language Processing",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_36",
      text: "Which one of the following is not a type of neural network?",
      options: ["Convolutional Neural Network (CNN)","Recurrent Neural Network (RNN)","Recursive Neural Network","Batch Normalization Network"],
      answer: "Batch Normalization Network",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_38",
      text: "Which activation function is commonly used in deep learning?",
      options: ["Sigmoid","Tanh","ReLU","All of the above"],
      answer: "All of the above",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p4_40",
      text: "Which language is primarily used for AI programming?",
      options: ["Python","Java","C++","HTML"],
      answer: "Python",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_31",
      text: "The component of an Expert system is_________.",
      options: ["Knowledge Base","Inference Engine","User Interface","All of the above"],
      answer: "All of the above",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_32",
      text: "What is used in determining the nature of the learning problem?",
      options: ["Environment A.","Feedback","Problem","All of the mentioned"],
      answer: "Problem",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_36",
      text: "The external actions of the agent is selected by __________",
      options: ["Perceive","Performance","Learning","Actuator"],
      answer: "Actuator",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_37",
      text: "The performance of an agent can be improved by __________",
      options: ["Learning","Observing","Perceiving","None of the mentioned"],
      answer: "Learning",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_38",
      text: "Which is used to provide the feedback to the learning element?",
      options: ["Critic","Actuators","Sensor","None of the mentioned"],
      answer: "Critic",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p5_40",
      text: "What kind of observing environments are present in artificial intelligence?",
      options: ["Partial","Fully","Learning","Both Partial & Fully"],
      answer: "Both Partial & Fully",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p6_27",
      text: "The circular wait condition can be prevented by",
      options: ["Using thread","Defining a linear ordering of resource types","Using pipes","All of the above"],
      answer: "Defining a linear ordering of resource types",
      subject: "Artificial Intelligence (AI)"
    },
    {
      id: "p7_47",
      text: "In AI, what does NLP stand for?",
      options: ["Neural Language Processing","Natural Language Processing","Non-linear Processing","None of the above"],
      answer: "Natural Language Processing",
      subject: "Artificial Intelligence (AI)"
    },
  ],
  "Database Management Systems (DBMS)": [
    {
      id: "p1_12",
      text: "If several elements are competing for the same bucket in the hash table, what is it called?",
      options: ["Diffusion","Replication","Collision","Duplication"],
      answer: "Collision",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p1_41",
      text: "The values appearing in given attributes of any tuple in the referencing relation must likewise occur in specified attributes of at least one tuple in the referenced relation, according to ……….. integrity constraint.",
      options: ["Referential","Primary","Referencing","Specific"],
      answer: "Referential",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p1_45",
      text: "Which of the following is not the utility of DBMS?\ni) Backup ii) Loading iii) Process Organization iv) File organization",
      options: ["i, ii, and iv only","i, ii and iii only","i, iii and iv only","i, ii, iii, and iv"],
      answer: "i, ii, iii, and iv",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p1_46",
      text: "For designing a normal RDBMS which of the following normal form is considered adequate?",
      options: ["4NF","3NF","2NF","5NF"],
      answer: "3NF",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p1_47",
      text: "Consider the relation R (A, B, C, D, E) with the following functional dependencies: ABC -> DE and D ->AB. The maximum number of super keys for R is",
      options: ["3","2","8","9"],
      answer: "8",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p1_50",
      text: "The database system must take special actions to ensure that transactions operate properly without interference from concurrently executing database statements. This property is referred to as ……..",
      options: ["Atomicity","Durability","Isolation","All of the mentioned"],
      answer: "Isolation",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p2_42",
      text: "Which command is used to remove a relation from an SQL?",
      options: ["Drop table","Delete","Purge","Remove"],
      answer: "Drop table",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p2_43",
      text: "The traditional storage of data organized by the customer, stored in separate folders in filing cabinets is an example of ______________ type of ‘database’ management system.",
      options: ["Object-oriented","Relational","Network","Hierarchical"],
      answer: "Hierarchical",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p2_44",
      text: "Which of the following is the subset of SQL commands used to manipulate Oracle Structures, including tables?",
      options: ["Data Described Language","Data Retrieval Language","Data Manipulation Language","Data Definition Language"],
      answer: "Data Definition Language",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p2_49",
      text: "Key to represent the relationship between tables is called",
      options: ["primary key","secondary key","foreign key","none of the above"],
      answer: "foreign key",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p2_50",
      text: "In an E-R diagram an entity set is represent by a",
      options: ["rectangle","ellipse","Diamond box","circle"],
      answer: "rectangle",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_2",
      text: "According to the identity law, what will be the output of A+0?",
      options: ["1","A","0","None"],
      answer: "A",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_41",
      text: "The given Query can also be replaced with_______:\n\n```sql\nSELECT name, course_id \nFROM instructor, teaches \nWHERE instructor_ID = teaches_ID;\n```",
      options: ["Select name,course_id from teaches,instructor where instructor_id=course_id;","Select name, course_id from instructor natural join teaches;","Select name, course_id from instructor;","Select course_id from instructor join teaches;"],
      answer: "Select name, course_id from instructor natural join teaches;",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_43",
      text: "In case of any shut down during transaction before commit which of the following statement is done automatically ?",
      options: ["View","Commit","Rollback","Flashback"],
      answer: "Rollback",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_44",
      text: "A system is in a _______state if there exists a set of transactions such that every transaction in the set is waiting for another transaction in the set.",
      options: ["Idle","Waiting","Deadlock","Ready"],
      answer: "Deadlock",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_47",
      text: "In the following Query, which of the following can be placed in the Query's blank portion to display the salary from highest to lowest amount, and sorting the employs name alphabetically?\n\n```sql\nSELECT *\nFROM instructor\nORDER BY salary ___, name ___;\n```",
      options: ["Ascending, Descending","Asc, Desc","Desc, Asc","All of these"],
      answer: "Desc, Asc",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p3_49",
      text: "In which one of the following, the multiple lower entities are grouped (or combined) together to form a single higher-level entity?",
      options: ["Specialization","Generalization","Aggregation","None of these"],
      answer: "Generalization",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_19",
      text: "Which data structure is suitable for implementing recursive algorithms?",
      options: ["Queue","Stack","Linked List","Tree"],
      answer: "Stack",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_20",
      text: "What is the worst-case time complexity of searching an element in a hash table with n elements?",
      options: ["O(1)","O(log n)","O(n)","O(n log n)"],
      answer: "O(n)",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_41",
      text: "What is the primary purpose of a database management system (DBMS)?",
      options: ["To create websites","To manage hardware resources","To organize and manipulate data","To encrypt data"],
      answer: "To organize and manipulate data",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_42",
      text: "Which of the following is NOT a type of database model?",
      options: ["Relational","Hierarchical","Network","Sequential"],
      answer: "Sequential",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_43",
      text: "What is the role of SQL (Structured Query Language) in a DBMS?",
      options: ["To design user interfaces","To perform data analysis","To interact with databases","To manage network connections"],
      answer: "To interact with databases",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_44",
      text: "Which of the following is a key feature of a relational database?",
      options: ["Stores data in tables","Organizes data in a tree structure","Requires a complex schema","Uses pointers to connect records"],
      answer: "Stores data in tables",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_45",
      text: "What is the purpose of a primary key in a relational database table?",
      options: ["To uniquely identify each record","To store large amounts of data","To perform complex calculations","To link multiple tables"],
      answer: "To uniquely identify each record",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_46",
      text: "Which SQL command is used to retrieve data from a database table?",
      options: ["SELECT","UPDATE","INSERT","DELETE"],
      answer: "SELECT",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_47",
      text: "What is the role of indexing in a database management system?",
      options: ["To secure data","To optimize query performance","To encrypt data","To generate reports"],
      answer: "To optimize query performance",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_48",
      text: "Which type of join combines rows from two or more tables based on a related column between them?",
      options: ["Inner join","Outer join","Cross join","Self join"],
      answer: "Inner join",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_49",
      text: "Which of the following is NOT a property of transactions in a database?",
      options: ["Atomicity","Consistency","Isolation","Deletion"],
      answer: "Deletion",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p4_50",
      text: "What is the purpose of normalization in database design?",
      options: ["To reduce data redundancy","To increase data security","To improve query performance","To encrypt data"],
      answer: "To reduce data redundancy",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_42",
      text: "Rows of a relation are known as the _______.",
      options: ["Degree","Tuples","Entity","All of the above"],
      answer: "Tuples",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_43",
      text: "Which one of the following commands is used for removing (or deleting) a relation forms the SQL database?",
      options: ["Delete","Drop","Remove","All of the above"],
      answer: "Drop",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_44",
      text: "In order to undo the work of transaction after last commit which one should be used ?",
      options: ["View","Commit","Rollback","Flashback"],
      answer: "Rollback",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_46",
      text: "When transaction Ti requests a data item currently held by Tj , Ti is allowed to wait only if it has a timestamp larger than that of Tj (that is, Ti is younger than Tj ). Otherwise, Tj is rolled back (Tj is wounded by Ti ). This is",
      options: ["Wait-die","Wait-wound","Wound-wait","Wait"],
      answer: "Wound-wait",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_48",
      text: "A __________ is a special kind of a store procedure that executes in response to certain action on the table like insertion, deletion or updation of data.",
      options: ["Procedures","Triggers","Functions","None of the mentioned"],
      answer: "Triggers",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_49",
      text: "The SQL command used to delete all records from a table but keep the structure intact is----?",
      options: ["Delete","Truncate","Drop","Remove"],
      answer: "Truncate",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p5_50",
      text: "Which database handles full text data, image, audio and video?",
      options: ["Multimedia database","Video on demand database","Graphics database","Transaction database"],
      answer: "Multimedia database",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p6_46",
      text: "A Relation in which every non key attribute is fully functionally dependent on the primary key and which has no transitive dependencies is in",
      options: ["INF","2NF","BCNF","3NF"],
      answer: "BCNF",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p6_48",
      text: "Identify the minimal key for relational scheme R (U, V, W, X, Y, Z) with functional dependencies F = {U → V, V → W, W → X, VX → Z}",
      options: ["UV","UW","UX","UY"],
      answer: "UY",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_33",
      text: "An entity in A is associated with at most one entity in B. An entity in B can be associated with any number of entities in A.",
      options: ["One-to-many","One-to-one","Many-to-many","Many-to-one"],
      answer: "Many-to-one",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_34",
      text: "If every non-key attribute is functionally dependent on primary key, then relation is in",
      options: ["1NF","2NF","3NF","4NF"],
      answer: "2NF",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_35",
      text: "In the following query, ORDER BY salary ____ name alphabetically.\nSELECT * FROM Instructor ORDER BY salary ____ name alphabetically?",
      options: ["Ascending, Descending","Ascending, Ascending","Descending, Ascending","Descending, Descending"],
      answer: "Descending, Descending",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_36",
      text: "A system is in a ______ state if there exists a set of transactions such that every transaction is waiting for another transaction.",
      options: ["Idle","Waiting","Deadlock","Ready"],
      answer: "Deadlock",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_37",
      text: "Key to represent relationship between tables is called",
      options: ["Primary key","Secondary key","Foreign key","None"],
      answer: "Foreign key",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_38",
      text: "In an E-R diagram, an entity is represented by a",
      options: ["Rectangle","Ellipse","Diamond","Circle"],
      answer: "Rectangle",
      subject: "Database Management Systems (DBMS)"
    },
    {
      id: "p7_40",
      text: "Identify the minimal key for relation scheme R(U,V,W,X,Y,Z) with functional dependencies\n{U→V, V→W, W→X, VX→Z}",
      options: ["UV","UW","UX","UY"],
      answer: "",
      subject: "Database Management Systems (DBMS)"
    },
  ],
  "Operating Systems (OS)": [
    {
      id: "p1_13",
      text: "What is the value of the postfix expression 6 3 2 4 + – *? (Consider the numbers as single digit)",
      options: ["18","24","-24","-18"],
      answer: "-18",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_18",
      text: "Consider the following data and specify which one is Preorder Traversal Sequence, Inorder and Postorder sequences.\nS1: N, M, P, O, Q\nS2: N, P, Q, O, M\nS3: M, N, O, P, Q",
      options: ["S1 is preorder, S2 is inorder and S3 is postorder","S1 is inorder, S2 is preorder and S3 is postorder","S1 is inorder, S2 is postorder and S3 is preorder","S1 is postorder, S2 is inorder and S3 is preorder"],
      answer: "S1 is inorder, S2 is postorder and S3 is preorder",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_22",
      text: "Which among the following are functions of an OS?",
      options: ["Interface between user and hardware","Resource allocator","Memory management","All of the above"],
      answer: "All of the above",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_23",
      text: "In ………………system, each processor is given a predefined task. There is a master processor that gives instruction to all the other processor.",
      options: ["Symmetric Multiprocessors","Asymmetric Multiprocessors","Hard real Time operating system","Soft real time operating system"],
      answer: "Asymmetric Multiprocessors",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_24",
      text: "Time required by a process for CPU execution is called",
      options: ["Arrival time","Completion time","Burst time","None of the above"],
      answer: "Burst time",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_25",
      text: "The strategy of making processes that are logically runnable to be temporarily suspended is called…",
      options: ["Non preemptive scheduling","Preemptive scheduling","shortest job first","First come First served"],
      answer: "Preemptive scheduling",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_26",
      text: "A deadlock avoidance algorithm, Resource allocation state ids defined by…………….",
      options: ["The number of available resources","The number of allocated resources","The maximum demands of the processes","All of the above"],
      answer: "All of the above",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_27",
      text: "When a process are loaded and removed from memory, the free memory space is broken into little pieces. This issue is termed as.",
      options: ["Paging","Fragmentation","Process Scheduling","Segmentation"],
      answer: "Fragmentation",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_28",
      text: "Which of the following is a process of swapping in the virtual memory system?",
      options: ["Demand Paging","Page Fault","Thrashing","Process Scheduling"],
      answer: "Demand Paging",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_29",
      text: "Which of the following results in the least number of page faults",
      options: ["First In First Out Algorithm","Last In First Out Algorithm","Optimal Page Replacement Algorithm","Least Recently Used (LRU) Page Replacement Algorithm"],
      answer: "Optimal Page Replacement Algorithm",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_37",
      text: "Translate the following statement into First order logic. “For every a, if a is a philosopher, then a is a scholar”",
      options: ["∀ a philosopher(a) scholar(a)","∃ a philosopher(a) scholar(a)","All of the mentioned","None of the mentioned"],
      answer: "∀ a philosopher(a) scholar(a)",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p1_49",
      text: "Which refers to a property of computer to run several operation simultaneously and possible as computers await response of each other?",
      options: ["Concurrency","Deadlock","Backup","Recovery"],
      answer: "Concurrency",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_2",
      text: "The interrupt service mechanism in which the requesting device identifies itself to the processor to be serviced is",
      options: ["Polling","Vectored interrupts","Interrupt nesting","none of these"],
      answer: "Vectored interrupts",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_9",
      text: "After the completion of the DMA transfer, the processor is notified by __________",
      options: ["Acknowledge signal","Interrupt signal","WMFC signal","None of the mentioned"],
      answer: "Interrupt signal",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_10",
      text: "To overcome the conflict over the possession of the BUS we use ______",
      options: ["Optimizers","BUS arbitrators","Multiple BUS structure","None of the mentioned"],
      answer: "BUS arbitrators",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_14",
      text: "What is the value of the postfix expression 6 3 2 4 + – *?",
      options: ["1","40","74","-18"],
      answer: "-18",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_15",
      text: "Which of the following is the most widely used external memory data structure?",
      options: ["AVL tree","B-tree","Red-black tree","Both AVL tree and Red-black tree"],
      answer: "B-tree",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_18",
      text: "Convert the following infix expressions into its equivalent postfix expressions. (A + B ⋀D)/(E – F)+G",
      options: ["(A B D ⋀ + E F – / G +)","(A B D +⋀ E F – / G +)","(A B D ⋀ + E F/- G +)","(A B D E F + ⋀ / – G +)"],
      answer: "(A B D ⋀ + E F – / G +)",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_21",
      text: "For an effective operating system, when to check for deadlock?",
      options: ["every time a resource request is made at fixed time intervals","at fixed time intervals","at regular time intervals","none of the mentioned"],
      answer: "every time a resource request is made at fixed time intervals",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_22",
      text: "On systems where there are multiple operating system, the decision to load a particular one is done by _____________",
      options: ["process control block","file control block","boot loader","bootstrap"],
      answer: "boot loader",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_23",
      text: "Which is the most optimal scheduling algorithm?",
      options: ["FCFS – First come First served","SJF – Shortest Job First","RR – Round Robin","None of the mentioned"],
      answer: "SJF – Shortest Job First",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_24",
      text: "Consider the following set of processes, the length of the CPU burst time given in milliseconds.\nP1: 6, P2: 8, P3: 7, P4: 3. Assuming SJF, waiting time for P1?",
      options: ["3ms","0ms","16ms","9ms"],
      answer: "3ms",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_26",
      text: "A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called ____________",
      options: ["data consistency","race condition","aging","starvation"],
      answer: "race condition",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_27",
      text: "In multiprogramming environment, the OS decides which process gets the processor when and for how much time. This function is called _____________.",
      options: ["Process scheduling","Process rescheduling","Traffic controller","Process management"],
      answer: "Process scheduling",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_28",
      text: "In which type of Fragmentation, Memory block assigned to process is bigger. Some portion of memory is left unused, as it cannot be used by another process.",
      options: ["External fragmentation","Internal fragmentation","Both A and B","None of the above"],
      answer: "Internal fragmentation",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_29",
      text: "In Round Robin Scheduling, Each process is provided a fix time to execute, it is called a?",
      options: ["Batch Time","Job Time","quantum","Period"],
      answer: "quantum",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p2_30",
      text: "How many state are there in Process Life Cycle?",
      options: ["4","5","6","7"],
      answer: "5",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_7",
      text: "An instruction format has the following structure :\nInstruction Number: Opcode destination reg, source reg-1, source reg-2\n\nConsider the following sequence of instructions to be executed in a pipelined processor:\n\n```\nI1: DIV R3, R1, R2\nI2: SUB R5, R3, R4\nI3: ADD R3, R5, R6\nI4: MUL R7, R3, R8\n```\n\nWhich of the following statements is/are TRUE?",
      options: ["There is a RAW dependency on R3 between I1 and I2","There is a WAR dependency on R3 between I1 and I3","There is a RAW dependency on R3 between I2 and I3","There is a WAW dependency on R3 between I3 and I4"],
      answer: "There is a RAW dependency on R3 between I1 and I2",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_8",
      text: "For computers based on three-address instruction formats, each address field can be used to specify which of the following:\n\n(S1) A memory operand\n(S2) A processor register\n(S3) An implied accumulator register",
      options: ["Either S1 or S2","Either S2 or S3","Only S2 and S3","All of S1,S2 and S3"],
      answer: "Either S1 or S2",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_10",
      text: "Consider the following processor design characteristics.\n\nI. Register-to-register arithmetic operations only\nII. Fixed-length instruction format\nIII. Hardwired control unit\n\nWhich of the characteristics above are used in the design of a RISC processor?",
      options: ["I and II only","II and III only","I and III only","I, II and III only"],
      answer: "I, II and III only",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_22",
      text: "If the page size increases, the internal fragmentation is also?",
      options: ["Decreases","Increases","Remains constant","None of these"],
      answer: "Increases",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_23",
      text: "Which one of the following isn't considered a real-time operating system?",
      options: ["PSOS","linuxRT","VRTX","Windows"],
      answer: "Windows",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_24",
      text: "Thrashing occurs in a system when:",
      options: ["The processes on the system access pages and not memory frequently","A page fault pops up","The processes on the system are in running state","Processes on the system are in the waiting state"],
      answer: "The processes on the system access pages and not memory frequently",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_25",
      text: "FIFO policy is used in a system for page replacement. It consists of 4-page frames, and no pages loaded, to start with. This system initially accesses 100 separate pages in a particular order. It then accesses these same 100 pages. The difference is that now they are in the reverse order. Considering this, how many page faults would occur here?",
      options: ["192","195","196","197"],
      answer: "196",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_26",
      text: "An OS utilises the SRT or Shortest Remaining Time first process scheduling algorithm. Let us consider the execution time and arrival time for these processes:\n\n```\nProcess  Arrival time  Execution time\nP1       0             20\nP2       15            25\nP3       30            10\nP4       45            15\n```\n\nThe total waiting time for the P2 process would be:",
      options: ["55","40","15","5"],
      answer: "15",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_27",
      text: "In a process, the following code is executed:\n\n```c\nfork();\nfork();\nfork();\n```\n\nAs a result, a total of ________ number of child processes will be created.",
      options: ["8","7","4","3"],
      answer: "7",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_29",
      text: "Which of the following \"semaphore\" can take the non-negative integer values?",
      options: ["Binary Semaphore","Counting Semaphore","Real Semaphore","None of these"],
      answer: "Counting Semaphore",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_30",
      text: "Which of the following operating system does not require a command to run?",
      options: ["Kali Linux","Windows","Unix","All of the these"],
      answer: "Windows",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_40",
      text: "Which of the following are valid 3D image processing techniques?",
      options: ["Motion","Texture","Contour","All of these"],
      answer: "All of these",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p3_46",
      text: "Which one of the following given statements possibly contains the error?",
      options: ["select * from emp where empid = 10003;","select empid from emp where empid = 10006;","select empid from emp;","select empid where empid = 1009 and Lastname='GELLER';"],
      answer: "select empid where empid = 1009 and Lastname='GELLER';",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_3",
      text: "What is the purpose of the Control Unit (CU) in a CPU?",
      options: ["Performs arithmetic operations","Executes instructions fetched from memory","Stores data for future use","Converts analog signals to digital signals"],
      answer: "Executes instructions fetched from memory",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_5",
      text: "What is the role of the Memory Management Unit (MMU) in a computer system?",
      options: ["Controls input/output operations","Manages virtual memory","Executes arithmetic operations","Converts analog signals to digital signals"],
      answer: "Manages virtual memory",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_7",
      text: "What is the purpose of the Von Neumann architecture?",
      options: ["To execute multiple instructions simultaneously","To separate data and instructions","To store data in a hierarchical structure","To allow programs to modify their own instructions"],
      answer: "To allow programs to modify their own instructions",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_21",
      text: "What is the main purpose of an operating system?",
      options: ["To manage hardware resources","To execute applications","To store data","To compile code"],
      answer: "To manage hardware resources",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_22",
      text: "Which of the following is NOT a function of the operating system?",
      options: ["Memory management","Process management","File management","Data encryption"],
      answer: "Data encryption",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_23",
      text: "Which component of the operating system is responsible for managing input and output operations?",
      options: ["Kernel","Shell","Device drivers","File system"],
      answer: "Device drivers",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_24",
      text: "What is the primary role of the scheduler in an operating system?",
      options: ["Allocating memory to processes","Handling input/output operations","Managing the execution of processes","Creating new processes"],
      answer: "Managing the execution of processes",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_25",
      text: "Which type of scheduling algorithm gives each process an equal amount of CPU time?",
      options: ["Round Robin","First Come First Serve (FCFS)","Shortest Job Next (SJN)","Priority Scheduling"],
      answer: "Round Robin",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_26",
      text: "What is the purpose of virtual memory in an operating system?",
      options: ["To increase the size of physical memory","To provide a way for processes to communicate","To allow processes to execute simultaneously","To extend the available memory beyond physical RAM"],
      answer: "To extend the available memory beyond physical RAM",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_27",
      text: "Which of the following is NOT a component of the process control block (PCB)?",
      options: ["Process ID","Program counter","Stack pointer","File descriptor"],
      answer: "File descriptor",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_28",
      text: "Which file system is commonly used in Windows operating systems?",
      options: ["NTFS","ext4","FAT32","HFS+"],
      answer: "NTFS",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_29",
      text: "Which of the following is NOT a type of operating system?",
      options: ["Real-time operating system","Network operating system","Distributed operating system","Loop operating system"],
      answer: "Loop operating system",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_30",
      text: "Which of the following is NOT a function of the shell in an operating system?",
      options: ["Interpreting commands","Managing files and directories","Providing a user interface","Allocating memory"],
      answer: "Allocating memory",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p4_37",
      text: "Which term describes the process of a machine learning model improving its performance over time?",
      options: ["Training","Testing","Evaluation","Validation"],
      answer: "Training",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_4",
      text: "The central processing unit and memory are located on the",
      options: ["Expansion board","Motherboard","Storage device","None of these"],
      answer: "Motherboard",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_22",
      text: "In priority scheduling algorithm ____________",
      options: ["CPU is allocated to the process with highest priority","CPU is allocated to the process with lowest priority","Equal priority processes cannot be scheduled","None of the mentioned"],
      answer: "CPU is allocated to the process with highest priority",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_23",
      text: "In a deadlock avoidance algorithm, Resource allocation state ids defined by…………….",
      options: ["The number of available resources","The number of allocated resources","The maximum demands of the processes","All of the above"],
      answer: "All of the above",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_24",
      text: "In priority scheduling algorithm, when a process arrives at the ready queue, its priority is compared with the priority of ____________",
      options: ["All process","Currently running process","Parent process","Init process"],
      answer: "All process",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_25",
      text: "Calculate the internal fragmentation if page size is 4KB and process size is 103KB.",
      options: ["3KB","4KB","1KB","2KB"],
      answer: "3KB",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_26",
      text: "In multilevel feedback scheduling algorithm ____________",
      options: ["A process can move to a different classified ready queue","Classification of ready queue is permanent","Processes are not classified into groups","None of the mentioned"],
      answer: "A process can move to a different classified ready queue",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_27",
      text: "What are the two steps of a process execution?",
      options: ["I/O & OS Burst","CPU & I/O Burst","Memory & I/O Burst","OS & Memory Burst"],
      answer: "CPU & I/O Burst",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_28",
      text: "Which of the following is true with regard to Round Robin scheduling technique?",
      options: ["Responds poorly to short process with small time quantum.","Works like SJF for larger time quantum","Does not use a prior knowledge of burst times of processes.","Ensure that the ready queue is always of the same size."],
      answer: "Does not use a prior knowledge of burst times of processes.",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_29",
      text: "The process of swapping data between memory and disk when memory is full is called:",
      options: ["Fragmentation","Segmentation","Paging","Thrashing"],
      answer: "Paging",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_30",
      text: "A minimum of _____ variable(s) is/are required to be shared between processes to solve the critical section problem.",
      options: ["One","Two","Three","Four"],
      answer: "Three",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p5_47",
      text: "Which refers to a property of computer to run several operations simultaneously and possible as computers await response of each other",
      options: ["Concurrency","Deadlock","Backup","Recovery"],
      answer: "Concurrency",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p6_2",
      text: "A 64-bit processor can support a maximum memory of 8 GB, where the memory is word-addressable (one word is of 64 bits). The size of the address bus of the processor is at least____ bits.",
      options: ["30","31","32","none"],
      answer: "31",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p6_8",
      text: "The stage delays in a 4-stage pipeline are 900, 450, 400 and 350 picoseconds. The first stage (with delay 900 picoseconds) is replaced with a functionally equivalent design involving two stages with respective delays 600 and 550 picoseconds. The throughput increase of the pipeline is _______ percent.",
      options: ["38","30","58","50"],
      answer: "58",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p6_26",
      text: "A system has two processes and three identical resources. Each process needs two resources to proceed. Then",
      options: ["Deadlock is possible","Deadlock is not possible","Starvation may be present","Thrashing"],
      answer: "Deadlock is possible",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p6_47",
      text: "Specialization is __________ process.",
      options: ["Top-down","Bottom up","Both (a) and (b)","None of these"],
      answer: "Top-down",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_12",
      text: "In a process the following code is executed:\nfork();\nfork();\nfork();\nAs a result, total number of child processes created is",
      options: ["8","7","4","3"],
      answer: "7",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_14",
      text: "Which scheduling algorithm is non-preemptive?",
      options: ["Round Robin","First-In First-Out","Multilevel Queue Scheduling","Multilevel Queue Scheduling with Feedback"],
      answer: "First-In First-Out",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_15",
      text: "Which is NOT a component of Process Control Block (PCB)?",
      options: ["Process ID","Program counter","Stack pointer","File descriptor"],
      answer: "File descriptor",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_16",
      text: "Which is NOT a function of the shell in an operating system?",
      options: ["Interpreting commands","Managing files and directories","Providing a user interface","Allocating memory"],
      answer: "Allocating memory",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_19",
      text: "In priority scheduling algorithm, when a process arrives at ready queue, its priority is compared with the priority of",
      options: ["All process","Currently running process","Parent process","Init process"],
      answer: "Currently running process",
      subject: "Operating Systems (OS)"
    },
    {
      id: "p7_30",
      text: "The central processing unit and memory are located in ______",
      options: ["Expansion board","Motherboard","Storage device","None of these"],
      answer: "Motherboard",
      subject: "Operating Systems (OS)"
    },
  ],
};
