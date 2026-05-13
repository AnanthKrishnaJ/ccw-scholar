const fs = require('fs');

const rawMay2024 = `
1. **The _____unit is often known as the computer system's nerve center.**
   a) Input unit
   b) Output unit
   c) Arithmetic and logic unit
   ✅ d) Control unit

2. **According to the identity law, what will be the output of A+0?**
   a) 1
   ✅ b) A
   c) 0
   d) None

3. **Full-Adder circuit needs ______inputs and _______outputs.**
   a) Three binary inputs and Three binary outputs
   b) Two binary inputs and Three binary outputs
   c) Four binary inputs and Three binary outputs
   ✅ d) Three binary inputs and Two binary outputs

4. **When both S and R are set to logic 1 in an S-R flip flop, what happens?**
   a) 0
   b) 1
   ✅ c) Undefined
   d) None of these

5. **Full adders are binary adders that add ______binary numbers and output two bits, the sum, and the carry.**
   a) One
   b) Two
   ✅ c) Three
   d) Zero

6. **Each cache location in ________cache memory holds both the memory address and the contents**
   a) Direct mapping
   ✅ b) Full Associative
   c) Set-Associative
   d) None of these

7. **An instruction format has the following structure :
Instruction Number: Opcode destination reg, source reg-1, source reg-2
Consider the following sequence of instructions to be executed in a pipelined processor:
I1: DIV R3, R1, R2
I2: SUB R5, R3, R4
I3: ADD R3, R5, R6
I4: MUL R7, R3, R8
Which of the following statements is/are TRUE?**
   ✅ a) There is a RAW dependency on R3 between I1 and I2
   b) There is a WAR dependency on R3 between I1 and I3
   c) There is a RAW dependency on R3 between I2 and I3
   d) There is a WAW dependency on R3 between I3 and I4

8. **For computers based on three-address instruction formats, each address field can be used to specify which of the following:
(S1) A memory operand
(S2) A processor register
(S3) An implied accumulator register**
   ✅ a) Either S1 or S2
   b) Either S2 or S3
   c) Only S2 and S3
   d) All of S1,S2 and S3

9. **Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?**
   ✅ a) DMA based I/O transfer
   b) Interrupt driven I/O transfer
   c) Polling based I/O transfer
   d) Programmed I/O transfer

10. **Consider the following processor design characteristics.
I. Register-to-register arithmetic operations only
II. Fixed-length instruction format
III. Hardwired control unit
Which of the characteristics above are used in the design of a RISC processor?**
    a) I and II only
    b) II and III only
    c) I and III only
    ✅ d) I, II and III only

11. **How the 2nd element in an array accessed is based on pointer notation?**
    a) *a + 2
    ✅ b) *(a+2)
    c) *(*a + 2)
    d) &(a + 2)

12. **What will be the output of the following code snippet?
void solve() {
int a[] = {1, 2, 3, 4, 5};
int sum = 0;
for(int i = 0; i < 5; i++) {
if(i % 2 == 0) {
sum += a[i];
}
}
cout << sum << endl;
}**
    a) 5
    b) 15
    ✅ c) 9
    d) 6

13. **When a pop() operation is called on an empty queue, what is the condition called?**
    a) Overflow
    ✅ b) Underflow
    c) Syntax Error
    d) Garbage Value

14. **Which of the following data structures finds its use in recursion?**
    ✅ a) Stack
    b) Arrays
    c) Linked List
    d) Queues

15. **If the elements '1', '2', '3' and '4' are inserted in a queue, what would be order for the removal?**
    ✅ a) 1234
    b) 4321
    c) 3241
    d) None of these

16. **The time complexity of enqueue operation in Queue is**
    ✅ a) O(1)
    b) O(n)
    c) O(logn)
    d) O(nlogn)

17. **If circular queue is implemented using array having size MAX_SIZE in which array index starts with 0, front points to the first element in the queue, and rear points to the last element in the queue. Which one of the following conditions used to specify that the circular queue is empty?**
    ✅ a) Front=rear= -1
    b) Front=rear=0
    c) Front=rear+1
    d) None of these

18. **The number of edges in a complete graph of n vertices is**
    a) n(n+1)/2
    ✅ b) n(n-1)/2
    c) n2 /2
    d) )n

19. **Identify the data structure which allows deletions at both ends of the list but insertion at only one end. A**
    ✅ a) Input restricted dequeue
    b) Output restricted qequeue
    c) Priority queues
    d) Stack

20. **Minimum number of fields in each node of a doubly linked list is**
    a) 2
    ✅ b) 3
    c) 4
    d) None of these

21. **Banker's algorithm is used ?**
    ✅ a) To prevent deadlock
    b) For deadlock recovery
    c) To solve the deadlock
    d) None of these

22. **If the page size increases, the internal fragmentation is also?**
    a) Decreases
    ✅ b) Increases
    c) Remains constant
    d) None of these

23. **Which one of the following isn't considered a real-time operating system?**
    a) PSOS
    b) linuxRT
    c) VRTX
    ✅ d) Windows

24. **Thrashing occurs in a system when:**
    ✅ a) The processes on the system access pages and not memory frequently
    b) A page fault pops up
    c) The processes on the system are in running state
    d) Processes on the system are in the waiting state

25. **FIFO policy is used in a system for page replacement. It consists of 4-page frames, and no pages loaded, to start with. This system initially accesses 100 separate pages in a particular order. It then accesses these same 100 pages. The difference is that now they are in the reverse order. Considering this, how many page faults would occur here?**
    a) 192
    b) 195
    ✅ c) 196
    d) 197

26. **An OS utilises the SRT or Shortest Remaining Time first process scheduling algorithm. Let us consider the execution time and arrival time for these processes:
Process Arrival time Execution time
P1 : 0 20
P2 : 15 25
P3 : 30 10
P4 : 45 15
The total waiting time for the P2 process would be:**
    a) 55
    b) 40
    ✅ c) 15
    d) 5

27. **In a process, the following code is executed:
fork();
fork();
fork();
As a result, a total of ________number of child processes will be created.**
    a) 8
    ✅ b) 7
    c) 4
    d) 3

28. **Which conditions must be satisfied to solve a critical section problem?**
    a) Bounded Waiting
    b) Progress
    c) Mutual Exclusion
    ✅ d) All of these

29. **Which of the following "semaphore" can take the non-negative integer values?**
    a) Binary Semaphore
    ✅ b) Counting Semaphore
    c) Real Semaphore
    d) None of these

30. **Which of the following operating system does not require a command to run?**
    a) Kali Linux
    ✅ b) Windows
    c) Unix
    d) All of the these

31. **If a robot is able to change its own trajectory as per the external conditions, then the robot is considered as the**
    a) Mobile
    b) Open Loop
    c) Non-Servo
    ✅ d) Intelligent

32. **A technique that was developed to determine whether a machine could or could not demonstrate the artificial intelligence known as the**
    a) Boolean Algebra
    ✅ b) Turing Test
    c) Logarithm
    d) Algorithm

33. **The available ways to solve a problem of state-space-search.**
    a) 1
    ✅ b) 2
    c) 3
    d) 4

34. **Which rule is applied for the Simple reflex agent?**
    a) Simple-action rule
    b) Simple & Conditi n-action rule
    ✅ c) Condition-action rule
    d) None of these

35. **What does the Bayesian network provide?**
    a) Partial description of the domain
    b) Complete description of the problem
    ✅ c) Complete description of the domain
    d) None of the mentioned

36. **The name of the Artificial Intelligence system developed by Daniel Bobrow ?**
    a) BACON
    b) SIMD
    ✅ c) STUDENT
    d) None of these

37. **What is meant by a "Complete Algorithm"?**
    a) If a solution exists, the algorithm will find it before terminating.
    b) It will find the solution in a finite amount of time.
    ✅ c) Both A and B.
    d) None of the above.

38. **What is the work of Task Environment and Rational Agents?**
    ✅ a) Problem and Solution
    b) Solution and Problem
    c) Observation and Problem
    d) Observation and Solution

39. **Which of the following are appropriate levels for a knowledge-based AI agent?**
    a) Knowledge Level
    b) Logical Level
    c) Implementation Level
    ✅ d) All of the above

40. **Which of the following are valid 3D image processing techniques?**
    a) Motion
    b) Texture
    c) Contou
    ✅ d) All of these

41. **The given Query can also be replaced with_______:
SELECT name, course_id FROM instructor, teaches WHERE instructor_ID= teaches_ID;**
    a) Select name,course_id from teaches,instructor where instructor_id=course_id;
    ✅ b) Select name, course_id from instructor natural join teaches;
    c) Select name, course_id from instructor;
    d) Select course_id from instructor join teaches;

42. **Which one of the following is a type of Data Manipulation Command?**
    a) Create
    b) Alter
    ✅ c) Delete
    d) All of these

43. **In case of any shut down during transaction before commit which of the following statement is done automatically ?**
    a) View
    b) Commit
    ✅ c) Rollback
    d) Flashback

44. **A system is in a _______state if there exists a set of transactions such that every transaction in the set is waiting for another transaction in the set.**
    a) Idle
    b) Waiting
    ✅ c) Deadlock
    d) Ready

45. **Which refers to a property of computer to run several operation simultaneously and possible as computers await response of each other**
    ✅ a) Concurrency
    b) Deadlock
    c) Backup
    d) Recovery

46. **Which one of the following given statements possibly contains the error?**
    a) select * from emp where empid = 10003;
    b) select empid from emp where empid = 10006;
    c) select empid from emp;
    ✅ d) select empid where empid = 1009 and Lastname='GELLER';

47. **In the following Query, which of the following can be placed in the Query's blank portion to display the salary from highest to lowest amount, and sorting the employs name alphabetically?
SELECT *
FROM instructor
ORDER BY salary ___, name ___;**
    a) Ascending, Descending
    b) Asc, Desc
    ✅ c) Desc, Asc
    d) All of these

48. **In general, a file is basically a collection of all related_________.**
    a) Rows & Columns
    b) Fields
    c) Database
    ✅ d) Records

49. **In which one of the following, the multiple lower entities are grouped (or combined) together to form a single higher-level entity?**
    a) Specialization
    ✅ b) Generalization
    c) Aggregation
    d) None of these

50. **Select the correct advantages of view.**
    a) Derived columns
    b) Data security
    c) Hiding of complex queries
    ✅ d) All of these
`;

