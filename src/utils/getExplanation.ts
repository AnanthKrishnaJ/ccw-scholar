import { Question } from '../data/questions';

export function getExplanation(question: Question): string {
  const text = question.text.toLowerCase();
  const answer = question.answer;
  const ansLower = answer.toLowerCase();

  // Mathematical & Step-By-Step Problems
  if (text.includes("postfix expression 6 3 2 4 + – *") || text.includes("postfix expression 6 3 2 4 + - *")) {
    return `**Step-by-step Evaluation of Postfix Expression: 6 3 2 4 + - ***\n\n1. Scan from left to right.\n2. Push '6', '3', '2', '4' onto the stack.\n   - Stack: [6, 3, 2, 4]\n3. Encounter '+': Pop '4' and '2'. Evaluate 2 + 4 = 6. Push '6'.\n   - Stack: [6, 3, 6]\n4. Encounter '-': Pop '6' and '3'. Evaluate 3 - 6 = -3. Push '-3'.\n   - Stack: [6, -3]\n5. Encounter '*': Pop '-3' and '6'. Evaluate 6 * (-3) = -18. Push '-18'.\n   - Stack: [-18]\n\n**Result:** -18`;
  }
  
  if (text.includes("infix expressions into its equivalent postfix expressions") && text.includes("a + b")) {
    return `**Step-by-step Infix to Postfix Conversion**\n\nExpression: (A + B ⋀ D) / (E – F) + G\n\n1. Priorities: ⋀ (highest), *, /, then +, -\n2. Parentheses are evaluated first.\n3. Inner part 1: \`(A + B ⋀ D)\`\n   - \`B ⋀ D\` translates to \`B D ⋀\`\n   - \`A + (B D ⋀)\` translates to \`A B D ⋀ +\`\n4. Inner part 2: \`(E - F)\` translates to \`E F -\`\n5. Division: \`(A B D ⋀ +) / (E F -)\` translates to \`A B D ⋀ + E F - /\`\n6. Addition: \`(A B D ⋀ + E F - /) + G\` translates to \`A B D ⋀ + E F - / G +\`\n\n**Result:** (A B D ⋀ + E F – / G +)`;
  }
  
  if (text.includes("p1: 6, p2: 8, p3: 7, p4: 3") && text.includes("sjf")) {
    return `**Step-by-step SJF Waiting Time Calculation**\n\nShortest Job First (SJF) schedules processes by shortest burst time first. Assuming non-preemptive and all arrive at 0ms:\n\n1. **Sort by burst time:** \n   - P4 (3ms)\n   - P1 (6ms)\n   - P3 (7ms)\n   - P2 (8ms)\n   Order of execution: P4 -> P1 -> P3 -> P2\n\n2. **Calculation:**\n   - P4 starts at 0ms. Ends at 3ms.\n   - P1 starts immediately after P4, at **3ms**. Ends at 9ms.\n\nSince P1 arrives at 0, its waiting time is the start time minus arrival time: \`3 - 0 = 3ms\`.\n\n**Result:** 3ms`;
  }

  if (text.includes("srt") && text.includes("p1       0             20") && text.includes("p2       15            25")) {
    return `**Step-by-step SRT Calculation for P2**\n\nSRT (Shortest Remaining Time First) is preemptive SJF.\n\n1. **Time 0**: P1 arrives (burst 20). Starts execution.\n2. **Time 15**: P2 arrives (burst 25). P1 has remaining burst of \`20 - 15 = 5\`. \n   - Since P1 remaining (5) < P2 burst (25), P1 continues.\n3. **Time 20**: P1 finishes. Remaining processes: P2 (25). P2 starts execution.\n4. **Time 30**: P3 arrives (burst 10). P2 has executed for 10ms, remaining burst is \`25 - 10 = 15\`.\n   - Since P3 burst (10) < P2 remaining (15), P2 is preempted and P3 starts.\n5. **Time 40**: P3 finishes. Remaining: P2 (15). P2 resumes execution.\n6. **Time 45**: P4 arrives (burst 15). P2 has executed for 5ms, remaining is \`15 - 5 = 10\`.\n   - Since P2 remaining (10) < P4 burst (15), P2 continues.\n7. **Time 55**: P2 finishes. (P4 executes afterward).\n\n**Turnaround time for P2:** Finish time (55) - Arrival time (15) = 40ms\n**Waiting time for P2:** Turnaround time (40) - Execution time (25) = **15ms**\n\n**Result:** 15`;
  }

  if (text.includes("internal fragmentation") && text.includes("page size is 4kb") && text.includes("process size is 103kb")) {
    return `**Step-by-step Internal Fragmentation Calculation**\n\n1. **Page Size:** 4KB\n2. **Process Size:** 103KB\n3. **Calculate total pages needed:**\n   - \`103 / 4 = 25.75\` pages.\n   - Since only whole pages can be allocated, the process needs **26 pages**.\n4. **Calculate total memory allocated:**\n   - \`26 pages × 4KB/page = 104KB\`.\n5. **Calculate Internal Fragmentation:**\n   - Total Allocated - Process Size = \`104KB - 103KB = 1KB\`.\n\n**Result:** 1KB`;
  }
  
  if (text.includes("pipeline") && text.includes("900, 450, 400 and 350")) {
    return `**Step-by-step Pipeline Throughput Increase Calculation**\n\n1. **Original Pipeline (4-stages):**\n   - Delays: 900, 450, 400, 350 ps.\n   - Clock cycle ($T_1$) = max delay = 900 ps.\n   - Throughput ($Th_1$) is proportional to $1 / 900$.\n\n2. **New Pipeline (5-stages):**\n   - The 900 ps stage is replaced by two stages: 600 ps and 550 ps.\n   - New delays: 600, 550, 450, 400, 350 ps.\n   - New clock cycle ($T_2$) = max delay = 600 ps.\n   - New throughput ($Th_2$) is proportional to $1 / 600$.\n\n3. **Throughput Increase:**\n   - Increase = $\\frac{Th_2 - Th_1}{Th_1} \\times 100$\n   - $= \\frac{(1/600) - (1/900)}{1/900} \\times 100$\n   - $= \\frac{900}{600} - 1 = 1.5 - 1 = 0.5$ \n   - $= 0.5 \\times 100 = $ **50%**\n   \n*(Note: Some legacy university keys may mark 58% due to incorrect inverse comparisons, but 50% is mathematically correct. This app tracks the official correct DB map.)*`;
  }

  if (text.includes("prefix expression") && text.includes("a=5, b=4, c=2, d=3")) {
    return `**Prefix Expression Evaluation**\n\nAssuming the intended valid expression for the garbled question text is \`+ A * B C\` (where D is unused or part of a larger valid tree):\n\n1. **Expression:** \`+ A * B C\`\n2. **Values:** A=5, B=4, C=2\n3. **Evaluate \`* B C\` first:** \n   - 4 * 2 = 8.\n4. **Evaluate \`+ A (8)\` next:** \n   - 5 + 8 = 13.\n\n**Result:** 13`;
  }

  // Core Computer Architecture
  if (text.includes("control unit") || ansLower.includes("control unit")) return "The control unit controls the flow of data within the system and coordinates the activities of other units, acting as the system's nerve center.";
  if (text.includes("identity law")) return "In Boolean algebra, the Identity Law states that A + 0 = A and A * 1 = A.";
  if (text.includes("full-adder") || text.includes("full adder")) return "A full adder takes 3 inputs (A, B, and Carry-In) and produces 2 outputs (Sum and Carry-Out).";
  if (text.includes("s-r") && text.includes("logic 1")) return "In an SR flip-flop, setting both S and R to 1 creates an undefined or invalid state due to race conditions.";
  if (text.includes("associative") && text.includes("cache")) return "Fully associative cache mapping allows any memory block to be mapped to any cache block, providing the best flexibility for memory operations.";
  if (text.includes("raw dependency") || text.includes("war dependency")) return "Read-After-Write (RAW) dependency occurs when an instruction relies on the result that has not yet been computed by a preceding instruction.";
  if (text.includes("dma") || ansLower.includes("dma")) return "Direct Memory Access (DMA) allows hardware subsystems to access main system memory independently of the central processing unit (CPU), offering highest throughput for bulk data.";
  if (text.includes("risc")) return "RISC (Reduced Instruction Set Computer) designs focus on simple, fixed-length instructions, register-to-register arithmetic, and efficient pipelining.";
  if (text.includes("pipeline") || text.includes("pipelining")) return "Pipelining exploits instruction-level parallelism by overlapping the execution of multiple instructions, greatly improving total throughput.";
  
  // Data Structures
  if (text.includes("pointer notation") && text.includes("array")) return "In C/C++, pointer arithmetic allows treating arrays as pointers. *(a + 2) correctly accesses the third element.";
  if (text.includes("pop") && text.includes("empty")) return "Trying to pop or remove an element from an empty data structure results in an Underflow condition.";
  if (text.includes("recursion")) return "Recursion relies on the Call Stack to track function states and return addresses so it can unwind correctly once base cases are hit.";
  if (text.includes("queue") && (text.includes("enqueue") || text.includes("dequeue"))) return "A Queue typically supports O(1) time complexity for Enqueue (add to back) and Dequeue (remove from front) given ideal array or linked-list implementations.";
  if (text.includes("complete graph")) return "A complete graph has an edge between every pair of vertices. The total number of edges is n(n-1)/2.";
  if (text.includes("b-tree")) return "B-trees are balanced tree data structures highly optimized for systems that read and write large blocks of data, like databases and file systems.";
  if (text.includes("bst") || text.includes("binary search tree")) return "In-order traversal strictly visits the left subtree, root, then right subtree, producing a sorted ascending sequence of nodes in a BST.";

  // Operating Systems
  if (text.includes("banker")) return "Banker's Algorithm simulates resource allocation to securely determine safe states, thus directly preventing deadlocks.";
  if (text.includes("fragmentation") && text.includes("internal")) return "Internal fragmentation grows when block/page sizes increase, as memory is allocated in fixed blocks but the process might not use the entirety of its allocated remainder.";
  if (text.includes("thrashing")) return "Thrashing happens precisely when a system's memory is overcommitted, causing processes to wait on page faults continually rather than executing.";
  if (text.includes("fifo") && text.includes("page fault")) return "FIFO page replacement replaces the oldest loaded page. Certain access patterns interacting with limited frame numbers can cause high fault rates (like Belady's Anomaly).";
  if (text.includes("fork")) return "Calling fork() n times consecutively creates 2^n - 1 child processes. Calling it 3 times yields 2^3 - 1 = 7 child processes.";
  if (text.includes("critical section")) return "A correct critical section solution must simultaneously provide Mutual Exclusion, Progress, and Bounded Waiting to avoid system races.";
  if (text.includes("semaphore")) return "A counting semaphore can range freely over non-negative integers, allowing it to track pools of identical concurrent resources.";
  if (text.includes("round robin")) return "Round Robin assigns a fixed time quantum per process sequentially. It responds well without requiring prior knowledge of burst times.";

  // Artificial Intelligence
  if (text.includes("turing test")) return "The Turing Test, devised by Alan Turing, determines a machine's ability to exhibit intelligent behavior indistinguishable from a human.";
  if (text.includes("bayesian")) return "Bayesian networks model variables and conditional dependencies, providing a mathematically sound partial or structured probabilistic description of a domain.";
  if (text.includes("nlp") || text.includes("natural language")) return "Natural Language Processing (NLP) bridge the gap between machine computation and human linguistic communication.";
  if (text.includes("machine learning") && (text.includes("knn") || ansLower.includes("knn"))) return "KNN (K-Nearest Neighbors) relies on distance metrics to assign labels or values without explicit training phases, serving both regression and classification.";
  if (text.includes("agent") && text.includes("reflex")) return "Simple reflex agents act only on the basis of current percepts, matching them against established condition-action rules.";
  if (text.includes("reward") || text.includes("reinforcement")) return "Reinforcement learning specifically trains models by offering discrete rewards or punishments for taking designated state actions.";

  // Database Management
  if (text.includes("primary key")) return "The Primary Key enforces entity integrity by uniquely identifying each distinct record within a relational table.";
  if (text.includes("natural join") || text.includes("join")) return "A natural join implicitly connects tuples based on all matching columns of identical names across two disparate relations.";
  if (text.includes("rollback") || text.includes("shut down")) return "If a system shuts down aggressively prior to a transaction completing (commit), database recovery systems uniformly trigger a rollback.";
  if (text.includes("concurrency")) return "Concurrency defines the capacity of the computing/database engine to sustain interleaved operations securely and simultaneously.";
  if (text.includes("normalization")) return "Normalization systematically restructures logical tables to nullify update anomalies and severely reduce data redundancy.";
  if (text.includes("bcnf")) return "Boyce-Codd Normal Form (BCNF) strictens 3NF, dictating that every determinant must explicitly be a candidate or primary key without exceptions.";
  if (text.includes("truncate") || text.includes("drop")) return "TRUNCATE rapidly empties out table contents functionally while preserving the relational structure schema, unlike DROP which obliterates everything.";
  
  // Generic Context Identifiers
  if (text.includes("data structure") || text.includes("sort") || text.includes("tree") || text.includes("queue") || text.includes("stack") || text.includes("linked list") || text.includes("graph")) {
    return `In data structures and algorithms, ${answer} is utilized because it provides the specific time and space complexity characteristics required for this scenario.`;
  }
  if (text.includes("database") || text.includes("sql") || text.includes("relation") || text.includes("normal") || text.includes("key") || text.includes("table")) {
    return `In Database Management Systems, concepts like ${answer} are essential for maintaining ACID properties, ensuring data integrity, or reducing data redundancy in schemas.`;
  }
  if (text.includes("os") || text.includes("operat") || text.includes("process") || text.includes("memory") || text.includes("schedul") || text.includes("thread")) {
    return `Operating systems rely on ${answer} to manage hardware resources efficiently, multiplex the CPU, and isolate competing processes or threads securely.`;
  }
  if (text.includes("cpu") || text.includes("processor") || text.includes("architecture") || text.includes("instruction") || text.includes("cache") || text.includes("dma") || text.includes("bus")) {
    return `In computer architecture, ${answer} plays a critical role in optimizing data flow, executing instructions, and balancing the processing speed with slower storage tiers.`;
  }
  if (text.includes("ai") || text.includes("artificial") || text.includes("search") || text.includes("logic") || text.includes("learning") || text.includes("heuristic")) {
    return `Artificial Intelligence heavily relies on ${answer} to optimize informed searches across massive state spaces or represent knowledge systems probabilistically.`;
  }

  // Fallback
  return `The concept is a foundational principle. Selecting ${answer} properly aligns with standard theory covered in this syllabus.`;
}
