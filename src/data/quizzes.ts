import { Quiz } from "../types";

export const PRESET_QUIZZES: Quiz[] = [
  {
    id: "quantum_physics",
    title: "Quantum Physics Basics",
    category: "Science",
    description: "Delve into the mysterious world of subatomic particles, wave-particle duality, and the principles that govern the quantum realm.",
    durationMins: 10,
    xpValue: 150,
    icon: "science",
    rating: 4.7,
    color: "primary",
    questions: [
      {
        id: "qp1",
        question: "What is the fundamental packet of electromagnetic radiation called?",
        options: ["Proton", "Photon", "Electron", "Neutron"],
        correctAnswer: 1,
        explanation: "A photon is an elementary particle, the quantum of all forms of electromagnetic radiation including light.",
        points: 15
      },
      {
        id: "qp2",
        question: "Which principle states that it's impossible to simultaneously measure a particle's position and momentum with absolute precision?",
        options: [
          "Heisenberg Uncertainty Principle",
          "Pauli Exclusion Principle",
          "Schrödinger's Equation",
          "de Broglie Hypothesis"
        ],
        correctAnswer: 0,
        explanation: "Formulated by Werner Heisenberg, the uncertainty principle asserts a fundamental limit to the precision with which certain pairs of physical properties can be known.",
        points: 15
      },
      {
        id: "qp3",
        question: "Who proposed that all matter exhibits wave-like properties (wave-particle duality)?",
        options: ["Albert Einstein", "Max Planck", "Louis de Broglie", "Niels Bohr"],
        correctAnswer: 2,
        explanation: "Louis de Broglie proposed the hypothesis that any moving particle has an associated wave, a theory which earned him the Nobel Prize.",
        points: 15
      },
      {
        id: "qp4",
        question: "What state occurs when two particles remain connected, so that actions performed on one instantly affect the other, regardless of distance?",
        options: ["Quantum Tunneling", "Quantum Entanglement", "Spontaneous Emission", "Superconductivity"],
        correctAnswer: 1,
        explanation: "Quantum entanglement is a physical phenomenon that occurs when a pair or group of particles are generated, interact, or share spatial proximity in such a way that the quantum state of each particle of the pair or group cannot be described independently.",
        points: 15
      },
      {
        id: "qp5",
        question: "In Schrödinger's cat thought experiment, the cat is considered to be in what state before the box is opened?",
        options: ["Dead", "Alive", "Superposition (Both alive and dead)", "Decomposed"],
        correctAnswer: 2,
        explanation: "According to Copenhagen quantum mechanics, before observation, the system exists in a mathematical superposition of dead and alive states simultaneously.",
        points: 15
      },
      {
        id: "qp6",
        question: "What physical phenomenon allows particles to pass through potential energy barriers that would be impassable in classical mechanics?",
        options: ["Quantum Tunneling", "Diffraction", "Refraction", "Photoelectric Effect"],
        correctAnswer: 0,
        explanation: "Quantum tunneling is a quantum mechanical phenomenon where a wavefunction can propagate through a potential barrier.",
        points: 15
      },
      {
        id: "qp7",
        question: "Which quantum state has the lowest possible energy?",
        options: ["Excited State", "Ground State", "Zero State", "Absolute State"],
        correctAnswer: 1,
        explanation: "The ground state of a quantum-mechanical system is its lowest-energy state; the energy of the ground state is known as the zero-point energy of the system.",
        points: 15
      },
      {
        id: "qp8",
        question: "What is the unit of measure for quantum bits of information?",
        options: ["Qubit", "Byte", "Quark", "Phonon"],
        correctAnswer: 0,
        explanation: "In quantum computing, a qubit or quantum bit is the basic unit of quantum information—the quantum analogue of the classical binary bit.",
        points: 15
      },
      {
        id: "qp9",
        question: "Which physicist won the Nobel Prize in 1921 specifically for his explanation of the photoelectric effect?",
        options: ["Albert Einstein", "Werner Heisenberg", "Erwin Schrödinger", "Richard Feynman"],
        correctAnswer: 0,
        explanation: "Einstein was awarded the 1921 Nobel Prize in Physics 'for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect'.",
        points: 15
      },
      {
        id: "qp10",
        question: "What constant defines the scale of quantum physical quantities relating energy and frequency?",
        options: ["Boltzmann Constant", "Planck Constant", "Avogadro Constant", "Gravitational Constant"],
        correctAnswer: 1,
        explanation: "The Planck constant (h) is a physical constant that is the quantum of electromagnetic action, which relates the energy carried by a photon to its frequency.",
        points: 15
      }
    ]
  },
  {
    id: "european_capitals",
    title: "European Capitals",
    category: "Geography",
    description: "Test your geographic prowess. Journey across Europe and name the monumental capitals that define the continent's history and cultures.",
    durationMins: 15,
    xpValue: 200,
    icon: "public",
    rating: 4.6,
    color: "secondary",
    questions: [
      {
        id: "ec1",
        question: "What is the capital of Switzerland?",
        options: ["Zürich", "Geneva", "Bern", "Basel"],
        correctAnswer: 2,
        explanation: "Bern is the de facto capital of Switzerland, referred to as the 'federal city'.",
        points: 15
      },
      {
        id: "ec2",
        question: "Which European capital is split by the Danube river into two historical sectors?",
        options: ["Vienna", "Budapest", "Belgrade", "Prague"],
        correctAnswer: 1,
        explanation: "Budapest was formed in 1873 by the unification of Buda and Óbuda on the west bank of the Danube with Pest on the east bank.",
        points: 15
      },
      {
        id: "ec3",
        question: "Which city is the northernmost capital of a sovereign state in Europe (and the world)?",
        options: ["Reykjavík", "Oslo", "Helsinki", "Tallinn"],
        correctAnswer: 0,
        explanation: "Reykjavík, capital of Iceland, is the world's northernmost capital of a sovereign state, located at approximately 64°08' N.",
        points: 15
      },
      {
        id: "ec4",
        question: "Which historic capital contains an independent enclave city run by the Pope?",
        options: ["Madrid", "Lisbon", "Athens", "Rome"],
        correctAnswer: 3,
        explanation: "Rome encloses the Vatican City, an independent city-state enclave governed by the Holy See.",
        points: 15
      },
      {
        id: "ec5",
        question: "The Brandenburg Gate, a neo-classical monument and national symbol, is in which capital?",
        options: ["Vienna", "Berlin", "Brussels", "Amsterdam"],
        correctAnswer: 1,
        explanation: "The Brandenburg Gate is an 18th-century neoclassical triumphal monument in Berlin, built on the orders of Prussian king Frederick William II.",
        points: 15
      }
    ]
  },
  {
    id: "computing_history",
    title: "History of Computing",
    category: "Technology",
    description: "Explore the evolution of digital processing, from mechanical looms and early mainframes to standard modern personal computers and systems.",
    durationMins: 10,
    xpValue: 150,
    icon: "terminal",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkP0K8Yj4fDBDhzgkVxM22Df1NI-hxX-78_3hTW1vV4v3OosvVKET9VB4SzIoDPS6lMYA5pwUGWsoo7xeJZX3UTsalYWGgTV_9H-VVumX5DOf7JXqd93x3Z4fMnMLAE3NK9fnY_l9Nv0A61dtl-zUuG7y8g0zizQwZ9cFfv0mHqynAMVHqp87z8Ji-lGh12EKPAPibkq-uPGc5we0miFHnvsbfvv-7CtzA797KBYqSQZYzBJo-W0WC4_aznqYKKPt7bEWIncRAtxc",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "hc1",
        question: "Who is widely recognized as the world's first computer programmer, working on Babbage's Analytical Engine?",
        options: ["Grace Hopper", "Ada Lovelace", "Alan Turing", "Charles Babbage"],
        correctAnswer: 1,
        explanation: "Ada Lovelace wrote the world's first algorithm intended to be executed by a machine, Charles Babbage's mechanical general-purpose computer, the Analytical Engine.",
        points: 15
      },
      {
        id: "hc2",
        question: "Which vacuum-tube computer, completed in 1945, is considered the first electronic general-purpose digital computer?",
        options: ["ENIAC", "UNIVAC I", "Colossus", "Harvard Mark I"],
        correctAnswer: 0,
        explanation: "ENIAC (Electronic Numerical Integrator and Computer) was Turing-complete, digital, and capable of being reprogrammed to solve a large class of numerical problems.",
        points: 15
      },
      {
        id: "hc3",
        question: "What invention at Bell Labs in 1947 revolutionized computing by replacing unreliable, hot vacuum tubes?",
        options: ["The Integrated Circuit", "The Transistor", "The Microprocessor", "Magnetic Core Memory"],
        correctAnswer: 1,
        explanation: "The point-contact transistor, invented by John Bardeen, Walter Brattain, and William Shockley at Bell Labs, is the active key component in practically all modern electronics.",
        points: 15
      },
      {
        id: "hc4",
        question: "Which legendary computer scientist cracked the Enigma code at Bletchley Park and formalized the concept of algorithms with a theoretical 'machine'?",
        options: ["Claude Shannon", "Alan Turing", "Alonzo Church", "John von Neumann"],
        correctAnswer: 1,
        explanation: "Alan Turing's pioneering work in cracking codes and defining the 'Turing Machine' laid the mathematical foundations for modern computer science.",
        points: 15
      },
      {
        id: "hc5",
        question: "In what year was the World Wide Web project formally proposed by Sir Tim Berners-Lee at CERN?",
        options: ["1981", "1989", "1995", "2001"],
        correctAnswer: 1,
        explanation: "Sir Tim Berners-Lee wrote the proposal for a global hypertext system in March 1989, leading to the creation of the World Wide Web.",
        points: 15
      }
    ]
  },
  {
    id: "organic_chemistry",
    title: "Organic Chemistry I",
    category: "Science",
    description: "Learn about molecular structures, hybridization states of carbon, stereochemistry, and functional group reaction mechanisms.",
    durationMins: 15,
    xpValue: 200,
    icon: "biotech",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzy_T97Nn1suyq8PwjMnecK-4Q_Zw7Zod3vE50nu6AzcotnIK2c2euc9phLJmXcHiCn-H6SVK0f62E6x318R_pWIdpHrqz3bPonJZ1H3MU8Uevmli2vfhp-UelwLwNXBQQFHakr7prM179Y-8VJLIkUNdMc4ZluMEN0z7a5kjVCZlkPqCKDJfzdzeVT6OB1stFhY7wGGv6nEIJ-ZIY_u98pAvOsUJQ_8NGtZXpj_JtcPo2jMFy0IrC4DUHqz2c108xeabwZSASUxQ",
    rating: 4.5,
    color: "secondary",
    questions: [
      {
        id: "oc1",
        question: "Which element's unique capability to form diverse, stable covalent chains and rings forms the foundation of organic chemistry?",
        options: ["Silicon", "Carbon", "Nitrogen", "Oxygen"],
        correctAnswer: 1,
        explanation: "Carbon possesses a valence of 4 and can bond with other carbon atoms to form vast structures (catenation), giving rise to organic chemistry.",
        points: 15
      },
      {
        id: "oc2",
        question: "What is the hybridization state of the carbons involved in a constant triple bond (like in ethyne)?",
        options: ["sp", "sp2", "sp3", "dsp2"],
        correctAnswer: 0,
        explanation: "Carbons forming a triple bond have linear geometry and are sp-hybridized, leaving two unhybridized p-orbitals to form two pi-bonds.",
        points: 15
      },
      {
        id: "oc3",
        question: "What term describes molecules that have the same molecular formula and bonding connectivity but differ in 3D spatial arrangement?",
        options: ["Constitutional Isomers", "Stereoisomers", "Resonance Structures", "Allotropes"],
        correctAnswer: 1,
        explanation: "Stereoisomers share identical chemical bonding connectivity but feature distinct three-dimensional arrangements of atoms.",
        points: 15
      },
      {
        id: "oc4",
        question: "Which functional group is characterized by a carbon double-bonded to an oxygen and single-bonded to a hydroxyl group (-COOH)?",
        options: ["Aldehyde", "Ketone", "Carboxylic Acid", "Ester"],
        correctAnswer: 2,
        explanation: "Carboxylic acids feature a carboxyl group containing a carbonyl (C=O) attached to a hydroxyl group (-OH).",
        points: 15
      },
      {
        id: "oc5",
        question: "What aromatic compound is composed of a planar hexagonal ring of six carbon atoms with alternating double bonds?",
        options: ["Cyclohexane", "Benzene", "Toluene", "Naphthalene"],
        correctAnswer: 1,
        explanation: "Benzene (C6H6) is the quintessential aromatic hydrocarbon, exhibiting unique resonance stability.",
        points: 15
      }
    ]
  },
  {
    id: "classical_composers",
    title: "Classical Composers",
    category: "Arts",
    description: "Symphony, opera, and solo masterpieces. Check how well you identify the geniuses of the Baroque, Classical, and Romantic eras.",
    durationMins: 5,
    xpValue: 100,
    icon: "music_note",
    rating: 4.9,
    color: "tertiary",
    questions: [
      {
        id: "cc1",
        question: "Which German composer continued to create titanic symphonies, piano sonatas, and string quartets even after becoming completely deaf?",
        options: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Johannes Brahms"],
        correctAnswer: 2,
        explanation: "Beethoven lost his hearing progressively, yet composed some of his greatest masterworks, including the Ninth Symphony, while deaf.",
        points: 15
      },
      {
        id: "cc2",
        question: "Who was the legendary child prodigy from Salzburg who composed over 600 masterpieces including 'The Magic Flute' before dying at age 35?",
        options: ["Wolfgang Amadeus Mozart", "Franz Schubert", "Felix Mendelssohn", "Frédéric Chopin"],
        correctAnswer: 0,
        explanation: "Mozart was a musical genius who performed and composed from childhood, mastering every musical format of his era.",
        points: 15
      },
      {
        id: "cc3",
        question: "Which High Baroque master composed the Brandenburg Concertos, the Goldberg Variations, and the Well-Tempered Clavier?",
        options: ["Antonio Vivaldi", "George Frideric Handel", "Johann Sebastian Bach", "Claudio Monteverdi"],
        correctAnswer: 2,
        explanation: "J.S. Bach is regarded as one of the ultimate composers in history, bringing Baroque counterpoint to its peak.",
        points: 15
      },
      {
        id: "cc4",
        question: "Which Polish-born composer is immortalized almost entirely for his elegant, poetic, and intimate works for solo piano?",
        options: ["Franz Liszt", "Frédéric Chopin", "Sergei Rachmaninoff", "Robert Schumann"],
        correctAnswer: 1,
        explanation: "Chopin wrote exclusively for the piano, generating polonaises, nocturnes, ballades, and waltzes of unrivaled sensitivity.",
        points: 15
      },
      {
        id: "cc5",
        question: "The famous set of four violin concertos titled 'The Four Seasons' was composed by which Italian priest and composer?",
        options: ["Arcangelo Corelli", "Antonio Vivaldi", "Giuseppe Verdi", "Gioachino Rossini"],
        correctAnswer: 1,
        explanation: "Antonio Vivaldi, known as the 'Red Priest', composed 'The Four Seasons' in 1723 as revolutionary program music.",
        points: 15
      }
    ]
  },
  {
    id: "java_programming",
    title: "Java Core & JVM",
    category: "Technology",
    description: "Master core Java concepts: Object-Oriented paradigm, JVM architecture, Memory Management, multithreading, and compilation.",
    durationMins: 10,
    xpValue: 180,
    icon: "code",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "jv1",
        question: "What is the primary function of the class loader subsystem in the Java Virtual Machine (JVM)?",
        options: ["Translating bytecode into machine instructions", "Loading, linking, and initializing class files", "Managing memory and reclaiming garbage objects", "Providing security audits for running applications"],
        correctAnswer: 1,
        explanation: "The JVM ClassLoader subsystem handles dynamic class loading, resolving symbolic references, linking, and initializing the loaded classes at runtime.",
        points: 15
      },
      {
        id: "jv2",
        question: "Which memory area in the JVM is shared among all threads and holds all class-level data, static variables, and method code?",
        options: ["Heap Memory", "JVM Stack", "Method Area (Metaspace)", "Program Counter (PC) Register"],
        correctAnswer: 2,
        explanation: "The Method Area (or Metaspace since Java 8) is a shared memory region that stores class structures, method data, constructor code, static variables, and the runtime constant pool.",
        points: 15
      },
      {
        id: "jv3",
        question: "What is a fundamental difference between abstract classes and interfaces in Java 8 and beyond?",
        options: [
          "Interfaces can have state (instance fields), whereas abstract classes cannot",
          "Abstract classes support multiple inheritance, while interfaces do not",
          "Abstract classes can have constructors and instance fields, while interfaces can define static final variables and default/static methods",
          "Interfaces cannot have any method implementations"
        ],
        correctAnswer: 2,
        explanation: "Abstract classes can hold instance variables and have constructors. Interfaces cannot hold instance state (only constants: static final) but since Java 8 can define default and static method implementations.",
        points: 15
      },
      {
        id: "jv4",
        question: "Which garbage collection algorithm was introduced as the default collector in Java 9 to replace Parallel GC for massive heap sizes?",
        options: ["Serial Garbage Collector", "G1 (Garbage-First) Collector", "Z Garbage Collector (ZGC)", "Concurrent Mark Sweep (CMS)"],
        correctAnswer: 1,
        explanation: "The G1 (Garbage-First) collector became the default GC in Java 9, designed for multi-processor machines with large memory heaps.",
        points: 15
      },
      {
        id: "jv5",
        question: "What does the 'volatile' keyword guarantee when applied to a variable in Java multi-threading?",
        options: [
          "Thread-safety through mutual exclusion locking",
          "Atomic increment/decrement operations",
          "Write and read visibility directly from main memory, bypassing CPU caches",
          "Prevention of any null pointer exceptions on the variable"
        ],
        correctAnswer: 2,
        explanation: "The volatile keyword guarantees that modifications to a variable are immediately visible across threads by reading/writing directly to main memory instead of local CPU cache lines.",
        points: 15
      }
    ]
  },
  {
    id: "python_programming",
    title: "Advanced Python Concepts",
    category: "Technology",
    description: "Test your knowledge of Python's memory model, GIL, generator expressions, decorators, and advanced language paradigms.",
    durationMins: 10,
    xpValue: 180,
    icon: "terminal",
    rating: 4.9,
    color: "secondary",
    questions: [
      {
        id: "py1",
        question: "What is the role of the Global Interpreter Lock (GIL) in CPython?",
        options: [
          "It prevents Python script compilation from having syntax errors",
          "It protects CPython memory management by ensuring only one thread executes bytecode at a time",
          "It locks files to prevent concurrent access by different Python instances",
          "It dynamically compiles Python code to native machine assembly"
        ],
        correctAnswer: 1,
        explanation: "The GIL is a mutex in CPython that prevents multiple native threads from executing Python bytecodes at once, ensuring thread safety for internal processes.",
        points: 15
      },
      {
        id: "py2",
        question: "What is the primary difference between a list comprehension and a generator expression in Python?",
        options: [
          "A list comprehension is faster, whereas a generator expression is more accurate",
          "A list comprehension produces a fully populated list in memory, while a generator yields elements lazily on demand",
          "Generator expressions can only hold string variables",
          "List comprehensions use parentheses while generators use square brackets"
        ],
        correctAnswer: 1,
        explanation: "List comprehensions eagerly create and store the entire list, whereas generator expressions are evaluated lazily, yielding values one by one, which is highly memory-efficient.",
        points: 15
      },
      {
        id: "py3",
        question: "In Python's memory management, what mechanism is primarily used to reclaim objects that are no longer accessible?",
        options: [
          "Generational Garbage Collection with Mark-and-Sweep only",
          "Reference counting supplemented by a cyclic garbage collector",
          "Manual memory deallocation by the developer using 'del'",
          "Immediate Operating System virtual memory page eviction"
        ],
        correctAnswer: 1,
        explanation: "Python primarily uses reference counting for immediate reclamation, backed by a cyclic garbage collector to detect and break isolated self-referential cycles.",
        points: 15
      },
      {
        id: "py4",
        question: "Which of the following is the correct built-in method order resolved by Python's Method Resolution Order (MRO) algorithm?",
        options: [
          "Depth-First, then Breadth-First",
          "C3 Linearization (preserving local precedence and monotonicity)",
          "First-In, First-Out (FIFO) parent search",
          "Strictly alphabetical order of superclass names"
        ],
        correctAnswer: 1,
        explanation: "Python utilizes the C3 Linearization algorithm to determine the Method Resolution Order (MRO) for complex multiple inheritance hierarchies.",
        points: 15
      },
      {
        id: "py5",
        question: "What does the '@classmethod' decorator do in a Python class definition?",
        options: [
          "Transforms a method so it receives the class itself as the first argument rather than the instance",
          "Forces a method to operate as a completely private static function",
          "Initializes the static variables of a class upon module load",
          "Implicitly compiles the class into a C extension"
        ],
        correctAnswer: 0,
        explanation: "The @classmethod decorator binds the method to the class rather than the instance. It receives the class (cls) as its first parameter.",
        points: 15
      }
    ]
  },
  {
    id: "operating_systems",
    title: "Operating Systems Architecture",
    category: "Technology",
    description: "Examine memory virtualization, CPU scheduling, thread synchronization, file systems, and kernel-level deadlocks.",
    durationMins: 12,
    xpValue: 200,
    icon: "memory",
    rating: 4.7,
    color: "tertiary",
    questions: [
      {
        id: "os1",
        question: "What is the primary difference between a process and a thread?",
        options: [
          "Processes have their own virtual address space; threads share their parent process's memory space",
          "Threads can have multiple processes, while a process contains only one thread",
          "Processes are managed by application software; threads are strictly managed by hardware",
          "Processes communicate instantly via shared cache; threads require network protocols"
        ],
        correctAnswer: 0,
        explanation: "A process is an isolated executing program with its own memory space, files, and resources. A thread is an execution path within a process, sharing its memory and resources.",
        points: 15
      },
      {
        id: "os2",
        question: "Which condition is NOT one of the four necessary requirements for a system-level deadlock to occur (Coffman conditions)?",
        options: ["Mutual Exclusion", "Hold and Wait", "No Preemption", "Strict Thread Serialization"],
        correctAnswer: 3,
        explanation: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Strict Thread Serialization is not one of them.",
        points: 15
      },
      {
        id: "os3",
        question: "In modern Operating Systems, what constitutes a 'Page Fault'?",
        options: [
          "A sector failure within physical hard drive storage blocks",
          "An interrupt raised by hardware (MMU) when a program accesses a page not currently mapped in physical RAM",
          "A thread execution crash caused by a deep call-stack overflow",
          "An incorrect variable reference inside compiled executable code"
        ],
        correctAnswer: 1,
        explanation: "A page fault occurs when a program attempts to access memory on a virtual page that is not currently mapped in physical RAM, forcing the OS to load it from swapping space.",
        points: 15
      },
      {
        id: "os4",
        question: "Which CPU scheduling algorithm provides the theoretical minimum average waiting time for a set of stationary processes?",
        options: ["Round Robin (RR)", "First-Come, First-Served (FCFS)", "Shortest Job First (SJF)", "Priority Scheduling"],
        correctAnswer: 2,
        explanation: "Shortest Job First (SJF) is provably optimal, minimizing the average waiting time for any given set of stationary CPU bursts.",
        points: 15
      },
      {
        id: "os5",
        question: "What is the primary purpose of the Translation Lookaside Buffer (TLB) in CPU memory management?",
        options: [
          "Buffering high-bandwidth network socket communications",
          "Caching recent virtual-to-physical address translations to accelerate memory lookups",
          "Pre-fetching upcoming assembly instructions for pipelines",
          "Regulating the core voltage of active memory bus lines"
        ],
        correctAnswer: 1,
        explanation: "The TLB is a high-speed hardware cache located within the CPU's Memory Management Unit (MMU) that stores recent virtual-to-physical address translations to avoid slow double memory accesses.",
        points: 15
      }
    ]
  },
  {
    id: "indian_history",
    title: "Indian History & Heritage",
    category: "History",
    description: "Explore India's rich timeline: from the Indus Valley Civilization, golden empires, medieval milestones, to the road to Independence.",
    durationMins: 12,
    xpValue: 180,
    icon: "museum",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "ih1",
        question: "Which ancient urban settlement of the Indus Valley Civilization is famous for its elaborate 'Great Bath' and advanced underground drainage system?",
        options: ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"],
        correctAnswer: 1,
        explanation: "Mohenjo-daro features the 'Great Bath', a brilliant feat of public water engineering and waterproofing, alongside robust grid-style brick residences.",
        points: 15
      },
      {
        id: "ih2",
        question: "Who was the Maurya Emperor who converted to Buddhism and propagated peace, non-violence (Ahimsa), and tolerance after the brutal Kalinga War?",
        options: ["Chandragupta Maurya", "Samudragupta", "Emperor Ashoka", "Harshavardhana"],
        correctAnswer: 2,
        explanation: "Deeply remorseful after witnessing the massive casualties of the Kalinga War (c. 261 BCE), Emperor Ashoka embraced Buddhism and chronicled his edicts on pillars and rocks across the country.",
        points: 15
      },
      {
        id: "ih3",
        question: "The 'Golden Age' of Ancient India, known for grand progress in mathematics (calculating zero and pi), astronomy, literature, and art, occurred during which empire?",
        options: ["The Mughal Empire", "The Gupta Empire", "The Chola Dynasty", "The Maratha Empire"],
        correctAnswer: 1,
        explanation: "Under rulers like Chandragupta II, the Gupta Empire (4th to 6th century CE) fostered pioneers like Aryabhata and Kalidasa, marking the Golden Age of Indian science and culture.",
        points: 15
      },
      {
        id: "ih4",
        question: "Which battle in 1757 established the British East India Company's decisive political influence and eventual colonial rule over India?",
        options: ["The Battle of Plassey", "The First Battle of Panipat", "The Battle of Buxar", "The Battle of Haldighati"],
        correctAnswer: 0,
        explanation: "Led by Robert Clive, the Battle of Plassey in Bengal saw the East India Company defeat Nawab Siraj-ud-daulah, laying the groundwork for British dominion.",
        points: 15
      },
      {
        id: "ih5",
        question: "On the banks of which river did the Indian National Congress hoist the tricolor flag of India and declare 'Purna Swaraj' (Complete Independence) in December 1929?",
        options: ["Ganges River", "Ravi River", "Yamuna River", "Indus River"],
        correctAnswer: 1,
        explanation: "During the Lahore session presided by Jawaharlal Nehru in December 1929, the flag of Purna Swaraj was hoisted on the banks of the Ravi River, setting January 26, 1930 as Independence Day.",
        points: 15
      }
    ]
  },
  {
    id: "physical_geography",
    title: "World Geography & Wonders",
    category: "Geography",
    description: "Traverse the oceans, tectonic lines, grand mountain chains, climate zones, and iconic landmarks of our planetary home.",
    durationMins: 10,
    xpValue: 160,
    icon: "public",
    rating: 4.8,
    color: "secondary",
    questions: [
      {
        id: "wg1",
        question: "Which deep marine trench is known as the deepest point on Earth, reaching nearly 11,000 meters in the western Pacific Ocean?",
        options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench (Challenger Deep)", "Sunda Trench"],
        correctAnswer: 2,
        explanation: "Challenger Deep in the Mariana Trench is the deepest known point on Earth, descending to roughly 10,994 meters below sea level.",
        points: 15
      },
      {
        id: "wg2",
        question: "Which spectacular group of waterfalls, located on the border of Brazil and Argentina, forms the largest waterfall system in the world?",
        options: ["Niagara Falls", "Victoria Falls", "Iguazu Falls", "Angel Falls"],
        correctAnswer: 2,
        explanation: "Iguazu Falls is an incredible formation consisting of 275 individual drops cascading over a basalt cliff, shared between Argentina and Brazil.",
        points: 15
      },
      {
        id: "wg3",
        question: "What is the name of the active tectonic zone wrapping around the Pacific Ocean basin, responsible for over 75% of the world's active volcanoes and 90% of earthquakes?",
        options: ["The San Andreas Belt", "The Mid-Atlantic Ridge", "The Ring of Fire", "The Eurasian Fracture"],
        correctAnswer: 2,
        explanation: "The Ring of Fire is a major seismically active basin shaped by plate tectonics, resulting in hundreds of subduction zones, trenches, and volcanic arcs.",
        points: 15
      },
      {
        id: "wg4",
        question: "Which dry, high-altitude desert located in South America is widely considered the driest non-polar place on the planet?",
        options: ["Atacama Desert", "Sahara Desert", "Gobi Desert", "Kalahari Desert"],
        correctAnswer: 0,
        explanation: "The Atacama Desert in Chile is situated between the Andes and the Chilean Coast Range, creating a rain shadow that blocks almost all rain from reaching it.",
        points: 15
      },
      {
        id: "wg5",
        question: "Through which unique African country does the Equator and the Prime Meridian both cross or lie in extremely close alignment near its coast?",
        options: ["Kenya", "Ecuador", "Ghana", "Algeria"],
        correctAnswer: 2,
        explanation: "Ghana lies incredibly close to the intersection of the Equator and Prime Meridian. In fact, the Greenwich Meridian runs directly through the industrial city of Tema, right beside Accra.",
        points: 15
      }
    ]
  },
  {
    id: "blockchain_tech",
    title: "Blockchain & Web3",
    category: "Technology",
    description: "Test your knowledge of cryptographic hashing, consensus mechanisms (PoW, PoS), smart contracts, and decentralized ledgers.",
    durationMins: 10,
    xpValue: 180,
    icon: "link",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "bc1",
        question: "What makes a blockchain structurally immutable?",
        options: [
          "It is stored in highly isolated server containers",
          "Cryptographic hashing of blocks where each block references the previous block's hash",
          "A central government agency validates all transactions",
          "The compiled code runs only on physical hardware read-only memory"
        ],
        correctAnswer: 1,
        explanation: "Since each block contains the cryptographic hash of the previous block, any alteration to historic block data changes its hash and invalidates all subsequent blocks in the chain.",
        points: 15
      },
      {
        id: "bc2",
        question: "What is a double-spend attack in decentralized networks?",
        options: [
          "Spending twice the transaction fee to expedite processing speeds",
          "An exploit where the same digital token is spent in multiple transactions before the ledger is finalized",
          "Attacking a blockchain by running two nodes from the same IP address",
          "Buying the same cryptocurrency from two separate digital exchanges at once"
        ],
        correctAnswer: 1,
        explanation: "Double-spending is the risk that a given digital currency is spent multiple times concurrently before consensus is reached to confirm which transaction is valid.",
        points: 15
      },
      {
        id: "bc3",
        question: "How are block creators selected in Proof of Stake (PoS) consensus?",
        options: [
          "By whoever solves a computationally intensive cryptographic puzzle first",
          "Based on the amount of cryptocurrency staked as collateral, combined with randomized criteria",
          "By a round-robin voting system among all miners",
          "Based strictly on network connection uptime and bandwidth"
        ],
        correctAnswer: 1,
        explanation: "Proof of Stake selects validators to propose and attest new blocks proportional to the amount of tokens they stake as collateral, reducing the huge energy footprint of Proof of Work.",
        points: 15
      },
      {
        id: "bc4",
        question: "What is a '51% Attack' on a Proof of Work (PoW) blockchain?",
        options: [
          "An entity executing 51 distinct transaction requests concurrently",
          "When a miner gains control over more than 50% of the network's computing power, allowing transaction reversal and censorship",
          "An attack that reduces the value of a cryptocurrency by exactly 51%",
          "A DDOS attack launched against the 51 main nodes of a network"
        ],
        correctAnswer: 1,
        explanation: "If a single mining pool controls >50% of the network's total hash rate, they can monopolize block creation, prevent new transactions, double-spend, and reverse transactions during their control.",
        points: 15
      },
      {
        id: "bc5",
        question: "What is a smart contract, and where is it executed?",
        options: [
          "A legal contract signed digitally and stored in standard cloud file systems",
          "A self-executing contract written in code that runs deterministically on a decentralized virtual machine (e.g., EVM)",
          "An AI model that predicts stock market price fluctuations on servers",
          "A physical hardware chip installed inside cryptocurrency mining rigs"
        ],
        correctAnswer: 1,
        explanation: "Smart contracts are programs running on blockchains that execute automatically, immutably, and deterministically when state criteria are satisfied, running inside sandboxed virtual machines like the EVM.",
        points: 15
      }
    ]
  },
  {
    id: "devops_cicd",
    title: "DevOps & CI/CD Pipelines",
    category: "Technology",
    description: "Dive into deployment orchestration, Docker containers, Kubernetes, continuous integration, and infrastructure representation.",
    durationMins: 12,
    xpValue: 200,
    icon: "all_inclusive",
    rating: 4.9,
    color: "secondary",
    questions: [
      {
        id: "do1",
        question: "What is a key architectural difference between a Virtual Machine (VM) and a Docker Container?",
        options: [
          "Containers must run on bare metal, while VMs must run in cloud architectures",
          "VMs virtualize hardware and run complete guest operating systems; containers share the host operating system kernel",
          "VMs utilize only SSD storage, while containers utilize physical RAM pools exclusively",
          "There is no difference; they are alternative names for the same virtual tech"
        ],
        correctAnswer: 1,
        explanation: "VMs run a complete guest OS on virtualized hardware via a hypervisor, making them heavier. Containers share the host OS kernel and isolate process spaces, making them lightweight and fast to start.",
        points: 15
      },
      {
        id: "do2",
        question: "What is the primary role of the control plane (master node) in a Kubernetes cluster?",
        options: [
          "Compiling backend application bundle files into images",
          "Orchestrating container scheduling, monitoring cluster state, and handling clustering events",
          "Routing database query packets directly to physical hard drives",
          "Providing public-facing load balancing for client browsers"
        ],
        correctAnswer: 1,
        explanation: "The Kubernetes control plane coordinates the entire cluster. It manages object state, schedules pods to nodes, responds to cluster events, and exposes the Kubernetes API.",
        points: 15
      },
      {
        id: "do3",
        question: "What is the central value proposition of Infrastructure as Code (IaC)?",
        options: [
          "Encoding hardware processors using high-level scripting languages",
          "Defining, deploying, and managing infrastructure resources declaratively through configuration files rather than manual UI actions",
          "Translating web application user interfaces into physical server components",
          "Requiring all software engineers to double as system administrators"
        ],
        correctAnswer: 1,
        explanation: "IaC allows infrastructure configuration to be version-controlled, tested, audited, and deployed automatically, matching the speed and safety of modern software cycles.",
        points: 15
      },
      {
        id: "do4",
        question: "What is the primary objective of Continuous Integration (CI)?",
        options: [
          "Deploying applications to production servers every single day",
          "Automatically compiling, packaging, and validation-testing code changes as soon as developers commit changes",
          "Merging multiple company departments into one collaborative office space",
          "Encrypting all code repositories using quantum storage layers"
        ],
        correctAnswer: 1,
        explanation: "Continuous Integration focuses on merging isolated code commits into the shared trunk frequently, triggering automatic builds and test suites to detect integration bugs early.",
        points: 15
      },
      {
        id: "do5",
        question: "How does a Blue-Green Deployment strategy minimize deployment downtime?",
        options: [
          "By deploying during off-peak weekend hours strictly",
          "By maintaining two identical production environments (Blue active, Green idle) and swapping router traffic to Green once it is fully deployed and validated",
          "By compressing server CPU loads into alternating low-energy stages",
          "By allowing users to vote on which visual theme version they prefer"
        ],
        correctAnswer: 1,
        explanation: "Blue-Green deployment ensures zero downtime and instant rollbacks by reserving two identical environments. You deploy to the idle one (Green), run tests, and route traffic there via the load balancer.",
        points: 15
      }
    ]
  },
  {
    id: "big_data",
    title: "Big Data & Distributed Systems",
    category: "Technology",
    description: "Unlock the power of distributed computing, MapReduce, Apache Spark, HDFS, and streaming data processors.",
    durationMins: 12,
    xpValue: 190,
    icon: "database",
    rating: 4.7,
    color: "tertiary",
    questions: [
      {
        id: "bd1",
        question: "In Apache Spark, what is an RDD (Resilient Distributed Dataset)?",
        options: [
          "A relational database index tracking remote files",
          "A fault-tolerant collection of data elements partitioned across cluster nodes that can be operated on in parallel",
          "A high-speed solid-state memory hardware accessory for clusters",
          "A backup copy of static data saved regularly on the main server"
        ],
        correctAnswer: 1,
        explanation: "An RDD is Spark's core abstraction. It is a read-only, split-across-machines, fault-tolerant collection of elements that supports lazy evaluation and transformations.",
        points: 15
      },
      {
        id: "bd2",
        question: "What are the two core phases of a standard MapReduce job?",
        options: [
          "Compile and Execute phases",
          "A Map phase which processes/filters data into intermediate key-value pairs, and a Reduce phase that aggregates those outputs",
          "Upload and Download data phases",
          "A Query phase which selects columns, and a Join phase that links datasets"
        ],
        correctAnswer: 1,
        explanation: "The Map phase processes raw input records to generate key-value pairs. The framework then sorts and groups these by key, passing them to the Reduce function for aggregation.",
        points: 15
      },
      {
        id: "bd3",
        question: "In the Hadoop Distributed File System (HDFS), what is the primary role of the NameNode?",
        options: [
          "Storing actual raw content blocks of client files on its drives",
          "Managing the file system namespace, directory tree, and metadata mapping of block locations",
          "Providing client browsers with media streaming protocols",
          "Executing computational jobs and compiling code fragments"
        ],
        correctAnswer: 1,
        explanation: "The NameNode acts as master in HDFS, managing naming space, tracking which physical blocks belong to which files, and mapping those blocks to specific DataNodes.",
        points: 15
      },
      {
        id: "bd4",
        question: "How does Apache Kafka achieve high-throughput event streaming?",
        options: [
          "By storing message logs entirely inside high-voltage CPU caches",
          "By partitioning topics across a cluster and utilizing log-structured sequential append operations",
          "By sending JSON strings strictly through dedicated fiber-optic links",
          "By discarding historic message files immediately after they are sent"
        ],
        correctAnswer: 1,
        explanation: "Kafka writes and reads streaming events sequentially into a structured append-only disk log, which is divided into partitions across cluster nodes for high-concurrency reading.",
        points: 15
      },
      {
        id: "bd5",
        question: "What does the CAP Theorem state about distributed data systems?",
        options: [
          "A system can have Capacitance, Accumulation, and Portability simultaneously",
          "During a network partition, a distributed system must choose between guaranteeing Consistency OR Availability; it cannot provide both",
          "Distributed networks always require at least three redundant clusters to match normal offline speeds",
          "Database connection limits must grow exponentially proportional to raw processor counts"
        ],
        correctAnswer: 1,
        explanation: "The CAP Theorem proves that a distributed database can guarantee at most two of three attributes: Consistency, Availability, and Partition Tolerance. When partitions occur (P), one must trade C for A or vice versa.",
        points: 15
      }
    ]
  },
  {
    id: "backend_dev",
    title: "Backend Systems Architecture",
    category: "Technology",
    description: "Test your mastery of REST, GraphQL, caching layers, message brokers, rate limiting, and database optimization.",
    durationMins: 11,
    xpValue: 180,
    icon: "dns",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "be1",
        question: "What is a primary structural difference between REST and GraphQL APIs?",
        options: [
          "REST only works with SQL databases, while GraphQL works with NoSQL structures",
          "REST exposes multiple resource-specific endpoints, while GraphQL exposes a single flexible endpoint queryable by clients",
          "REST APIs can only transmit media, while GraphQL transmits JSON texts",
          "REST is designed for mobile screens, while GraphQL is designed for desktops"
        ],
        correctAnswer: 1,
        explanation: "REST exposes resources on distinct URLs (e.g. /users, /posts). GraphQL exposes a single endpoint and allows clients to request the exact fields and nested resources they need in one round-trip.",
        points: 15
      },
      {
        id: "be2",
        question: "In HTTP REST design, what does it mean for an API method to be 'idempotent'?",
        options: [
          "The endpoint responds instantly under 10 milliseconds",
          "Making multiple identical requests to the endpoint leaves the resource in the exact same state as the first request",
          "The method only accepts integer database attributes",
          "The method automatically encrypts all cookie assets"
        ],
        correctAnswer: 1,
        explanation: "Idempotency means that the side-effect on the server of making N > 1 identical requests is the same as making 1 request. GET, PUT, DELETE are designed to be idempotent; POST is not.",
        points: 15
      },
      {
        id: "be3",
        question: "How does a 'Write-Through' caching strategy operate?",
        options: [
          "It writes records only to the database, ignoring cache layers entirely",
          "It writes to the memory cache and the underlying database simultaneously, only confirming completion when both succeed",
          "It updates the cache periodically in background processes once a day",
          "It deletes cache tables immediately on any database write"
        ],
        correctAnswer: 1,
        explanation: "Write-Through caching keeps the cache and database fully synchronized for writes, reducing the risk of stale-data discrepancies at the cost of higher write latency.",
        points: 15
      },
      {
        id: "be4",
        question: "What is the primary function of a database Connection Pool in a web server?",
        options: [
          "Synchronizing database schemas across multiple geographic regions",
          "Maintaining a persistent set of ready database connections, avoiding the performance overhead of opening and closing sockets on every client request",
          "Bundling data tables together to run complicated JOIN operations",
          "Backing up database indexes to secure online cloud buckets"
        ],
        correctAnswer: 1,
        explanation: "Opening database connections involves expensive network handshakes. A connection pool avoids this by opening a pool of connections once, sharing them with active threads, and reclaiming them.",
        points: 15
      },
      {
        id: "be5",
        question: "What is the 'N+1 Query Problem' in Object-Relational Mappers (ORMs)?",
        options: [
          "Running queries that have more than 1 nested loop",
          "Using N separate SQL requests to fetch related child records after retrieving N parent records in a single query, leading to severe latency",
          "Creating N new database tables on every server startup cycle",
          "An index limit error in databases handling high record tables"
        ],
        correctAnswer: 1,
        explanation: "The N+1 problem occurs when an application retrieves parent records, then issues a separate SQL query for each child record associated with those parents (N queries), instead of executing a single SQL JOIN/preload query.",
        points: 15
      }
    ]
  },
  {
    id: "machine_learning",
    title: "Machine Learning Foundations",
    category: "Technology",
    description: "Step into supervised vs unsupervised learning, bias-variance trade-offs, regularization, and gradient descent.",
    durationMins: 10,
    xpValue: 180,
    icon: "online_prediction",
    rating: 4.7,
    color: "secondary",
    questions: [
      {
        id: "ml1",
        question: "What is the primary indicator of an overfitted Machine Learning model?",
        options: [
          "Low training error and high testing/validation error",
          "High training error and low verification accuracy",
          "Extremely high error rates on both training and test datasets",
          "Model predictions that run extremely fast in real time"
        ],
        correctAnswer: 0,
        explanation: "Overfitting occurs when a model learns the noise and details of the training set too well, leading to poor generalization on unseen validation or testing data.",
        points: 15
      },
      {
        id: "ml2",
        question: "How does L2 Regularization (Ridge Regression) prevent overfitting?",
        options: [
          "By discarding half of the feature columns altogether",
          "By adding a penalty proportional to the sum of squared weights, which shrinks weight coefficients towards zero but not exactly to zero",
          "By limiting the deep layers of a neural network to 2 layers",
          "By scaling input feature values between exactly -1 and 1"
        ],
        correctAnswer: 1,
        explanation: "L2 regularization adds a penalty of lambda times the sum of squared weights (L2 norm) to the loss function. This discourages large weights and smooths the learned function.",
        points: 15
      },
      {
        id: "ml3",
        question: "In binary classification, what does the 'Receiver Operating Characteristic' (ROC) curve plot?",
        options: [
          "Precision against Recall as the training dataset expands",
          "True Positive Rate (Sensitivity) against False Positive Rate (1 - Specificity) as the classification decision threshold varies",
          "Loss values against iteration epochs across model checkpoints",
          "Feature weights against gradient vectors"
        ],
        correctAnswer: 1,
        explanation: "The ROC curve plots True Positive Rate against False Positive Rate for all classification thresholds, allowing developers to analyze and select optimal trade-offs.",
        points: 15
      },
      {
        id: "ml4",
        question: "What defines Unsupervised Learning?",
        options: [
          "Training model algorithms without any human review or safety limits",
          "Training on a dataset of inputs that does not have predefined label annotations or targets",
          "Using simple mathematical regression equations on single files",
          "Utilizing deep feedforward neural architectures specifically"
        ],
        correctAnswer: 1,
        explanation: "Unsupervised learning involves discovering underlying structures, patterns, or clusters in unlabeled data pools (e.g., K-Means clustering, PCA) without explicit targets.",
        points: 15
      },
      {
        id: "ml5",
        question: "What is the purpose of a validation dataset split in supervised learning?",
        options: [
          "To serve as the final evaluation file for the ultimate model performance score",
          "To evaluate intermediate model performance and tune model hyperparameters, preventing test-set leakage",
          "To feed raw inputs during backpropagation to update layers directly",
          "To test database read/write bandwidth under high performance"
        ],
        correctAnswer: 1,
        explanation: "The validation split evaluates models during training. It helps tune hyperparameters (like learning rate or depth) without using the independent 'test' split, avoiding bias.",
        points: 15
      }
    ]
  },
  {
    id: "deep_learning",
    title: "Deep Learning & Neural Networks",
    category: "Technology",
    description: "Advance your knowledge of deep networks, backpropagation, activation layers, optimization, and spatial Convolution units.",
    durationMins: 12,
    xpValue: 200,
    icon: "hub",
    rating: 4.9,
    color: "tertiary",
    questions: [
      {
        id: "dl1",
        question: "What causes the vanishing gradient problem in deep feedforward neural networks?",
        options: [
          "Gradients shrinking exponentially as they propagate backward through layers during backpropagation, causing earlier layers to learn very slowly",
          "Learning rates that are chosen to be too large, causing predictions to diverge",
          "Using GPU computing nodes with insufficient floating point operations",
          "Deep activation weights reaching absolute zero value during forward passes"
        ],
        correctAnswer: 0,
        explanation: "In deep networks, backpropagating gradients are repeatedly multiplied by small decimals (e.g., derivative of sigmoid < 0.25), shrinking them exponentially near early layers.",
        points: 15
      },
      {
        id: "dl2",
        question: "Why is the Rectified Linear Unit (ReLU) widely preferred over the Sigmoid function in hidden layers of deep networks?",
        options: [
          "Sigmoid can only be computed on CPU hardware units",
          "ReLU has a derivative of 1 for any positive input, preventing saturation and reducing the vanishing gradient problem for faster convergence",
          "ReLU bounds all hidden layer activations between exactly 0 and 1",
          "Sigmoid requires complex multi-threading processes to calculate values"
        ],
        correctAnswer: 1,
        explanation: "Sigmoid values saturate at 0 and 1 with near-zero derivatives, causing gradients to vanish. ReLU (f(x) = max(0, x)) does not saturate for positive inputs, maintaining robust gradient signals.",
        points: 15
      },
      {
        id: "dl3",
        question: "What is the key advantage of Convolutional layers over Fully Connected layers in computer vision?",
        options: [
          "They can process textual logs and natural sound wave frequencies faster",
          "They utilize local spatial receptive fields, shared kernel weights, and translation invariance, heavily reducing parameter counts",
          "They eliminate the need for any backpropagation updates",
          "They compile visual pixels directly into database indices"
        ],
        correctAnswer: 1,
        explanation: "By sliding shared sensory filters (kernels) across images, CNNs capture geometric features (edges, textures) regardless of where they appear, saving immense weights compared to fully-connected layers.",
        points: 15
      },
      {
        id: "dl4",
        question: "How does Dropout regularize a deep neural network during training?",
        options: [
          "By discarding data rows with low correlation values randomly",
          "By randomly setting a fraction of layer activations to zero on each forward-backward pass, preventing excessive co-adaptation of neurons",
          "By lowering the hardware clocks of processing chips inside clusters",
          "By reducing floating-point model weight sizes from 32-bit to 8-bit"
        ],
        correctAnswer: 1,
        explanation: "Dropout stops neural nodes from relying too heavily on neighboring nodes to compute features, forcing each node to learn robust, independent representation units.",
        points: 15
      },
      {
        id: "dl5",
        question: "What is Backpropagation's core mathematical process?",
        options: [
          "Updating physical model weights randomly to see which values work best",
          "Using the mathematical chain rule of calculus to compute the partial derivatives of the loss function with respect to each weight in the network",
          "Multiplying linear tensors forward to build the activation states",
          "Translating Python model scripts into accelerated binary libraries"
        ],
        correctAnswer: 1,
        explanation: "Backpropagation traces the slope of model errors backward. It uses the chain rule to recursively solve derivatives layer-by-layer, finding exactly how to descend the loss landscape.",
        points: 15
      }
    ]
  },
  {
    id: "nlp_concepts",
    title: "Natural Language Processing",
    category: "Technology",
    description: "Discover the architecture of modern language models: RNNs, word vector embeddings, attention layers, and transformers.",
    durationMins: 10,
    xpValue: 180,
    icon: "translate",
    rating: 4.8,
    color: "primary",
    questions: [
      {
        id: "nt1",
        question: "What is the core breakthrough of the Self-Attention mechanism in Transformer architectures?",
        options: [
          "It forces the network to process word tokens sequentially one by one",
          "It allows every word token in a sequence to calculate relationships and contextual weight with all other tokens simultaneously",
          "It completely eliminates the need for activation functions in deep layers",
          "It compresses long text files into simple binary values"
        ],
        correctAnswer: 1,
        explanation: "Unlike sequential models (RNNs), self-attention connects any two words at any distance in a single step, enabling full contextual modeling and massive parallel training during updates.",
        points: 15
      },
      {
        id: "nt2",
        question: "Why do standard Recurrent Neural Networks (RNNs) struggle to model extremely long text spans?",
        options: [
          "They cannot read capital letter tokens correctly",
          "They suffer from vanishing or exploding gradients over long sequential steps, making them lose early context",
          "They require pre-trained database files to operate correctly",
          "They lack weights and can only process integer calculations"
        ],
        correctAnswer: 1,
        explanation: "RNNs process tokens step-by-step, carrying state forwards. This long sequential dependency chain leads to exploding/vanishing gradient problems when backpropagating through long sequences.",
        points: 15
      },
      {
        id: "nt3",
        question: "How do vector word embeddings (like Word2Vec) represent linguistic meaning?",
        options: [
          "By assigning a random unique code integer to each dictionary entry",
          "By mapping words into low-dimensional dense continuous spaces where vector proximity represents semantic and grammatical similarity",
          "By saving full search engine web documents directly in database columns",
          "By compiling text structures into high-voltage electrical frequencies"
        ],
        correctAnswer: 1,
        explanation: "Word embeddings represent words as high-dimensional floats, placing meaning on spatial distance (e.g. 'king' - 'man' + 'woman' approx equals 'queen' due to semantic mapping).",
        points: 15
      },
      {
        id: "nt4",
        question: "What are the two primary training objectives used during BERT's pre-training?",
        options: [
          "Gradient Clipping and Weight Regularization",
          "Masked Language Modeling (MLM) and Next Sentence Prediction (NSP)",
          "Supervised Classification and Generative Text Output",
          "Cosine Similarity Mapping and K-Means Clustering"
        ],
        correctAnswer: 1,
        explanation: "BERT is bi-directionally trained by: 1) hiding random tokens and predicting them (MLM), and 2) predicting whether sentence B logically follows sentence A (NSP) from text corpora.",
        points: 15
      },
      {
        id: "nt5",
        question: "In Generative Language models, what is the effect of raising the decoding 'Temperature' parameter?",
        options: [
          "It cools down server cooling hardware units for safety limits",
          "It increases the entropy or randomness of the predicted token probability distribution, resulting in more creative or unpredictable outputs",
          "It limits the generation strictly to the single highest-probability token",
          "It forces the model to ignore user prompt instructions completely"
        ],
        correctAnswer: 1,
        explanation: "Temperature scales the pre-softmax logits. Lower temp (near 0) produces deterministic, peak-probability text. Higher temp flattens distribution, amplifying variance and creative token selection.",
        points: 15
      }
    ]
  }
];