const rawDec2024 = `
1. **What is the primary function of the Arithmetic Logic Unit (ALU) in a CPU?**
   a) Executes instructions
   b) Stores data temporarily
   ✅ c) Performs arithmetic and logical operations
   d) Controls data flow between CPU and memory

2. **Which of the following components is responsible for temporarily storing data and instructions during program execution?**
   a) Cache memory
   b) Hard disk
   c) Registers
   ✅ d) RAM (Random Access Memory)

3. **What is the purpose of the Control Unit (CU) in a CPU?**
   a) Performs arithmetic operations
   ✅ b) Executes instructions fetched from memory
   c) Stores data for future use
   d) Converts analog signals to digital signals

4. **Which of the following is NOT a characteristic of Reduced Instruction Set Computing (RISC) architecture?**
   ✅ a) Large instruction set
   b) Simple instructions
   c) Single clock cycle execution
   d) High performance

5. **What is the role of the Memory Management Unit (MMU) in a computer system?**
   a) Controls input/output operations
   ✅ b) Manages virtual memory
   c) Executes arithmetic operations
   d) Converts analog signals to digital signals

6. **Which of the following is NOT a type of cache memory typically found in computer systems?**
   a) L1 cache
   b) L2 cache
   c) SRAM cache
   ✅ d) DRAM cache

7. **What is the purpose of the Von Neumann architecture?**
   a) To execute multiple instructions simultaneously
   b) To separate data and instructions
   c) To store data in a hierarchical structure
   ✅ d) To allow programs to modify their own instructions

8. **Which of the following is a characteristic of pipelining in computer architecture?**
   a) Increases instruction latency
   b) Decreases throughput
   ✅ c) Allows multiple instructions to be processed simultaneously
   d) Reduces the number of stages in instruction execution

9. **Which of the following is NOT a component of the Instruction Cycle in a CPU?**
   a) Fetch
   b) Decode
   c) Execute
   ✅ d) Transmit

10. **Which organization developed the x86 architecture commonly used in personal computers?**
   a) IBM
   ✅ b) Intel
   c) AMD
   d) ARM

11. **What is the time complexity of searching an element in a binary search tree (BST) with n nodes in the worst case?**
   a) O(log n)
   ✅ b) O(n)
   c) O(n log n)
   d) O(n^2)

12. **Which data structure follows the Last In First Out (LIFO) principle?**
   a) Queue
   ✅ b) Stack
   c) Linked List
   d) Tree

13. **Which of the following operations is NOT typically supported by a stack?**
   a) Push
   b) Pop
   ✅ c) Insert
   d) Peek

14. **Which sorting algorithm has the best average-case time complexity?**
   a) Bubble Sort
   b) Insertion Sort
   ✅ c) Quick Sort
   d) Selection Sort

15. **Which data structure is used to implement priority queues?**
   a) Stack
   b) Queue
   c) Binary Search Tree
   ✅ d) Heap

16. **What is the time complexity of inserting an element at the beginning of an array list with n elements?**
   a) O(1)
   b) O(log n)
   ✅ c) O(n)
   d) O(n^2)

17. **Which data structure is used to implement Breadth First Search (BFS)?**
   a) Stack
   ✅ b) Queue
   c) Linked List
   d) Tree

18. **Which of the following operations is NOT typically supported by a queue?**
   a) Enqueue
   b) Dequeue
   ✅ c) Push
   d) Peek

19. **Which data structure is suitable for implementing recursive algorithms?**
   a) Queue
   ✅ b) Stack
   c) Linked List
   d) Tree

20. **What is the worst-case time complexity of searching an element in a hash table with n elements?**
   a) O(1)
   b) O(log n)
   ✅ c) O(n)
   d) O(n log n)

21. **What is the main purpose of an operating system?**
   ✅ a) To manage hardware resources
   b) To execute applications
   c) To store data
   d) To compile code

22. **Which of the following is NOT a function of the operating system?**
   a) Memory management
   b) Process management
   c) File management
   ✅ d) Data encryption

23. **Which component of the operating system is responsible for managing input and output operations?**
   a) Kernel
   b) Shell
   ✅ c) Device drivers
   d) File system

24. **What is the primary role of the scheduler in an operating system?**
   a) Allocating memory to processes
   b) Handling input/output operations
   ✅ c) Managing the execution of processes
   d) Creating new processes

25. **Which type of scheduling algorithm gives each process an equal amount of CPU time?**
   ✅ a) Round Robin
   b) First Come First Serve (FCFS)
   c) Shortest Job Next (SJN)
   d) Priority Scheduling

26. **What is the purpose of virtual memory in an operating system?**
   a) To increase the size of physical memory
   b) To provide a way for processes to communicate
   c) To allow processes to execute simultaneously
   ✅ d) To extend the available memory beyond physical RAM

27. **Which of the following is NOT a component of the process control block (PCB)?**
   a) Process ID
   b) Program counter
   c) Stack pointer
   ✅ d) File descriptor

28. **Which file system is commonly used in Windows operating systems?**
   ✅ a) NTFS
   b) ext4
   c) FAT32
   d) HFS+

29. **Which of the following is NOT a type of operating system?**
   a) Real-time operating system
   b) Network operating system
   c) Distributed operating system
   ✅ d) Loop operating system

30. **Which of the following is NOT a function of the shell in an operating system?**
   a) Interpreting commands
   b) Managing files and directories
   c) Providing a user interface
   ✅ d) Allocating memory

31. **Which of the following is the branch of Artificial Intelligence?**
   ✅ a) Machine Learning
   b) Cyber forensics
   c) Full-Stack Developer
   d) Network Design

32. **Which of the following is not a type of machine learning?**
   a) Supervised Learning
   b) Unsupervised Learning
   c) Reinforcement Learning
   ✅ d) Discriminative Learning

33. **Which algorithm is used for classification and regression tasks?**
   a) K-means
   ✅ b) K-nearest neighbors (KNN)
   c) Apriori
   d) QuickSort

34. **In the context of AI, what does NLP stand for?**
   a) Neural Language Processing
   ✅ b) Natural Language Processing
   c) Non-linear Processing
   d) None of the above

35. **Which of the following is a Python library used for data manipulation and analysis?**
   a) NumPy
   ✅ b) Pandas
   c) Matplotlib
   d) TensorFlow

36. **Which one of the following is not a type of neural network?**
   a) Convolutional Neural Network (CNN)
   b) Recurrent Neural Network (RNN)
   c) Recursive Neural Network
   ✅ d) Batch Normalization Network

37. **Which term describes the process of a machine learning model improving its performance over time?**
   ✅ a) Training
   b) Testing
   c) Evaluation
   d) Validation

38. **Which activation function is commonly used in deep learning?**
   a) Sigmoid
   b) Tanh
   c) ReLU
   ✅ d) All of the above

39. **Which of the following is not an evaluation metric for classification problems?**
   a) Accuracy
   b) Precision
   c) Recall
   ✅ d) Mean Squared Error

40. **Which language is primarily used for AI programming?**
   ✅ a) Python
   b) Java
   c) C++
   d) HTML

41. **What is the primary purpose of a database management system (DBMS)?**
   a) To create websites
   b) To manage hardware resources
   ✅ c) To organize and manipulate data
   d) To encrypt data

42. **Which of the following is NOT a type of database model?**
   a) Relational
   b) Hierarchical
   c) Network
   ✅ d) Sequential

43. **What is the role of SQL (Structured Query Language) in a DBMS?**
   a) To design user interfaces
   b) To perform data analysis
   ✅ c) To interact with databases
   d) To manage network connections

44. **Which of the following is a key feature of a relational database?**
   ✅ a) Stores data in tables
   b) Organizes data in a tree structure
   c) Requires a complex schema
   d) Uses pointers to connect records

45. **What is the purpose of a primary key in a relational database table?**
   ✅ a) To uniquely identify each record
   b) To store large amounts of data
   c) To perform complex calculations
   d) To link multiple tables

46. **Which SQL command is used to retrieve data from a database table?**
   ✅ a) SELECT
   b) UPDATE
   c) INSERT
   d) DELETE

47. **What is the role of indexing in a database management system?**
   a) To secure data
   ✅ b) To optimize query performance
   c) To encrypt data
   d) To generate reports

48. **Which type of join combines rows from two or more tables based on a related column between them?**
   ✅ a) Inner join
   b) Outer join
   c) Cross join
   d) Self join

49. **Which of the following is NOT a property of transactions in a database?**
   a) Atomicity
   b) Consistency
   c) Isolation
   ✅ d) Deletion

50. **What is the purpose of normalization in database design?**
   ✅ a) To reduce data redundancy
   b) To increase data security
   c) To improve query performance
   d) To encrypt data
`;

const rawApr2025 = `
1. **The instruction cycle includes which of the following?**
   a) Instruction Decode
   b) Instruction Fetch
   c) Instruction Execute
   ✅ d) All of the above

2. **In cache memory, what does the "hit ratio" represent?**
   a) Percentage of cache used
   b) Access speed of RAM
   ✅ c) Fraction of memory accesses satisfied by cache
   d) Number of CPU cycles saved

3. **The advantage of ............... is that it can reference memory without paying the price of having a full memory address in the instruction.**
   a) Direct addressing
   ✅ b) Indexed addressing
   c) Register addressing
   d) Register Indirect addressing

4. **The central processing unit and memory are located on the**
   a) Expansion board
   ✅ b) Motherboard
   c) Storage device
   d) None of these

5. **RISC stands for**
   ✅ a) Reduce Instruction Set Computer
   b) Risk Instruction Sequential Compilation
   c) Risk Instruction Source Compiler
   d) None of the above

6. **Which of the following is an example of a volatile memory?**
   a) ROM
   b) Flash
   c) Hard disk
   ✅ d) RAM

7. **The minimum time delay between two successive memory read operations is ____**
   ✅ a) Cycle time
   b) Latency
   c) Delay
   d) None of the mentioned

8. **Which register is used to store the memory location to be accessed next?**
   a) MAR
   b) MDR
   ✅ c) PC
   d) IR

9. **The memory blocks are mapped on to the cache with the help of ______**
   a) Hash functions
   b) Vectors
   ✅ c) Mapping functions
   d) None of the mentioned

10. **The CPU responds to the interrupt signal by storing the ________ address from the program counter.**
   a) Stack
   b) Memory
   ✅ c) Return
   d) I/O

11. **The asymptotic time complexity to find an element in a linked list is:**
   a) O(1)
   ✅ b) O(n)
   c) O(n^2)
   d) O(n^4)

12. **Which tree traversal performed on a binary search tree, results in ascending order listing of the keys?**
   a) Pre-order
   ✅ b) In-order
   c) Post-order
   d) Level-order

13. **Which of the following is not the application of stack?**
   ✅ a) Data Transfer between two asynchronous process
   b) Compiler Syntax Analyzer
   c) Tracking of local variables at run time
   d) A parentheses balancing program

14. **The number of elements in the adjacency matrix of a graph having 7 vertices is**
   a) 7
   b) 14
   ✅ c) 49
   d) None of these

15. **What is the value of the postfix expression 6 3 2 4 + – *?**
   a) 74
   ✅ b) -18
   c) 22
   d) 40

16. **Which data structure is used to implement priority queues?**
   a) Stack
   b) Queue
   c) Binary Search Tree
   ✅ d) Heap

17. **In a stack, if a user tries to remove an element from an empty stack, it is called as -----?**
   a) Empty Collection
   b) Overflow
   c) Garbage Collection
   ✅ d) Underflow

18. **Which data structure is suitable for implementing recursive algorithms?**
   a) Queue
   ✅ b) Stack
   c) Linked List
   d) Tree

19. **Which of the following properties are obeyed by all three tree – traversals?**
   ✅ a) Left subtrees are visited before right subtrees
   b) Right subtrees are visited before left subtrees
   c) Root node is visited before left subtree
   d) Root node is visited before right subtree

20. **Which of the following application makes use of a circular linked list?**
   a) Recursive function calls
   b) Undo operation in a text editor
   c) Implement Hash Tables
   ✅ d) Allocating CPU to resources

21. **Which is the initial program that runs when a computer is power up or rebooted**
   ✅ a) Bootstrap program
   b) Operating system
   c) Device Driver
   d) All of the above

22. **In priority scheduling algorithm ____________**
   ✅ a) CPU is allocated to the process with highest priority
   b) CPU is allocated to the process with lowest priority
   c) Equal priority processes cannot be scheduled
   d) None of the mentioned

23. **In a deadlock avoidance algorithm, Resource allocation state ids defined by…………….**
   a) The number of available resources
   b) The number of allocated resources
   c) The maximum demands of the processes
   ✅ d) All of the above

24. **In priority scheduling algorithm, when a process arrives at the ready queue, its priority is compared with the priority of ____________**
   ✅ a) All process
   b) Currently running process
   c) Parent process
   d) Init process

25. **Calculate the internal fragmentation if page size is 4KB and process size is 103KB.**
   ✅ a) 3KB
   b) 4KB
   c) 1KB
   d) 2KB

26. **In multilevel feedback scheduling algorithm ____________**
   ✅ a) A process can move to a different classified ready queue
   b) Classification of ready queue is permanent
   c) Processes are not classified into groups
   d) None of the mentioned

27. **What are the two steps of a process execution?**
   a) I/O & OS Burst
   ✅ b) CPU & I/O Burst
   c) Memory & I/O Burst
   d) OS & Memory Burst

28. **Which of the following is true with regard to Round Robin scheduling technique?**
   a) Responds poorly to short process with small time quantum.
   b) Works like SJF for larger time quantum
   ✅ c) Does not use a prior knowledge of burst times of processes.
   d) Ensure that the ready queue is always of the same size.

29. **The process of swapping data between memory and disk when memory is full is called:**
   a) Fragmentation
   b) Segmentation
   ✅ c) Paging
   d) Thrashing

30. **A minimum of _____ variable(s) is/are required to be shared between processes to solve the critical section problem.**
   a) One
   b) Two
   ✅ c) Three
   d) Four

31. **The component of an Expert system is_________.**
   a) Knowledge Base
   b) Inference Engine
   c) User Interface
   ✅ d) All of the above

32. **What is used in determining the nature of the learning problem?**
   a) Environment A.
   b) Feedback
   ✅ c) Problem
   d) All of the mentioned

33. **A technique that was developed to determine whether a machine could or could not demonstrate the artificial intelligence known as the___**
   a) Boolean Algebra
   ✅ b) Turing Test
   c) Logarithm
   d) Algorithm

34. **Which is used for utility functions in game playing algorithm?**
   a) Linear polynomial
   b) Weighted polynomial
   c) Polynomial
   ✅ d) Linear weighted polynomial

35. **In the context of AI, what does NLP stand for?**
   a) Neural Language Processing
   ✅ b) Natural Language Processing
   c) Non-linear Processing
   d) None of the Above

36. **The external actions of the agent is selected by __________**
   a) Perceive
   b) Performance
   c) Learning
   ✅ d) Actuator

37. **The performance of an agent can be improved by __________**
   ✅ a) Learning
   b) Observing
   c) Perceiving
   d) None of the mentioned

38. **Which is used to provide the feedback to the learning element?**
   ✅ a) Critic
   b) Actuators
   c) Sensor
   d) None of the mentioned

39. **The Face Recognition system is based on?**
   a) Strong Artificial Intelligence approach
   ✅ b) Weak Artificial Intelligence approach
   c) Cognitive Artificial Intelligence approach
   d) Applied Artificial Intelligence approach

40. **What kind of observing environments are present in artificial intelligence?**
   a) Partial
   b) Fully
   c) Learning
   ✅ d) Both Partial & Fully

41. **Which of the following is NOT a type of database model?**
   a) Relational
   b) Hierarchical
   c) Network
   ✅ d) Sequential

42. **Rows of a relation are known as the _______.**
   a) Degree
   ✅ b) Tuples
   c) Entity
   d) All of the above

43. **Which one of the following commands is used for removing (or deleting) a relation forms the SQL database?**
   a) Delete
   ✅ b) Drop
   c) Remove
   d) All of the above

44. **In order to undo the work of transaction after last commit which one should be used ?**
   a) View
   b) Commit
   ✅ c) Rollback
   d) Flashback

45. **What is the purpose of normalization in database design?**
   ✅ a) To reduce data redundancy
   b) To increase data security
   c) To improve query performance
   d) To encrypt data

46. **When transaction Ti requests a data item currently held by Tj , Ti is allowed to wait only if it has a timestamp larger than that of Tj (that is, Ti is younger than Tj ). Otherwise, Tj is rolled back (Tj is wounded by Ti ). This is**
   a) Wait-die
   b) Wait-wound
   ✅ c) Wound-wait
   d) Wait

47. **Which refers to a property of computer to run several operations simultaneously and possible as computers await response of each other**
   ✅ a) Concurrency
   b) Deadlock
   c) Backup
   d) Recovery

48. **A __________ is a special kind of a store procedure that executes in response to certain action on the table like insertion, deletion or updation of data.**
   a) Procedures
   ✅ b) Triggers
   c) Functions
   d) None of the mentioned

49. **The SQL command used to delete all records from a table but keep the structure intact is----?**
   a) Delete
   ✅ b) Truncate
   c) Drop
   d) Remove

50. **Which database handles full text data, image, audio and video?**
   ✅ a) Multimedia database
   b) Video on demand database
   c) Graphics database
   d) Transaction database
`;

const rawDec2025 = `
1. **The central processing unit and memory are located on the**
   a) Expansion board
   ✅ b) Motherboard
   c) Storage device
   d) None of these

2. **A 64-bit processor can support a maximum memory of 8 GB, where the memory is word-addressable (one word is of 64 bits). The size of the address bus of the processor is at least____ bits.**
   a) 30
   ✅ b) 31
   c) 32
   d) none

3. **The advantage of ............... is that it can reference memory without paying the price of having a full memory address in the instruction.**
   a) Direct addressing
   ✅ b) Indexed addressing
   c) Register addressing
   d) Register Indirect addressing

4. **Pipelining improves performance by:**
   a) Decreasing instruction latency
   b) Eliminating data hazards
   ✅ c) Exploiting instruction level parallelism
   d) Decreasing the cache miss rate

5. **A _______________ interrupt is a system that establishes a priority over sources to determine which condition to service first.**
   a) Software.
   b) Hardware.
   ✅ c) Priority
   d) Device

6. **Both the CISC and RISC architectures have been developed to reduce the ……………….**
   a) Time delay
   ✅ b) Semantic gap
   c) Cost
   d) All of the mentioned

7. **To reduce the memory access time we generally make use of …………**
   a) SDRAM’s
   b) Heaps
   ✅ c) Cache’s
   d) Higher capacity RAM’s

8. **The stage delays in a 4-stage pipeline are 900, 450, 400 and 350 picoseconds. The first stage (with delay 900 picoseconds) is replaced with a functionally equivalent design involving two stages with respective delays 600 and 550 picoseconds. The throughput increase of the pipeline is _______ percent.**
   a) 38
   b) 30
   ✅ c) 58
   d) 50

9. **Which of the following is used to overcome the difference in data transfer speeds of various devices?**
   a) Speed enhancing circuit
   b) Bridge circuit
   ✅ c) Buffer register
   d) Combinational circuit

10. **Which of the following is performed by half adder?**
   a) Binary addition operation for 2 decimal inputs
   ✅ b) Binary addition operation for 2 binary inputs
   c) Decimal addition operation for 2 decimal inputs
   d) Binary addition operation for 2 binary inputs

11. **A B-tree of order (degree)5 and of height 3 will have a maximum of ___ keys.**
   a) 624
   b) 249
   ✅ c) 124
   d) 250

12. **Which tree traversal performed on a binary search tree, results in ascending order listing of the keys?**
   a) Pre-order
   ✅ b) In-order
   c) Post-order
   d) Level-order

13. **In a stack, if a user tries to remove an element from empty stack it is called ........................**
   a) Empty collection
   b) Overflow
   c) Garbage Collection
   ✅ d) Underflow

14. **The number of elements in the adjacency matrix of a graph having 7 vertices is**
   a) 7
   b) 14
   c) 36
   ✅ d) None of these

15. **Which data structure follows the Last In First Out (LIFO) principle?**
   a) Queue
   ✅ b) Stack
   c) Linked List
   d) Tree

16. **Which data structure is used to implement priority queues?**
   a) Stack
   b) Queue
   c) Binary Search Tree
   ✅ d) Heap

17. **Which data structure is used to implement Breadth First Search (BFS)?**
   a) Stack
   ✅ b) Queue
   c) Linked List
   d) Tree

18. **Which data structure is suitable for implementing recursive algorithms?**
   a) Queue
   ✅ b) Stack
   c) Linked List
   d) Tree

19. **Which of the following properties are obeyed by all three tree – traversals?**
   ✅ a) Left subtrees are visited before right subtrees
   b) Right subtrees are visited before left subtrees
   c) Root node is visited before left subtree
   d) Root node is visited before right subtree

20. **Which of the following is the most widely used external memory data structure?**
   ✅ a) B-tree
   b) Red-black tree
   c) AVL tree
   d) Both AVL tree and Red-black tree

21. **Which is the initial program that runs when a computer is power up or rebooted**
   ✅ a) Bootstrap program
   b) Operating system
   c) Device Driver
   d) All of the above

22. **In ………………system, each processor is given a predefined task. There is a master processor that gives instruction to all the other processor.**
   a) Symmetric Multiprocessors
   ✅ b) Asymmetric Multiprocessors
   c) Hard real Time operating system
   d) Soft real time operating system

23. **A deadlock avoidance algorithm, Resource allocation state ids defined by…………….**
   a) The number of available resources
   b) The number of allocated resources
   c) The maximum demands of the processes
   ✅ d) All of the above

24. **Which of the following is a process of swapping in the virtual memory system?**
   ✅ a) Demand Paging
   b) Page Fault
   c) Thrashing
   d) Process Scheduling

25. **Calculate the internal fragmentation if page size is 4KB and process size is 103KB.**
   ✅ a) 3KB
   b) 4KB
   c) 1KB
   d) 2KB

26. **A system has two processes and three identical resources. Each process needs two resources to proceed. Then**
   ✅ a) Deadlock is possible
   b) Deadlock is not possible
   c) Starvation may be present
   d) Thrashing

27. **The circular wait condition can be prevented by**
   a) Using thread
   ✅ b) Defining a linear ordering of resource types
   c) Using pipes
   d) All of the above

28. **Which of the following is true with regard to Round Robin scheduling technique?**
   a) Responds poorly to short process with small time quantum.
   b) Works like SJF for larger time quantum
   ✅ c) Does not use a prior knowledge of burst times of processes.
   d) Ensure that the ready queue is always of the same size.

29. **Time required by a process for CPU execution is called**
   a) Arrival time
   b) Completion time
   ✅ c) Burst time
   d) None of the above

30. **Which of the following results in the least number of page faults**
   a) First In First Out Algorithm
   b) Last In First Out Algorithm
   ✅ c) Optimal Page Replacement Algorithm
   d) Least Recently Used (LRU) Page Replacement Algorithm

31. **The component of an Expert system is_________.**
   a) Knowledge Base
   b) Inference Engine
   c) User Interface
   ✅ d) All of the above

32. **Among the given options, which is not the required property of Knowledge representation?**
   a) Inferential Efficiency
   b) Inferential Adequacy
   ✅ c) Representational Verification
   d) Representational Adequacy

33. **A technique that was developed to determine whether a machine could or could not demonstrate the artificial intelligence known as the___**
   a) Boolean Algebra
   ✅ b) Turing Test
   c) Logarithm
   d) Algorithm

34. **Which of the following is the branch of Artificial Intelligence?**
   ✅ a) Machine Learning
   b) Cyber forensics
   c) Full-Stack Developer
   d) Network Design

35. **In the context of AI, what does NLP stand for?**
   a) Neural Language Processing
   ✅ b) Natural Language Processing
   c) Non-linear Processing
   d) None of the above

36. **Which one of the following is not a type of neural network?**
   a) Convolutional Neural Network (CNN)
   b) Recurrent Neural Network (RNN)
   c) Recursive Neural Network
   ✅ d) Batch Normalization Network

37. **Which of the following is not an evaluation metric for classification problems?**
   a) Accuracy
   b) Precision
   c) Recall
   ✅ d) Mean Squared Error

38. **Which activation function is commonly used in deep learning?**
   a) Sigmoid
   b) Tanh
   c) ReLU
   ✅ d) All of the above

39. **Which algorithm is used for classification and regression tasks?**
   a) K-means
   ✅ b) K-nearest neighbors (KNN)
   c) Apriori
   d) Quicksort

40. **Which of the following is a Python library used for data manipulation and analysis?**
   a) NumPy
   ✅ b) Pandas
   c) Matplotlib
   d) TensorFlow

41. **Which of the following is NOT a type of database model?**
   a) Relational
   b) Hierarchical
   c) Network
   ✅ d) Sequential

42. **What is the purpose of a primary key in a relational database table?**
   ✅ a) To uniquely identify each record
   b) To store large amounts of data
   c) To perform complex calculations
   d) To link multiple tables

43. **Which SQL command is used to retrieve data from a database table?**
   ✅ a) Select
   b) Update
   c) Insert
   d) Delete

44. **Which type of join combines rows from two or more tables based on a related column between them?**
   ✅ a) Inner join
   b) Outer join
   c) Cross join
   d) Self join

45. **What is the purpose of normalization in database design?**
   ✅ a) To reduce data redundancy
   b) To increase data security
   c) To improve query performance
   d) To encrypt data

46. **A Relation in which every non key attribute is fully functionally dependent on the primary key and which has no transitive dependencies is in**
   a) INF
   b) 2NF
   ✅ c) BCNF
   d) 3NF

47. **Specialization is __________ process.**
   ✅ a) Top-down
   b) Bottom up
   c) Both (a) and (b)
   d) None of these

48. **Identify the minimal key for relational scheme R (U, V, W, X, Y, Z) with functional dependencies F = {U → V, V → W, W → X, VX → Z}**
   a) UV
   b) UW
   c) UX
   ✅ d) UY

49. **In an E-R diagram an entity set is represent by a**
   ✅ a) Rectangle
   b) Ellipse
   c) Diamond box
   d) Circle

50. **Key to represent the relationship between tables is called**
   a) Primary key
   b) Secondary key
   ✅ c) Foreign key
   d) None of the above
`;

function parseString(rawStr, prefix) {
  const questions = [];
  let currentQ = null;
  
  for (const line of rawStr.split('\n')) {
     const trimmed = line.trim();
     if (!trimmed) continue;
     
     const qMatch = trimmed.match(/^(\d+)\.\s+(?:\*\*)?(.*?)(?:\*\*)?$/);
     if (qMatch) {
        if (currentQ) questions.push(currentQ);
        currentQ = { id: `${prefix}_${qMatch[1]}`, text: qMatch[2], options: [], answer: '' };
        continue;
     }
     
     const optMatch = trimmed.match(/^(✅\s*)?([a-d]\))\s+(.*)$/i);
     if (optMatch && currentQ) {
        const isCorrect = !!optMatch[1];
        const text = optMatch[3].trim();
        currentQ.options.push(text);
        if (isCorrect) {
           currentQ.answer = text;
        }
     } else if (currentQ) {
        currentQ.text += "\n" + trimmed.replace(/\*\*/g, '');
     }
  }
  if (currentQ) questions.push(currentQ);
  return questions;
}

const buildFile = (name, questions) => {
  let code = "import { Question } from './questions';\n\nexport const " + name + ": Question[] = [\n";
  for(let q of questions) {
     code += "  {\n";
     code += "    id: " + JSON.stringify(q.id) + ",\n";
     code += "    text: " + JSON.stringify(q.text) + ",\n";
     code += "    options: " + JSON.stringify(q.options) + ",\n";
     code += "    answer: " + JSON.stringify(q.answer) + ",\n";
     code += "  },\n";
  }
  code += "];";
  fs.writeFileSync(`src/data/${name}.ts`, code);
};

const may24 = parseString(rawMay2024, 'p3');
const dec24 = parseString(rawDec2024, 'p4');
const apr25 = parseString(rawApr2025, 'p5');
const dec25 = parseString(rawDec2025, 'p6');

buildFile('paper3', may24);
buildFile('paper4', dec24);
buildFile('paper5', apr25);
buildFile('paper6', dec25);

console.log("Done generating paper3, paper4, paper5, paper6");

