// Curated Interview Question Bank & Offline Expander for PrepMate
// Each item supports both Study Mode (Q&A) and Mock Interview Test Mode (4-option MCQ).

const CURATED_QUESTION_BANK = {
    "Java": [
        {
            q: "What is the difference between JDK, JRE, and JVM?",
            a: "JVM (Java Virtual Machine) executes bytecode. JRE (Java Runtime Environment) includes JVM plus core libraries to run Java apps. JDK (Java Development Kit) includes JRE plus development tools like javac and debugger.",
            options: [
                "JDK runs bytecode, JVM compiles code, JRE is only an IDE",
                "JVM executes bytecode, JRE = JVM + runtime libraries, JDK = JRE + compiler/dev tools",
                "JRE includes javac compiler while JDK only runs programs",
                "JVM and JDK are identical in modern Java"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core Java"
        },
        {
            q: "Why is String immutable in Java?",
            a: "Immutability enables String Pool caching (memory efficiency), thread safety without synchronization, security for class loaders/URLs/credentials, and safe hashCode caching for HashMap keys.",
            options: [
                "Because String extends Integer",
                "For String Pool caching, thread safety, security, and hashCode caching",
                "Because Java does not support mutable character sequences",
                "To prevent garbage collection of Strings"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Strings"
        },
        {
            q: "What is the difference between == and .equals() in Java?",
            a: "== compares primitive values or object memory references, whereas .equals() compares logical/content equality when overridden (like in String, Integer).",
            options: [
                "== compares object content while .equals() compares memory address",
                "== compares references/primitives while .equals() checks logical equality",
                "They behave identically for all objects",
                ".equals() only works on primitives"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core Java"
        },
        {
            q: "Explain the four pillars of OOP in Java.",
            a: "Encapsulation (bundling data & methods with access modifiers), Inheritance (reusing/extending parent behavior), Polymorphism (overloading & overriding), and Abstraction (hiding implementation via abstract classes/interfaces).",
            options: [
                "Compilation, Execution, Linking, Loading",
                "Encapsulation, Inheritance, Polymorphism, Abstraction",
                "Threads, Streams, Collections, Exceptions",
                "Classes, Packages, Modules, Annotations"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "What is the difference between an Abstract Class and an Interface in Java?",
            a: "An abstract class can have constructors, instance state, and any access modifiers, and a class can extend only one. An interface supports multiple inheritance, has public static final constants, and default/static/private methods (Java 8+).",
            options: [
                "Interfaces can have instance fields and constructors while abstract classes cannot",
                "A class can implement multiple interfaces but extend only one abstract class",
                "Abstract classes cannot have concrete methods",
                "Interfaces cannot have any method bodies in Java 8+"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "How does HashMap work internally in Java 8+?",
            a: "HashMap computes key.hashCode(), applies a spread function, and maps to a bucket array index. Collisions form a linked list, which converts to a balanced Red-Black Tree when a bucket exceeds TREEIFY_THRESHOLD (8) and capacity >= 64.",
            options: [
                "It stores all entries in a single sorted ArrayList",
                "It uses hashing into buckets with linked lists that treeify into Red-Black trees above threshold 8",
                "It sorts keys alphabetically on every insert",
                "It rejects duplicate hash codes by throwing an exception"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Collections"
        },
        {
            q: "What is the contract between hashCode() and equals()?",
            a: "If a.equals(b) is true, a.hashCode() must equal b.hashCode(). Equal hash codes do not require equals() to be true (collisions are allowed). Overriding one without the other breaks HashMap/HashSet.",
            options: [
                "If hashCodes are equal, equals() must return true",
                "If two objects are equal via equals(), they must return the same hashCode()",
                "hashCode() must always return unique numbers for every object",
                "equals() and hashCode() are unrelated"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Collections"
        },
        {
            q: "Difference between ArrayList and LinkedList in Java?",
            a: "ArrayList uses a dynamic array offering O(1) random access and better cache locality, but O(n) middle insertions. LinkedList uses a doubly-linked list with O(1) ends insertion/removal given a node, but O(n) index lookup and higher memory overhead.",
            options: [
                "LinkedList gives O(1) random access by index",
                "ArrayList gives O(1) random index access; LinkedList has O(n) index access and higher memory overhead",
                "ArrayList is synchronized while LinkedList is not",
                "LinkedList cannot store null values"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Collections"
        },
        {
            q: "What is the difference between Checked and Unchecked Exceptions?",
            a: "Checked exceptions (e.g., IOException, SQLException) are checked at compile time and must be caught or declared with throws. Unchecked exceptions extend RuntimeException (e.g., NullPointerException) and occur at runtime.",
            options: [
                "Checked exceptions extend RuntimeException; unchecked extend Error",
                "Checked exceptions must be handled/declared at compile time; unchecked extend RuntimeException",
                "Unchecked exceptions cannot be caught with try-catch",
                "Checked exceptions only happen in multithreading"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Exceptions"
        },
        {
            q: "What is the difference between final, finally, and finalize()?",
            a: "final restricts modification (variable, method, class). finally is a try-catch block guaranteed to run for cleanup. finalize() was a deprecated Object method called before GC (removed/deprecated in modern Java in favor of try-with-resources/Cleaner).",
            options: [
                "All three are exception-handling blocks",
                "final is a modifier, finally is a guaranteed cleanup block, finalize() is a deprecated GC hook",
                "finally prevents inheritance of a class",
                "final only applies to variables"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core Java"
        },
        {
            q: "What does the volatile keyword do in Java?",
            a: "volatile guarantees visibility of variable updates across threads by reading/writing directly to main memory and preventing instruction reordering, though it does not make compound operations (like count++) atomic.",
            options: [
                "It locks the entire class for all threads",
                "It ensures cross-thread visibility and prevents reordering, but not atomicity for compound ops",
                "It makes count++ thread-safe automatically",
                "It stores variables on the stack only"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "Explain the difference between HashMap and ConcurrentHashMap.",
            a: "HashMap is not thread-safe and can corrupt or loop under concurrent writes. ConcurrentHashMap is thread-safe using CAS and fine-grained bucket-level locking (synchronized on bin head in Java 8+) and disallows null keys/values.",
            options: [
                "ConcurrentHashMap locks the entire map on every read",
                "ConcurrentHashMap uses fine-grained CAS/bin locking for thread safety and forbids null keys/values",
                "HashMap is faster because it uses synchronized methods",
                "ConcurrentHashMap allows null keys and null values"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "What are Java 8 Streams and how do intermediate vs terminal operations differ?",
            a: "Streams process collections declaratively. Intermediate operations (filter, map, sorted) are lazy and return a Stream. Terminal operations (collect, forEach, reduce) trigger execution and produce a result or side effect.",
            options: [
                "Intermediate operations execute immediately without a terminal operation",
                "Intermediate ops are lazy and return a Stream; terminal ops trigger pipeline execution",
                "Streams mutate the underlying collection in place",
                "Streams can be reused multiple times after a terminal operation"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Java 8+"
        },
        {
            q: "What is a Functional Interface in Java?",
            a: "An interface with exactly one abstract method (SAM), optionally annotated with @FunctionalInterface. It can have multiple default or static methods and is the target type for lambda expressions and method references.",
            options: [
                "An interface with no methods at all",
                "An interface with exactly one abstract method, usable with lambdas",
                "An interface that cannot contain default methods",
                "Any class with static methods"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Java 8+"
        },
        {
            q: "Difference between Comparable and Comparator?",
            a: "Comparable (java.lang) defines natural ordering inside the class via compareTo(T o). Comparator (java.util) defines external/custom sorting logic via compare(T o1, T o2), allowing multiple sort strategies.",
            options: [
                "Comparable defines external custom ordering; Comparator is implemented inside the entity",
                "Comparable defines natural ordering via compareTo(); Comparator defines external/multiple orderings via compare()",
                "Comparator only works on primitive ints",
                "Comparable cannot be used with Collections.sort()"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Collections"
        },
        {
            q: "How does Java Garbage Collection work and what are Heap generations?",
            a: "GC automatically reclaims unreachable objects from the Heap. Generational GCs divide Heap into Young Generation (Eden + Survivor S0/S1) for short-lived objects and Old/Tenured Generation for long-lived objects, using collectors like G1GC or ZGC.",
            options: [
                "GC manually requires free() calls in Java",
                "GC reclaims unreachable Heap objects using Young (Eden/Survivor) and Old generations",
                "GC only cleans primitive local variables on the stack",
                "Metaspace stores all object instances"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "JVM & Memory"
        },
        {
            q: "What is the difference between String, StringBuilder, and StringBuffer?",
            a: "String is immutable. StringBuilder is mutable and fast (not thread-safe, preferred for single-threaded loops). StringBuffer is mutable and synchronized (thread-safe, slightly slower).",
            options: [
                "StringBuilder is immutable and synchronized",
                "String is immutable; StringBuilder is mutable & non-synchronized; StringBuffer is mutable & synchronized",
                "StringBuffer is faster than StringBuilder in single threads",
                "StringBuilder cannot concatenate strings"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Strings"
        },
        {
            q: "What is method overloading vs method overriding?",
            a: "Overloading (compile-time polymorphism) uses the same method name with different parameter lists in the same class. Overriding (runtime polymorphism) redefines a parent method with the same signature in a subclass.",
            options: [
                "Overloading happens at runtime across subclasses",
                "Overloading is compile-time with different parameters; overriding is runtime in a subclass with same signature",
                "Static methods can be overridden dynamically",
                "Overriding requires changing the parameter types"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "What is try-with-resources in Java?",
            a: "Introduced in Java 7, try-with-resources automatically closes resources implementing AutoCloseable (like streams, connections) at the end of the try block, preventing resource leaks and handling suppressed exceptions cleanly.",
            options: [
                "A loop construct for retrying failed network calls",
                "A try block that automatically closes AutoCloseable resources",
                "A syntax for allocating extra heap memory",
                "A replacement for the catch keyword"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Exceptions"
        },
        {
            q: "What is the difference between throw and throws in Java?",
            a: "throw is used inside a method to explicitly throw a single exception instance, whereas throws is used in a method signature to declare checked exceptions that the caller must handle or propagate.",
            options: [
                "throws creates an exception object while throw declares it",
                "throw explicitly raises an exception instance; throws declares exceptions in a method signature",
                "Both keywords are completely interchangeable",
                "throw only works for unchecked exceptions"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Exceptions"
        },
        {
            q: "What is the difference between String, StringBuilder, and StringBuffer?",
            a: "String is immutable. StringBuilder is mutable and fast for single-threaded string building. StringBuffer is mutable and thread-safe because its methods are synchronized.",
            options: [
                "String is mutable; StringBuilder is immutable",
                "String is immutable, StringBuilder is mutable and non-synchronized, StringBuffer is mutable and synchronized",
                "StringBuilder is slower than String concatenation in loops",
                "StringBuffer cannot append numbers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Strings"
        },
        {
            q: "What is Method Overloading vs Method Overriding in Java?",
            a: "Overloading occurs within the same class (or subclass) with the same method name but different parameter lists (compile-time polymorphism). Overriding redefines a superclass method in a subclass with the same signature (runtime polymorphism).",
            options: [
                "Overloading requires inheritance; overriding happens only in one class",
                "Overloading changes parameter lists at compile time; overriding redefines a parent method at runtime",
                "Overriding allows changing only the return type to an unrelated type",
                "Static methods can be overridden at runtime"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "How does Garbage Collection work in Java?",
            a: "The JVM automatically reclaims memory of unreachable objects on the heap using generational collectors (Young Gen Eden/Survivor + Old Gen) such as G1GC or ZGC, eliminating manual free() calls.",
            options: [
                "Developers must manually call delete on every object",
                "JVM tracks object reachability from GC roots and reclaims unreachable heap objects automatically",
                "Garbage Collection cleans local primitive variables on the stack",
                "System.gc() guarantees immediate memory freeing"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "JVM & Memory"
        },
        {
            q: "What is the difference between wait() and sleep() in Java?",
            a: "sleep(ms) is a static Thread method that pauses the thread without releasing any held monitor lock. wait() is an Object method called inside a synchronized block that releases the monitor lock until notify()/notifyAll() is called.",
            options: [
                "sleep() releases all object locks while wait() keeps them",
                "sleep() keeps locks and belongs to Thread; wait() releases the monitor lock and belongs to Object",
                "wait() can be called outside synchronized blocks safely",
                "Both behave identically for thread locks"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "What is Optional in Java 8 and how should it be used?",
            a: "Optional<T> is a container object representing a value that may or may not be present, encouraging explicit null handling via map, flatMap, orElse, and orElseThrow on method return types.",
            options: [
                "A replacement for all local variables and method parameters",
                "A return-type wrapper that makes absence explicit and avoids NullPointerException",
                "A collection that stores multiple null keys",
                "A keyword for optional class fields"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Java 8+"
        },
        {
            q: "What is the difference between ExecutorService and creating raw Threads?",
            a: "Creating raw Threads per task wastes memory and OS thread overhead. ExecutorService manages reusable thread pools, task queues, lifecycle shutdown, and Callable/Future results cleanly.",
            options: [
                "ExecutorService creates an infinite number of OS threads on every call",
                "ExecutorService pools and reuses worker threads with queuing and Future support",
                "Raw Threads automatically return Futures",
                "ExecutorService runs everything sequentially on the main thread"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "What are Java Records (Java 14+/16+)?",
            a: "Records are concise immutable data carrier classes (`record User(String name, int age) {}`) that automatically generate final fields, canonical constructor, accessors, equals(), hashCode(), and toString().",
            options: [
                "Mutable database drivers built into java.sql",
                "Concise immutable data classes with auto-generated constructor, accessors, equals, hashCode, and toString",
                "Annotations used only for Spring Boot controllers",
                "Deprecated alternatives to Enum"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Modern Java"
        },
        {
            q: "What is the difference between Fail-Fast and Fail-Safe iterators in Java?",
            a: "Fail-fast iterators (e.g., ArrayList, HashMap) immediately throw ConcurrentModificationException if structurally modified during iteration. Fail-safe/weakly consistent iterators (e.g., ConcurrentHashMap, CopyOnWriteArrayList) work on a snapshot or handle concurrent edits safely.",
            options: [
                "Fail-fast iterators silently ignore concurrent modification",
                "Fail-fast throws ConcurrentModificationException; fail-safe iterates safely over concurrent collections",
                "Fail-safe iterators always lock the entire JVM",
                "HashMap provides a fail-safe iterator"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Collections"
        },
        {
            q: "What is CompletableFuture and why is it better than Future?",
            a: "Future.get() blocks until completion and cannot chain callbacks. CompletableFuture supports non-blocking composition (thenApply, thenCompose, allOf, exceptionally) for asynchronous pipelines.",
            options: [
                "CompletableFuture only works synchronously",
                "CompletableFuture supports non-blocking async callbacks, chaining, combining, and error recovery",
                "Future supports thenApply() out of the box",
                "CompletableFuture cannot run in a custom Executor"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Concurrency"
        },
        {
            q: "What is Dependency Injection in Spring / Java?",
            a: "Dependency Injection (DI) decouples object creation from business logic by having an IoC container provide required dependencies (preferring constructor injection for immutability and testability).",
            options: [
                "Hardcoding `new ServiceImpl()` inside every controller",
                "Inverting control so an external container supplies dependencies (ideally via constructors)",
                "Connecting directly to SQL without drivers",
                "Removing all interfaces from a project"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Architecture"
        }
    ],

    "Python": [
        {
            q: "What is the difference between a List and a Tuple in Python?",
            a: "Lists are mutable (can add, remove, modify elements) using `[]`, slightly more memory. Tuples are immutable using `()`, faster, memory-efficient, and can be used as dictionary keys if they contain hashable items.",
            options: [
                "Tuples are mutable and Lists are immutable",
                "Lists are mutable; Tuples are immutable, faster, and hashable when elements are hashable",
                "Lists cannot store mixed data types",
                "Tuples cannot be indexed"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Data Types"
        },
        {
            q: "What is the GIL (Global Interpreter Lock) in CPython?",
            a: "The GIL is a mutex in CPython allowing only one thread to execute Python bytecode at a time. It simplifies memory management/reference counting, meaning CPU-bound tasks should use multiprocessing while I/O-bound tasks benefit from threading/asyncio.",
            options: [
                "A security firewall for pip packages",
                "A mutex ensuring one thread runs Python bytecode at a time; use multiprocessing for CPU-bound parallelism",
                "A compiler that converts Python to machine code",
                "A tool for garbage collecting circular imports"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Internals"
        },
        {
            q: "Explain *args and **kwargs in Python.",
            a: "`*args` collects extra positional arguments into a tuple, while `**kwargs` collects extra keyword arguments into a dictionary, enabling flexible function signatures and wrapper decorators.",
            options: [
                "*args collects keyword arguments as a dict; **kwargs collects positional args",
                "*args collects positional arguments into a tuple; **kwargs collects keyword arguments into a dict",
                "Both are pointers like in C",
                "They are only valid inside class constructors"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Functions"
        },
        {
            q: "What are Python Decorators and how do they work?",
            a: "A decorator is a higher-order function that wraps another function/class to extend behavior (logging, auth, caching) without modifying its source code. `@functools.wraps` preserves the original function's metadata.",
            options: [
                "Comments used by documentation generators",
                "Higher-order functions wrapping another function to add behavior cleanly",
                "Special syntax for declaring private variables",
                "Built-in database migrations"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Functions"
        },
        {
            q: "What is the difference between `is` and `==` in Python?",
            a: "`==` checks value equality (`__eq__`), whereas `is` checks object identity (`id(a) == id(b)`, i.e., whether two variables point to the exact same object in memory).",
            options: [
                "is checks value equality; == checks memory address",
                "== checks value equality; is checks object identity in memory",
                "They are completely interchangeable",
                "is only works for strings"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core Python"
        },
        {
            q: "What are Generators and the `yield` keyword?",
            a: "Generators are functions using `yield` that lazily produce values one at a time, suspending and resuming execution state. They consume O(1) memory compared to building full lists in memory.",
            options: [
                "Functions that compute all items upfront and store them in a list",
                "Lazy iterators using yield that pause/resume state and save memory",
                "A syntax for multithreading",
                "Classes that auto-generate HTML"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Iterators"
        },
        {
            q: "Explain shallow copy vs deep copy in Python.",
            a: "`copy.copy()` creates a new outer container but references the same nested mutable objects. `copy.deepcopy()` recursively duplicates all nested objects so changes to nested items do not affect the original.",
            options: [
                "Shallow copy copies nested objects recursively; deep copy only copies references",
                "Shallow copy duplicates only top-level container; deepcopy recursively clones nested objects",
                "Assigning b = a creates a deep copy",
                "deepcopy only works on integers"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Memory"
        },
        {
            q: "Why is using a mutable default argument (`def f(x=[]):`) a classic Python bug?",
            a: "Default argument values are evaluated once at function definition time, not on each call. Mutating the default list persists across calls. Use `def f(x=None): x = [] if x is None else x` instead.",
            options: [
                "Python raises a SyntaxError on mutable defaults",
                "Default arguments are evaluated once at definition time and shared across all calls",
                "Lists cannot be passed to functions",
                "It resets the global scope on each call"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Functions"
        },
        {
            q: "How does Python manage memory and garbage collection?",
            a: "Python uses reference counting as its primary mechanism—objects are freed immediately when refcount hits 0—paired with a generational cyclic garbage collector (`gc` module) to clean reference cycles.",
            options: [
                "Manual malloc/free by the developer",
                "Reference counting plus a generational cyclic garbage collector",
                "Only mark-and-sweep running every 10 minutes",
                "Memory is never freed until the script exits"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Internals"
        },
        {
            q: "What are List, Dict, and Set Comprehensions?",
            a: "Comprehensions provide concise, readable, and fast syntax for constructing lists (`[x*2 for x in nums if x>0]`), dicts (`{k:v ...}`), and sets (`{x ...}`) compared to manual append loops.",
            options: [
                "Only comments explaining lists",
                "Concise expressions for building lists, dicts, and sets with optional filtering",
                "A way to compress files in Python",
                "Error-handling blocks"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Pythonic Code"
        },
        {
            q: "What is a Context Manager (`with` statement)?",
            a: "Context managers guarantee deterministic setup and teardown (closing files, releasing locks, DB transactions) via `__enter__` and `__exit__` methods (or `@contextlib.contextmanager`), even if an exception occurs.",
            options: [
                "A tool for managing Python virtual environments",
                "An object implementing __enter__/__exit__ to ensure cleanup with the `with` statement",
                "A replacement for class inheritance",
                "A built-in web server"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Core Python"
        },
        {
            q: "Explain `@staticmethod`, `@classmethod`, and instance methods.",
            a: "Instance methods receive `self` (access instance & class). `@classmethod` receives `cls` (can access/modify class state or act as alternate constructors). `@staticmethod` takes neither `self` nor `cls` and acts as a namespaced utility function.",
            options: [
                "@staticmethod receives cls; @classmethod receives nothing",
                "Instance methods take self, @classmethod takes cls, @staticmethod takes neither",
                "@classmethod cannot be called on a class directly",
                "All three require an instance to be called"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "OOP"
        },
        {
            q: "How do Python Dictionaries work under the hood?",
            a: "Python dicts are hash tables using open addressing with compact tables (since Python 3.7+, insertion order is guaranteed by design). Average lookup/insert/delete is O(1).",
            options: [
                "Binary search trees with O(log n) lookup",
                "Hash tables guaranteeing insertion order (3.7+) with O(1) average lookup",
                "Linked lists with O(n) key lookup",
                "Sorted arrays"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Data Types"
        },
        {
            q: "What is MRO (Method Resolution Order) in Python?",
            a: "MRO defines the order in which Python searches base classes in multiple inheritance using the C3 linearization algorithm, inspectable via `ClassName.__mro__` or `.mro()`.",
            options: [
                "Random order of base classes",
                "C3 linearization order used to resolve methods in multiple inheritance",
                "Alphabetical ordering of methods",
                "Depth-first search ignoring diamond inheritance"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "OOP"
        },
        {
            q: "What is `async` / `await` (`asyncio`) in Python and when should you use it?",
            a: "`asyncio` provides single-threaded cooperative multitasking via an event loop and coroutines. It excels at high-concurrency I/O-bound workloads (HTTP requests, DB queries, WebSockets), not CPU-bound computation.",
            options: [
                "It bypasses the GIL for multi-core CPU math",
                "Single-threaded event-loop concurrency ideal for I/O-bound workloads",
                "It automatically converts blocking time.sleep() into non-blocking calls",
                "It replaces Python lists with threads"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "What is the difference between `__str__` and `__repr__`?",
            a: "`__str__` returns a human-readable informal string for end users (`str(obj)`, `print(obj)`). `__repr__` returns an unambiguous developer-oriented representation (`repr(obj)`), ideally valid Python to recreate the object.",
            options: [
                "__repr__ is for end users; __str__ is only for exceptions",
                "__str__ is user-friendly; __repr__ is unambiguous for debugging/developers",
                "print() calls __repr__ even when __str__ exists",
                "They must always return identical strings"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "What are Python Virtual Environments (`venv`) and why use them?",
            a: "Virtual environments isolate project dependencies and Python package versions per project so different apps don't conflict on global site-packages.",
            options: [
                "Full OS virtual machines like VirtualBox",
                "Isolated environments keeping project dependencies separate without conflicts",
                "Tools to compile Python into C++",
                "Cloud hosting servers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Tooling"
        },
        {
            q: "What is Monkey Patching in Python?",
            a: "Dynamically modifying or extending a module, class, or method at runtime—commonly used in unit tests (`unittest.mock.patch`) to stub external APIs, though risky in production code.",
            options: [
                "Fixing syntax errors automatically",
                "Dynamically altering classes/modules at runtime, useful in testing/mocking",
                "A security patch from pip",
                "Static type checking with mypy"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Core Python"
        },
        {
            q: "What are `__slots__` in Python classes?",
            a: "`__slots__` declares a fixed set of instance attributes, avoiding per-instance `__dict__` creation. This reduces memory footprint significantly and speeds up attribute access when creating millions of instances.",
            options: [
                "A way to limit loop iterations",
                "A class declaration replacing __dict__ with fixed attribute storage to save memory",
                "Slots for async tasks",
                "A decorator for caching results"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Internals"
        },
        {
            q: "What are `dataclasses` in Python?",
            a: "Introduced in Python 3.7 (`@dataclass`), they auto-generate boilerplate like `__init__`, `__repr__`, `__eq__`, and optional immutability (`frozen=True`) from type-annotated class fields.",
            options: [
                "A SQL database driver",
                "A decorator that auto-generates __init__, __repr__, __eq__ for data-holding classes",
                "A replacement for pandas DataFrames",
                "A testing framework"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Modern Python"
        },
        {
            q: "Explain `lambda`, `map()`, `filter()`, and `reduce()` in Python.",
            a: "`lambda` creates small anonymous functions. `map` transforms iterables lazily, `filter` keeps items matching a predicate lazily, and `functools.reduce` folds an iterable into a single cumulative value.",
            options: [
                "map and filter immediately return lists in Python 3",
                "lambda defines anonymous functions; map/filter return lazy iterators; reduce folds values",
                "lambda functions can contain multiple statements and loops",
                "reduce is a built-in keyword without imports"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Functional Python"
        },
        {
            q: "What is Duck Typing in Python?",
            a: "Dynamic typing philosophy: 'If it walks like a duck and quacks like a duck, it's a duck.' Behavior depends on whether an object implements expected methods/protocols rather than its explicit inheritance.",
            options: [
                "Enforcing strict static types at compile time",
                "Determining compatibility by supported methods/behavior rather than explicit class hierarchy",
                "Converting all types to strings",
                "Using only abstract base classes"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "OOP"
        },
        {
            q: "What is the difference between `range` and `enumerate`?",
            a: "`range(start, stop, step)` generates a sequence of integers lazily. `enumerate(iterable, start=0)` yields `(index, item)` pairs while iterating over any iterable cleanly.",
            options: [
                "enumerate only generates numbers; range unpacks dicts",
                "range generates integer sequences; enumerate yields (index, element) pairs from an iterable",
                "range creates a full list in memory in Python 3",
                "enumerate sorts the iterable"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core Python"
        },
        {
            q: "How does `try / except / else / finally` work in Python?",
            a: "`try` runs guarded code; `except` handles matching exceptions; `else` runs ONLY if no exception occurred in `try`; `finally` ALWAYS runs for cleanup regardless of exceptions or returns.",
            options: [
                "else runs only when an exception occurs",
                "else runs if try succeeded with no exception; finally always runs",
                "finally is skipped if return is called in try",
                "except catches SyntaxErrors in the same file"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Exceptions"
        },
        {
            q: "What are Python descriptors (`__get__`, `__set__`, `__delete__`)?",
            a: "Descriptors are objects customizing attribute access on owner classes. Features like `@property`, `classmethod`, `staticmethod`, and ORM fields are all powered by the descriptor protocol.",
            options: [
                "File descriptors from the OS only",
                "Objects implementing __get__/__set__/__delete__ that power @property and method binding",
                "Docstring formatters",
                "Package metadata files"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Internals"
        },
        {
            q: "What is `if __name__ == '__main__':` used for?",
            a: "When Python runs a file directly, `__name__` is `'__main__'`. When imported as a module, `__name__` is the module name. This guard prevents script/test code from executing upon import.",
            options: [
                "It defines the mandatory entry point like C's main()",
                "It runs the block only when executed directly, not when imported as a module",
                "It speeds up imports",
                "It declares private variables"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Modules"
        },
        {
            q: "Difference between `multiprocessing` and `threading` in Python?",
            a: "`threading` shares memory within one process (subject to GIL, great for I/O). `multiprocessing` spawns separate OS processes each with its own Python interpreter and memory space, achieving true multi-core CPU parallelism.",
            options: [
                "threading achieves multi-core CPU parallelism in CPython",
                "threading shares memory (GIL-bound, good for I/O); multiprocessing uses separate processes for CPU parallelism",
                "multiprocessing shares all global variables automatically",
                "threading uses more RAM than multiprocessing"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Concurrency"
        },
        {
            q: "How do `set` and `frozenset` differ?",
            a: "A `set` is mutable and unhashable (cannot be a dict key or nested inside another set). A `frozenset` is immutable and hashable.",
            options: [
                "frozenset allows duplicate items",
                "set is mutable/unhashable; frozenset is immutable/hashable",
                "set maintains sorted order",
                "frozenset can be modified with .add()"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Data Types"
        },
        {
            q: "What is `functools.lru_cache`?",
            a: "A built-in memoization decorator that caches function return values based on arguments (Least Recently Used eviction), dramatically speeding up overlapping subproblems or repeated pure lookups.",
            options: [
                "A disk compression tool",
                "A memoization decorator caching recent function calls by arguments",
                "A database connection pool",
                "A garbage collector override"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What is Type Hinting in Python (`typing` / `mypy`)?",
            a: "Optional static type annotations (`def add(a: int, b: int) -> int:`) that document code, enable IDE autocomplete, and let static checkers like `mypy` or `pyright` catch type bugs before runtime without enforcing runtime checks automatically.",
            options: [
                "It makes Python throw TypeErrors automatically at runtime",
                "Optional static annotations for tooling and static checkers like mypy without runtime enforcement",
                "It compiles Python to static C binaries",
                "It replaces unit tests"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Modern Python"
        }
    ],

    "JavaScript": [
        {
            q: "What is a Closure in JavaScript?",
            a: "A closure is a function bundled together with its lexical environment, allowing an inner function to remember and access variables from its outer scope even after the outer function has returned.",
            options: [
                "Closing a browser tab via window.close()",
                "A function retaining access to its outer lexical scope even after the outer function finishes",
                "A syntax error when missing a curly brace",
                "Deleting variables immediately after function call"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Scope & Closures"
        },
        {
            q: "What is Hoisting in JavaScript?",
            a: "During creation phase, declarations are registered in scope. `var` is initialized to `undefined`, function declarations are fully hoisted, while `let` and `const` stay in the Temporal Dead Zone (TDZ) until initialized.",
            options: [
                "Moving all CSS styles to the top of HTML",
                "var is initialized to undefined and function declarations hoist; let/const remain in the Temporal Dead Zone",
                "Arrow functions assigned to const are fully hoisted like function declarations",
                "Variables are deleted after hoisting"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Execution Context"
        },
        {
            q: "Explain the difference between call, apply, and bind.",
            a: "`call` invokes the function immediately with a given `this` and comma-separated args. `apply` invokes immediately with args as an array. `bind` returns a new function permanently bound to `this` for later invocation.",
            options: [
                "bind invokes the function immediately while call returns a wrapper",
                "call takes comma args, apply takes an array, and bind returns a new bound function",
                "apply only works with arrow functions",
                "call and bind cannot pass arguments"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "this & Functions"
        },
        {
            q: "What is the difference between == and === in JavaScript?",
            a: "`==` performs type coercion before comparing values (`0 == false` is true), while `===` (strict equality) checks both value and type without coercion (`0 === false` is false).",
            options: [
                "=== coerces types while == checks strict equality",
                "== allows type coercion whereas === requires matching value and type",
                "They behave identically for strings and numbers",
                "=== only compares object references"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Fundamentals"
        },
        {
            q: "Explain the JavaScript Event Loop, Microtasks, and Macrotasks.",
            a: "The call stack executes synchronous code first. When empty, the event loop drains the entire Microtask queue (`Promise.then`, `queueMicrotask`, `MutationObserver`) before running the next Macrotask (`setTimeout`, `setInterval`, I/O).",
            options: [
                "setTimeout callbacks always execute before resolved Promise.then callbacks",
                "Microtasks (Promise.then) drain completely after each stack turn before the next Macrotask (setTimeout)",
                "JavaScript runs callbacks simultaneously on 8 parallel UI threads",
                "Macrotasks block microtasks indefinitely"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Async JS"
        },
        {
            q: "What is the difference between var, let, and const?",
            a: "`var` is function-scoped, hoisted as `undefined`, and redeclarable. `let` and `const` are block-scoped with TDZ; `const` prevents reassigning the binding (though properties of const objects remain mutable).",
            options: [
                "const makes nested objects deeply immutable automatically",
                "var is function-scoped; let and const are block-scoped with TDZ, and const forbids binding reassignment",
                "let is function-scoped just like var",
                "var cannot be declared inside loops"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Variables & Scope"
        },
        {
            q: "How do Arrow Functions differ from Regular Functions?",
            a: "Arrow functions inherit `this` and `arguments` lexically from their enclosing scope, cannot be used as constructors with `new`, and have no `prototype` property.",
            options: [
                "Arrow functions bind their own dynamic `this` based on the caller",
                "Arrow functions capture lexical `this`, lack `arguments`, and cannot be called with `new`",
                "Regular functions cannot return promises",
                "Arrow functions cannot be used in callbacks"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Functions"
        },
        {
            q: "What is Event Delegation in the DOM?",
            a: "Attaching a single event listener to a common parent container and inspecting `event.target` (via `.closest()`) leverages event bubbling to handle many child elements—even dynamically added ones—with minimal memory.",
            options: [
                "Adding separate click listeners to 10,000 child nodes",
                "Using one listener on a parent element to handle child events via bubbling",
                "Preventing all browser events with stopPropagation()",
                "Moving DOM nodes into Web Workers"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "DOM"
        },
        {
            q: "What is Currying in JavaScript?",
            a: "Transforming a multi-argument function `f(a, b, c)` into a sequence of single-argument functions `f(a)(b)(c)`, enabling partial application and reusable function composition.",
            options: [
                "Converting synchronous code into WebSockets",
                "Transforming a multi-argument function into nested single-argument functions",
                "Removing closures from nested functions",
                "Sorting arrays alphabetically"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Functional JS"
        },
        {
            q: "What is the difference between Debouncing and Throttling?",
            a: "Debouncing delays execution until a pause of N ms after the last event (ideal for search inputs). Throttling limits execution to at most once every N ms during continuous events (ideal for scroll/resize).",
            options: [
                "Throttling waits until the user stops scrolling completely",
                "Debouncing waits for inactivity; throttling fires at regular intervals during activity",
                "Debouncing executes on every single keystroke immediately",
                "Both discard the first and last events permanently"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "Compare Promise.all, Promise.allSettled, Promise.race, and Promise.any.",
            a: "`Promise.all` rejects on the first failure; `Promise.allSettled` waits for all outcomes; `Promise.race` settles with the first settled promise; `Promise.any` resolves with the first fulfilled promise.",
            options: [
                "Promise.all waits for all rejections before returning",
                "all fails fast on first error, allSettled returns every status, race takes first settled, any takes first fulfilled",
                "Promise.race ignores rejections",
                "Promise.any rejects immediately on the first rejection"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Promises"
        },
        {
            q: "What is Prototypal Inheritance in JavaScript?",
            a: "Objects inherit properties and methods from another object via their internal `[[Prototype]]` chain (`Object.getPrototypeOf`). ES6 `class` syntax is syntactic sugar over prototype-based inheritance.",
            options: [
                "JavaScript uses classical C++ multiple inheritance without prototypes",
                "Objects delegate missing property lookups up the `[[Prototype]]` chain",
                "ES6 classes do not use prototypes internally",
                "Prototypes only exist on arrays"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Prototypes"
        },
        {
            q: "What is the difference between Shallow Copy and Deep Copy in JavaScript?",
            a: "Shallow copy (`{...obj}`, `Object.assign`) duplicates top-level properties while nested objects remain shared references. Deep copy (`structuredClone`) recursively clones nested objects so mutations stay isolated.",
            options: [
                "Spread syntax `{...obj}` creates a full deep copy of nested objects",
                "Shallow copy shares nested object references; deep copy (`structuredClone`) clones nested levels independently",
                "JSON.stringify preserves functions and Dates accurately",
                "Object.assign modifies only primitive strings"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Objects"
        },
        {
            q: "What are async and await in JavaScript?",
            a: "`async` marks a function that always returns a Promise, and `await` pauses execution inside that async function until a Promise settles—allowing asynchronous logic to be written sequentially with `try/catch`.",
            options: [
                "`await` blocks the browser main thread across the whole page",
                "`async` functions return a Promise and `await` suspends the async function until the Promise settles",
                "`async` functions cannot use `try/catch`",
                "`await` works only with setTimeout"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Async JS"
        },
        {
            q: "What is the difference between localStorage, sessionStorage, and Cookies?",
            a: "localStorage persists across browser restarts (~5-10MB); sessionStorage lasts only for the tab session; cookies are smaller (~4KB), support expiration/HttpOnly flags, and are sent automatically with matching HTTP requests.",
            options: [
                "localStorage is automatically sent in every HTTP request header",
                "localStorage persists across restarts, sessionStorage is per-tab, and cookies (~4KB) can be sent with HTTP requests",
                "sessionStorage holds up to 5GB per tab",
                "Cookies cannot have expiration dates"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Browser APIs"
        },
        {
            q: "What is the difference between Map and WeakMap (and Set vs WeakSet)?",
            a: "Map holds strong references to keys of any type and is iterable. WeakMap accepts only object/symbol keys held weakly so garbage collection reclaims them when no other references exist.",
            options: [
                "WeakMap keys can be primitive strings and numbers",
                "WeakMap holds weak references to object keys allowing GC and is not enumerable",
                "Map can only use string keys like plain objects",
                "WeakMap prevents garbage collection of unused DOM nodes"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Data Structures"
        },
        {
            q: "How does `this` binding work in JavaScript?",
            a: "`this` depends on call-site: method call (`obj.fn()` -> `obj`), `new` (`new Fn()` -> new instance), explicit (`call/apply/bind`), default (`undefined` in strict mode / `globalThis` otherwise), or lexical (`=>` arrow inherits outer `this`).",
            options: [
                "`this` is always fixed to the function's declaration file",
                "`this` is determined by how the function is invoked (or lexically captured by arrow functions)",
                "`new` sets `this` to `window`",
                "Strict mode binds `this` to `document`"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "this & Context"
        },
        {
            q: "What is Event Bubbling vs Event Capturing?",
            a: "Capturing travels top-down from `window` to the target (`{ capture: true }`). Bubbling travels bottom-up from the target back to `window` (default listener behavior).",
            options: [
                "Bubbling travels from window down to target",
                "Capturing runs top-down to target; bubbling runs bottom-up from target to ancestors",
                "Events only fire on the clicked button and nowhere else",
                "preventDefault() stops bubbling"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "DOM"
        },
        {
            q: "What are ES Modules (import/export) vs CommonJS (require/module.exports)?",
            a: "ES Modules are static, support tree-shaking, top-level await, and work natively in browsers and modern Node.js. CommonJS loads synchronously at runtime via `require()` in Node.js.",
            options: [
                "CommonJS runs natively inside browsers without bundlers",
                "ESM uses static import/export enabling tree-shaking; CommonJS uses dynamic runtime require()",
                "ESM cannot export default values",
                "CommonJS supports top-level await"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Modules"
        },
        {
            q: "What is CORS and why do browsers enforce it?",
            a: "Cross-Origin Resource Sharing (CORS) restricts scripts from reading responses across different origins unless the server explicitly permits it via headers like `Access-Control-Allow-Origin`.",
            options: [
                "A CSS layout grid system",
                "A browser security policy requiring explicit server headers for cross-origin reads",
                "A Node.js compiler error",
                "A way to encrypt localStorage"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Web Security"
        },
        {
            q: "What is the difference between Nullish Coalescing (`??`) and Logical OR (`||`)?",
            a: "`||` falls back on any falsy value (`0`, empty string, `false`, `null`, `undefined`), whereas `??` only falls back when the left operand is `null` or `undefined`.",
            options: [
                "`??` treats `0` and empty string as nullish",
                "`??` checks only `null`/`undefined`, while `||` treats all falsy values (`0`, empty string, `false`) as fallback triggers",
                "They behave identically for numbers",
                "`||` throws a TypeError on undefined"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "ES2020+"
        },
        {
            q: "What causes Memory Leaks in JavaScript web apps and how do you avoid them?",
            a: "Common causes include forgotten timers/intervals, detached DOM node references, uncleaned event listeners, and unbounded global caches. Avoid them via cleanup hooks, `AbortController`, and DevTools Heap Snapshots.",
            options: [
                "Using `const` inside local functions",
                "Retained closures, forgotten intervals, unremoved listeners, and detached DOM references",
                "Closing browser tabs",
                "Using strict mode"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Memory"
        },
        {
            q: "What are Generators (`function*`) in JavaScript?",
            a: "Generator functions pause execution on `yield` and resume on `.next()`, returning an iterator lazily—useful for custom sequences, infinite streams, and controlled state machines.",
            options: [
                "Functions that automatically compile JS to WebAssembly",
                "Pausable functions yielding values lazily via `.next()`",
                "Constructors for DOM elements",
                "Aliases for async arrow functions"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Iterators"
        },
        {
            q: "What is XSS (Cross-Site Scripting) and how do you prevent it in frontend JS?",
            a: "XSS injects malicious scripts via untrusted input. Prevent it by escaping HTML, avoiding raw `innerHTML` with user data (prefer `textContent`), sanitizing rich HTML, and enforcing Content Security Policy (CSP).",
            options: [
                "Always render user comments with unescaped `innerHTML`",
                "Use `textContent`/escaping, avoid unsafe `innerHTML`, sanitize HTML, and configure CSP",
                "Disable HTTPS on API routes",
                "Store passwords in URL query params"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Security"
        },
        {
            q: "What is Optional Chaining (`?.`) in JavaScript?",
            a: "`obj?.prop?.method?.()` safely short-circuits to `undefined` if an intermediate reference is `null` or `undefined` instead of throwing a `TypeError`.",
            options: [
                "It throws a ReferenceError when a key is missing",
                "It short-circuits property/call access to `undefined` if a reference is `null` or `undefined`",
                "It loops over all object keys automatically",
                "It deletes undefined keys from objects"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "ES2020+"
        }
    ],

    "React": [
        {
            q: "What is the Virtual DOM and how does React Reconciliation work?",
            a: "React maintains an in-memory representation of UI trees. On state/prop updates, React diffs the new tree against the previous one using heuristics (element type & keys) and applies minimal real DOM updates.",
            options: [
                "React reloads the entire HTML page on every click",
                "React diffs lightweight UI trees and commits only necessary updates to the real DOM",
                "The Virtual DOM replaces CSS completely",
                "React mutates DOM nodes directly without state tracking"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core React"
        },
        {
            q: "Explain useEffect dependency array behavior and cleanup functions.",
            a: "`useEffect` runs side effects after commit/paint. No array = runs every render; `[]` = runs once on mount; `[deps]` = runs when deps change. Returning a cleanup function cancels subscriptions/timers before re-running or unmounting.",
            options: [
                "An empty `[]` dependency array causes `useEffect` to run on every render",
                "No array runs every render, `[]` runs on mount, `[deps]` runs on dep changes, and returned cleanup runs before re-run/unmount",
                "`useEffect` runs synchronously before React renders JSX",
                "Cleanup functions only run if an error occurs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Hooks"
        },
        {
            q: "Difference between useMemo, useCallback, and React.memo?",
            a: "`useMemo` memoizes a computed value. `useCallback` memoizes a function reference across renders. `React.memo` skips re-rendering a child component when its props stay shallowly equal.",
            options: [
                "useMemo caches components; React.memo caches API requests",
                "useMemo caches computed values, useCallback caches function references, React.memo skips re-renders on equal props",
                "useCallback runs side effects after paint",
                "They automatically persist state to localStorage"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What are the Rules of Hooks in React?",
            a: "1) Only call Hooks at the top level (never inside loops, conditions, or nested functions) so call order stays consistent across renders. 2) Only call Hooks from React function components or custom Hooks.",
            options: [
                "Hooks can be called inside conditional `if` blocks freely",
                "Call Hooks only at the top level of React function components or custom Hooks",
                "Hooks only work inside class components",
                "Custom Hooks cannot call `useState`"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Hooks"
        },
        {
            q: "How do you prevent race conditions when fetching data inside useEffect?",
            a: "Use an `AbortController` (passing `signal` to `fetch`) or a boolean `ignore` flag in the `useEffect` cleanup so stale responses from superseded requests do not overwrite newer state.",
            options: [
                "Ignore cleanup because the newest request always finishes last",
                "Abort outdated fetches with `AbortController` or track an `ignore` cleanup flag",
                "Store fetch responses in global `window` variables",
                "Remove the dependency array completely"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Async & Effects"
        },
        {
            q: "Why are unique `key` props important in React lists (and why avoid array index)?",
            a: "Keys help React identify which items changed, moved, or were removed. Using array index as a key breaks component state and animations whenever items are reordered, inserted, or deleted.",
            options: [
                "Keys are passed as `props.key` inside child components",
                "Stable unique keys match elements accurately across re-renders; array index breaks state on reorders",
                "Array index keys make lists sort automatically",
                "Keys are only required for tables"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Rendering"
        },
        {
            q: "What is the difference between State and Props in React?",
            a: "Props are read-only inputs passed from a parent component. State is internal mutable data managed within a component (via `useState`/`useReducer`) that triggers re-renders when updated.",
            options: [
                "Child components should mutate `props` directly",
                "Props are read-only parent inputs; State is local component-managed data triggering re-renders",
                "State cannot hold objects or arrays",
                "Props trigger re-renders even without parent changes"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core React"
        },
        {
            q: "What is the difference between Controlled and Uncontrolled components?",
            a: "Controlled inputs derive their value from React state via `value` + `onChange`. Uncontrolled inputs store their own state in the DOM, accessed via `useRef` when needed (e.g., on form submit or file inputs).",
            options: [
                "Controlled components cannot use validation",
                "Controlled components bind input value to React state; uncontrolled components rely on DOM refs",
                "File inputs (`<input type='file'>`) must always be controlled strings",
                "Uncontrolled components re-render on every keystroke"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Forms"
        },
        {
            q: "When should you use useReducer instead of useState?",
            a: "Use `useReducer` when state logic involves multiple sub-values, complex transitions, or when the next state depends intricately on the previous state—centralizing updates cleanly in a pure reducer.",
            options: [
                "Whenever storing a single boolean toggle",
                "When managing complex multi-field state or interdependent state transitions",
                "Only when using Redux",
                "To make synchronous HTTP calls inside JSX"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Hooks"
        },
        {
            q: "What is Prop Drilling and how do you solve it?",
            a: "Prop drilling passes props through intermediate components that do not use them. Solve it using Component Composition (`children`), React Context API, or state management libraries when appropriate.",
            options: [
                "Passing props directly to a child component one level deep",
                "Passing props through many unused intermediate layers; solved via composition, Context, or shared state",
                "Deleting props in strict mode",
                "Using inline CSS styles"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Architecture"
        },
        {
            q: "What is `useRef` used for in React?",
            a: "`useRef` returns a mutable `.current` container persisting across renders without causing re-renders when changed—used for DOM node access (focus, scroll) and storing mutable values like timer IDs.",
            options: [
                "Updating `.current` automatically triggers a component re-render",
                "Holding mutable values or DOM references across renders without triggering re-renders",
                "Replacing `useState` for UI text",
                "Sharing global state across browser tabs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Hooks"
        },
        {
            q: "Why must React state updates be immutable?",
            a: "React compares state references with `Object.is`. Mutating an array or object in place keeps the same reference, so React skips re-rendering and breaks memoization/time-travel debugging.",
            options: [
                "JavaScript throws syntax errors on `array.push()`",
                "React detects state changes by reference (`Object.is`); in-place mutation keeps the same reference and skips updates",
                "Immutable updates delete old DOM elements immediately",
                "Spread operators convert arrays into strings"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "State"
        },
        {
            q: "What is Lifting State Up in React?",
            a: "Moving shared state to the closest common ancestor of sibling components so both read the single source of truth via props and update it via callbacks.",
            options: [
                "Moving state into `index.html`",
                "Moving shared state to the nearest common parent so sibling components stay synchronized",
                "Using `z-index` on modal components",
                "Storing state inside CSS custom properties"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Patterns"
        },
        {
            q: "What are Custom Hooks in React?",
            a: "Functions prefixed with `use` (e.g., `useDebounce`, `useFetch`) that encapsulate and reuse stateful Hook logic across multiple components while keeping each component's state isolated.",
            options: [
                "Custom hooks share a single global state instance across all callers automatically",
                "Reusable `use*` functions encapsulating Hook logic, with isolated state per component call",
                "Special webpack plugins for JSX",
                "Functions that can be called inside class constructors"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Hooks"
        },
        {
            q: "How do Error Boundaries work in React?",
            a: "Error Boundaries (class components implementing `getDerivedStateFromError` / `componentDidCatch`) catch JavaScript errors during rendering/lifecycle in their subtree and render fallback UI without crashing the entire app.",
            options: [
                "Error Boundaries catch errors inside async `setTimeout` and event handlers automatically",
                "They catch rendering/lifecycle errors in child component trees and render fallback UI",
                "`try/catch` around JSX handles all child render errors identically",
                "Error Boundaries prevent network 404 errors"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Reliability"
        },
        {
            q: "How does Code Splitting with `React.lazy` and `Suspense` improve performance?",
            a: "`React.lazy(() => import('./Page'))` splits heavy routes/components into separate JS chunks loaded on demand, while `<Suspense fallback={...}>` renders a loading UI until the chunk arrives.",
            options: [
                "It bundles all routes into a single giant 10MB file",
                "It dynamically loads component chunks on demand and shows Suspense fallback while loading",
                "It disables browser caching",
                "It converts React into static HTML without JavaScript"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What is the pitfall of React Context API for high-frequency updates?",
            a: "Whenever a Context `value` object reference changes, every consumer calling `useContext` re-renders—mitigated by splitting contexts, memoizing the provider `value`, or using selectors/external stores.",
            options: [
                "Context values can only store booleans",
                "Every consumer re-renders when the provider value changes; split contexts or memoize values to optimize",
                "Context triggers full page reloads",
                "Context cannot pass functions"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Context & Perf"
        },
        {
            q: "What is React.StrictMode and why do effects run twice in development?",
            a: "`StrictMode` intentionally double-invokes renders and `useEffect` mount/cleanup in development only to surface impure renders and missing effect cleanups early; production runs them once.",
            options: [
                "StrictMode runs effects twice in production too",
                "Development-only double mount/cleanup helps catch missing cleanups and impure renders",
                "StrictMode disables JSX warnings",
                "StrictMode blocks fetch calls"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Debugging"
        },
        {
            q: "What is Hydration in SSR / Next.js React apps?",
            a: "Hydration attaches React event listeners and initializes state on top of server-rendered HTML markup so the page becomes interactive quickly without re-creating the DOM from scratch.",
            options: [
                "Compressing PNG images on the CDN",
                "Attaching event handlers and client state onto server-rendered HTML markup",
                "Deleting all server HTML and rendering a blank div",
                "Clearing IndexedDB on startup"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "SSR"
        },
        {
            q: "Why use functional state updates `setCount(prev => prev + 1)`?",
            a: "Because React batches state updates asynchronously, passing an updater function guarantees calculation against the latest pending state rather than a stale closure snapshot.",
            options: [
                "Functional updates bypass React batching and block the UI",
                "They always receive the latest pending state, avoiding stale closure bugs in batched updates",
                "They only work with strings",
                "They reset state to initialValue"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "State"
        }
    ],

    "Node.js": [
        {
            q: "How does Node.js handle concurrency if JavaScript is single-threaded?",
            a: "Node.js uses a single-threaded event loop backed by `libuv` (OS non-blocking async I/O + thread pool for fs/crypto/DNS), letting one process handle thousands of concurrent I/O connections.",
            options: [
                "Node.js spawns a new OS thread for every HTTP connection",
                "Single-threaded event loop delegates non-blocking async I/O and heavy tasks to libuv/OS",
                "Node.js cannot handle concurrent users",
                "Node.js compiles JS into Java threads"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Architecture"
        },
        {
            q: "What is the difference between `process.nextTick()` and `setImmediate()`?",
            a: "`process.nextTick()` executes immediately after the current operation before the event loop continues (microtask-like, can starve I/O if recursive). `setImmediate()` runs in the Check phase after I/O callbacks.",
            options: [
                "setImmediate always fires before process.nextTick",
                "nextTick fires right after the current operation before continuing the loop; setImmediate runs in the Check phase after I/O",
                "process.nextTick delays execution by 100ms",
                "Both execute inside Worker Threads"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Event Loop"
        },
        {
            q: "Why should you use Streams instead of `fs.readFile` for large files?",
            a: "`fs.readFile` buffers the entire file into RAM before responding, risking OOM crashes on big files. Streams (`createReadStream` + `.pipe` / `pipeline`) process data chunk-by-chunk with constant low memory and backpressure.",
            options: [
                "Streams load the file twice into memory for validation",
                "Streams process chunks incrementally with low memory footprint and built-in backpressure",
                "fs.readFile cannot read text files",
                "Streams only work with JSON files"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Streams"
        },
        {
            q: "What is Middleware in Express.js and how does `next()` work?",
            a: "Middleware functions `(req, res, next)` run sequentially in the request-response pipeline to parse bodies, check auth, or log requests. Calling `next()` passes control onward; `next(err)` jumps to error-handling middleware `(err, req, res, next)`.",
            options: [
                "Middleware only runs after `res.send()` completes",
                "Functions in the req/res pipeline where `next()` continues and `next(err)` routes to error middleware",
                "Error middleware takes 3 arguments `(req, res, next)`",
                "Calling `next()` sends the HTTP response automatically"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Express"
        },
        {
            q: "How do you handle CPU-intensive tasks in Node.js without blocking the event loop?",
            a: "Offload CPU-heavy work (image processing, crypto, ML) to `worker_threads`, child processes, or external job queues so the main event loop remains responsive to incoming requests.",
            options: [
                "Run tight nested loops synchronously inside Express route handlers",
                "Offload CPU work to `worker_threads`, child processes, or background worker queues",
                "Wrap synchronous math inside `Promise.resolve()`",
                "Increase HTTP timeout to 10 minutes"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What is the Cluster module in Node.js?",
            a: "`cluster` forks worker processes sharing the same server port across multiple CPU cores, improving throughput and resilience when one worker crashes.",
            options: [
                "A tool for clustering CSS rules",
                "Forks Node.js worker processes across multiple CPU cores sharing a server port",
                "A MySQL database replication plugin",
                "An npm package installer"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Scaling"
        },
        {
            q: "What is a Buffer in Node.js?",
            a: "`Buffer` represents fixed-size raw binary memory allocated outside the V8 heap, essential for handling TCP streams, file system binary data, and cryptographic operations.",
            options: [
                "A UI loading spinner",
                "A class for working directly with raw binary byte sequences outside standard JS strings",
                "A cache for CSS files",
                "An alternative to SQL tables"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core APIs"
        },
        {
            q: "Compare `require()` (CommonJS) and `import` (ES Modules) in Node.js.",
            a: "CommonJS `require()` is synchronous and dynamic; ESM `import` is asynchronous, static (enabling tree-shaking), supports top-level `await`, and uses `type: module` or `.mjs`.",
            options: [
                "require() supports top-level await",
                "require() loads synchronously at runtime; ESM import is static, async, and supports top-level await",
                "ESM cannot load built-in `fs` or `path` modules",
                "CommonJS cannot export functions"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Modules"
        },
        {
            q: "How do you prevent unhandled rejections and crashes in a production Node.js API?",
            a: "Wrap async route handlers with `try/catch` (passing errors to `next(err)`), attach graceful shutdown handlers (`SIGTERM`), monitor `unhandledRejection`/`uncaughtException`, and avoid leaking stack traces to clients.",
            options: [
                "Ignore promise rejections without `.catch()`",
                "Handle async errors centrally, log structured errors, and shut down gracefully on fatal exceptions",
                "Send full internal stack traces and env vars in HTTP 500 JSON",
                "Disable all `try/catch` blocks"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Reliability"
        },
        {
            q: "What is `package-lock.json` and why commit it?",
            a: "`package-lock.json` records the exact resolved dependency tree and integrity hashes so `npm ci` / `npm install` installs identical deterministic versions across team machines and CI/CD.",
            options: [
                "It stores secret API keys safely",
                "It locks exact dependency versions and integrity hashes for reproducible installs",
                "It compiles TypeScript into JavaScript",
                "It deletes unused dependencies automatically"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "NPM"
        },
        {
            q: "How does `EventEmitter` work in Node.js?",
            a: "`EventEmitter` implements the observer/pub-sub pattern: `.on(event, fn)` registers listeners, `.emit(event, ...args)` triggers them synchronously, and `'error'` events must always have a listener to prevent crashes.",
            options: [
                "EventEmitter sends browser push notifications",
                "Observer pattern where `.on()` subscribes and `.emit()` invokes listeners synchronously",
                "Listeners run in random order across separate servers",
                "Unhandled `'error'` events are silently ignored"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Core APIs"
        },
        {
            q: "How do you secure a Node.js REST API?",
            a: "Validate inputs, use parameterized SQL queries, rate-limit endpoints, set security headers (`helmet`), enforce least-privilege JWT/session checks, hash passwords (`bcrypt`/`argon2`), and keep secrets in env vars.",
            options: [
                "Concatenate user input directly into SQL strings",
                "Use input validation, parameterized queries, rate limiting, secure headers, hashed passwords, and env secrets",
                "Commit `.env` files to public GitHub",
                "Disable authentication on admin endpoints"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Security"
        },
        {
            q: "What is the difference between `readFileSync` and `readFile` (or `fs.promises.readFile`)?",
            a: "`readFileSync` blocks the entire Node.js thread until disk I/O finishes (acceptable only at startup scripts), whereas `fs.promises.readFile` is non-blocking so other requests keep executing.",
            options: [
                "readFileSync is faster for concurrent web servers",
                "readFileSync blocks the event loop; async readFile keeps the server non-blocking",
                "readFile cannot handle UTF-8 text",
                "Both block all incoming HTTP connections"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "File System"
        },
        {
            q: "Why is `stream.pipeline()` preferred over `.pipe()` in Node.js?",
            a: "`stream.pipeline()` forwards errors and automatically destroys all streams in the chain when any stream fails or closes, preventing memory/file-descriptor leaks that `.pipe()` misses.",
            options: [
                ".pipe() automatically closes all upstream streams on error",
                "stream.pipeline() handles error propagation and cleans up/destroys all streams reliably",
                "stream.pipeline() buffers the entire stream in RAM",
                ".pipe() supports async/await directly"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Streams"
        },
        {
            q: "How should database connection pools be configured in Node.js APIs?",
            a: "Reuse a shared connection pool (`connectionLimit`, timeouts, keep-alive) rather than opening and closing a fresh TCP connection on every HTTP request.",
            options: [
                "Open a brand-new unpooled DB connection per request and leave it open",
                "Reuse a bounded connection pool with timeouts and parameterized queries",
                "Store DB passwords inside client-side JS",
                "Run only 1 global query per minute"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Databases"
        }
    ],

    "SQL": [
        {
            q: "What is the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN?",
            a: "INNER JOIN returns only matching rows. LEFT JOIN keeps all left rows (NULL for unmatched right). RIGHT JOIN keeps all right rows. FULL OUTER JOIN keeps all rows from both tables.",
            options: [
                "LEFT JOIN drops rows from the left table that have no match",
                "INNER returns matches only; LEFT keeps all left rows; RIGHT keeps all right rows; FULL keeps both",
                "INNER JOIN always produces a Cartesian product",
                "RIGHT JOIN deletes unmatched rows"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Joins"
        },
        {
            q: "What is the difference between WHERE and HAVING in SQL?",
            a: "`WHERE` filters individual rows before grouping (`GROUP BY`), whereas `HAVING` filters grouped rows after aggregation (`COUNT`, `SUM`, `AVG`).",
            options: [
                "WHERE filters aggregate functions like COUNT(*)",
                "WHERE filters rows before GROUP BY; HAVING filters groups after aggregation",
                "HAVING runs before FROM",
                "They cannot be used in the same query"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Aggregation"
        },
        {
            q: "What is the difference between DELETE, TRUNCATE, and DROP?",
            a: "`DELETE` removes selected rows (can use `WHERE`, logged, rollback-safe). `TRUNCATE` quickly removes all rows and resets identity counters. `DROP` removes the entire table structure and data.",
            options: [
                "TRUNCATE supports a WHERE clause to delete one row",
                "DELETE removes filtered rows (DML); TRUNCATE clears all rows fast; DROP removes the table definition",
                "DROP keeps empty table columns intact",
                "DELETE removes the database schema"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "DDL vs DML"
        },
        {
            q: "How do Database Indexes work and what is their tradeoff?",
            a: "Indexes (commonly B-Tree) speed up `SELECT`, `WHERE`, `JOIN`, and `ORDER BY` lookups dramatically, at the cost of extra disk space and slightly slower `INSERT`/`UPDATE`/`DELETE` writes.",
            options: [
                "Indexes speed up INSERTs and take zero storage",
                "Indexes accelerate reads (`WHERE`/`JOIN`) while adding write overhead and storage cost",
                "Every column in every table should always be indexed",
                "Indexes prevent primary keys"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What is the difference between UNION and UNION ALL?",
            a: "`UNION` combines result sets and removes duplicate rows (requiring a distinct/sort step). `UNION ALL` combines all rows including duplicates, making it faster.",
            options: [
                "UNION ALL removes duplicates while UNION keeps them",
                "UNION deduplicates rows; UNION ALL keeps duplicates and is faster",
                "UNION joins columns horizontally like INNER JOIN",
                "UNION ALL requires identical table names"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Set Operations"
        },
        {
            q: "What are Window Functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`) in SQL?",
            a: "Window functions compute values across a `PARTITION BY` window without collapsing rows. `ROW_NUMBER` assigns unique 1,2,3; `RANK` leaves gaps on ties (1,1,3); `DENSE_RANK` does not skip numbers (1,1,2).",
            options: [
                "Window functions collapse rows just like GROUP BY",
                "ROW_NUMBER is sequential, RANK skips after ties (1,1,3), DENSE_RANK keeps consecutive ranks (1,1,2)",
                "RANK cannot use ORDER BY",
                "DENSE_RANK deletes tied rows"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Analytics SQL"
        },
        {
            q: "What is SQL Injection and how do you prevent it?",
            a: "SQL Injection occurs when untrusted input alters query syntax via string concatenation. Prevent it completely by using Parameterized Queries / Prepared Statements so input is always bound as data, never executable SQL.",
            options: [
                "Build SQL strings using template literals with req.body directly",
                "Always use Parameterized Queries / Prepared Statements instead of string concatenation",
                "Only hide error messages in HTML",
                "Replace SELECT with UNION"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Security"
        },
        {
            q: "What is Database Normalization (1NF, 2NF, 3NF)?",
            a: "Organizing tables to minimize redundancy and update anomalies: 1NF (atomic columns, no repeating groups), 2NF (no partial dependency on composite PK), 3NF (no transitive dependencies between non-key columns).",
            options: [
                "Duplicating every column across all tables",
                "Structuring tables (1NF atomic, 2NF full PK dependency, 3NF no transitive dependency) to reduce anomalies",
                "Removing all foreign keys",
                "Converting SQL to JSON"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Schema Design"
        }
    ],

    "C++": [
        {
            q: "What is the difference between a Pointer and a Reference in C++?",
            a: "A pointer holds a memory address, can be `nullptr`, can be reassigned, and supports pointer arithmetic. A reference is an alias to an existing variable, must be initialized at declaration, cannot be null, and cannot be rebound.",
            options: [
                "References can be null and reassigned anytime",
                "Pointers can be null/reassigned; references are non-null aliases bound once at initialization",
                "Pointers cannot be dereferenced",
                "References use double the memory of objects"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core C++"
        },
        {
            q: "What is RAII (Resource Acquisition Is Initialization) and Smart Pointers?",
            a: "RAII ties resource lifetimes (memory, files, mutexes) to stack object scope so destructors release them automatically. `std::unique_ptr` (exclusive ownership), `std::shared_ptr` (ref-counted), and `std::weak_ptr` (breaks cycles) prevent leaks.",
            options: [
                "Manual malloc and free calls everywhere",
                "Binding resource cleanup to object destructors via smart pointers (unique_ptr, shared_ptr, weak_ptr)",
                "Disabling destructors in C++",
                "Garbage collection pause threads"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Memory"
        },
        {
            q: "How do `virtual` functions and vtables work in C++?",
            a: "Declaring a method `virtual` enables runtime polymorphism. The compiler adds a hidden `vptr` per polymorphic object pointing to a class `vtable` of function pointers so the derived override runs at runtime. Always make base destructors `virtual`!",
            options: [
                "Virtual functions are resolved strictly at compile time",
                "Objects store a vptr to a vtable enabling runtime dispatch; base classes need virtual destructors",
                "Virtual destructors cause memory leaks",
                "vtable is created per object instance"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "OOP"
        },
        {
            q: "What is Move Semantics (`std::move` and Rvalue References `T&&`)?",
            a: "Move semantics transfer ownership of internal resources (like heap buffers) from temporary rvalues instead of performing expensive deep copies, improving performance in STL containers.",
            options: [
                "std::move copies all memory twice",
                "Transferring resource ownership from rvalues (T&&) to avoid expensive deep copies",
                "Moving files on disk",
                "Deleting variables immediately"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Modern C++"
        },
        {
            q: "Difference between `std::vector` and `std::list` in STL?",
            a: "`std::vector` uses contiguous memory (O(1) random access, great CPU cache locality, amortized O(1) push_back). `std::list` is a doubly-linked list (O(1) insert/erase anywhere given iterator, O(n) lookup, poor cache locality).",
            options: [
                "std::list has better CPU cache locality and O(1) index access",
                "std::vector is contiguous with O(1) random access and great cache locality; std::list is doubly-linked",
                "std::vector cannot resize dynamically",
                "std::list uses contiguous arrays"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "STL"
        },
        {
            q: "What is the Rule of Three / Rule of Five in C++?",
            a: "If a class manually manages a resource and defines one of Destructor, Copy Constructor, or Copy Assignment, it likely needs all three—and in modern C++, also Move Constructor and Move Assignment (Rule of Five) or Rule of Zero using smart pointers.",
            options: [
                "Writing at least 5 constructors for every struct",
                "Managing Destructor, Copy Ctor/Assign, and Move Ctor/Assign together (or Rule of Zero with RAII types)",
                "Limiting classes to 5 member variables",
                "Using 5 header files per class"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Memory"
        }
    ],

    "TypeScript": [
        {
            q: "What is the difference between `interface` and `type` in TypeScript?",
            a: "Both describe object shapes. `interface` supports declaration merging and `extends`. `type` is more flexible—supporting unions (`A | B`), intersections, primitives, tuples, and mapped/conditional types.",
            options: [
                "interface supports union types while type cannot",
                "interface supports declaration merging; type also expresses unions, primitives, tuples, and utility types",
                "type is checked at runtime while interface is not",
                "They cannot interoperate"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Type System"
        },
        {
            q: "What is the difference between `any`, `unknown`, and `never`?",
            a: "`any` disables type checking entirely. `unknown` is type-safe—you must narrow its type before using it. `never` represents values that never occur (functions that always throw, infinite loops, exhaustive switch checks).",
            options: [
                "unknown disables all type checks just like any",
                "any opts out of checking; unknown requires narrowing before use; never marks unreachable/impossible values",
                "never is the type for void functions returning undefined",
                "any is safer than unknown"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Type System"
        },
        {
            q: "How do Generics (`<T>`) work in TypeScript?",
            a: "Generics parameterize types across functions, classes, and interfaces (`function identity<T>(x: T): T`) so code remains reusable while preserving full compile-time type relationships.",
            options: [
                "Generics convert everything to `any` at compile time",
                "Type parameters preserving type safety across reusable functions, classes, and interfaces",
                "Generics add runtime reflection overhead in JS",
                "Generics only work with arrays"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Generics"
        },
        {
            q: "Explain common TypeScript Utility Types (`Partial`, `Pick`, `Omit`, `Record`).",
            a: "`Partial<T>` makes all properties optional; `Pick<T, K>` selects a subset of keys; `Omit<T, K>` excludes keys; `Record<K, V>` maps key union `K` to value type `V`.",
            options: [
                "Partial makes all properties required",
                "Partial = all optional; Pick = keep keys; Omit = remove keys; Record = key-value map type",
                "Omit deletes properties at runtime",
                "Record only works for arrays"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Utility Types"
        }
    ],

    "HTML & CSS": [
        {
            q: "What is Semantic HTML and why does it matter?",
            a: "Using meaningful tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) improves accessibility (screen readers, landmarks), SEO, and code maintainability over generic `<div>` soup.",
            options: [
                "Using only <div> and <span> tags everywhere",
                "Using meaningful tags (<main>, <article>, <nav>) for accessibility, SEO, and clarity",
                "Adding inline JavaScript inside HTML",
                "Writing CSS inside <script> tags"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "HTML"
        },
        {
            q: "Explain the CSS Box Model and `box-sizing: border-box`.",
            a: "Every element has Content, Padding, Border, and Margin. With default `content-box`, width excludes padding/border. With `box-sizing: border-box`, `width` includes content + padding + border, making layouts predictable.",
            options: [
                "margin is inside the border",
                "Box model = content/padding/border/margin; border-box includes padding & border inside specified width",
                "border-box removes all margins automatically",
                "content-box includes margin in width"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CSS Layout"
        },
        {
            q: "When should you use CSS Flexbox vs CSS Grid?",
            a: "Flexbox is 1-dimensional (aligning items along a row OR column, navbars, card internals). CSS Grid is 2-dimensional (rows AND columns simultaneously, page layouts, dashboards).",
            options: [
                "Flexbox is 2D; Grid is strictly 1D",
                "Flexbox excels at 1D row/column alignment; Grid excels at 2D rows+columns layouts",
                "Grid cannot be responsive",
                "Flexbox replaces media queries"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CSS Layout"
        },
        {
            q: "How does CSS Specificity work?",
            a: "Specificity resolves conflicting rules by weight: Inline styles (1,0,0,0) > IDs (0,1,0,0) > Classes/Attributes/Pseudo-classes (0,0,1,0) > Elements/Pseudo-elements (0,0,0,1). `!important` overrides normal specificity.",
            options: [
                "Element selectors override ID selectors",
                "Inline > ID > Class/Attribute/Pseudo-class > Element",
                "The first rule in the stylesheet always wins",
                "Classes always beat IDs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CSS Core"
        }
    ],

    "Data Structures & Algorithms": [
        {
            q: "What is Big-O Notation and how do O(1), O(log n), O(n), O(n log n), and O(n^2) compare?",
            a: "Big-O describes upper-bound growth rate of time/space as input `n` scales. O(1) hash lookup < O(log n) binary search < O(n) linear scan < O(n log n) merge/quick sort < O(n^2) nested loops.",
            options: [
                "O(n^2) is faster than O(n log n) for large n",
                "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) measures asymptotic growth with input size",
                "Big-O measures exact wall-clock milliseconds",
                "O(log n) is slower than O(n)"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Complexity"
        },
        {
            q: "Compare BFS (Breadth-First Search) vs DFS (Depth-First Search).",
            a: "BFS explores level-by-level using a Queue—ideal for shortest path in unweighted graphs. DFS explores deep along branches using a Stack/recursion—ideal for cycle detection, topological sort, and backtracking.",
            options: [
                "BFS uses a Stack; DFS uses a Queue",
                "BFS uses a Queue (shortest unweighted path); DFS uses a Stack/recursion (cycles, backtracking)",
                "DFS always finds the shortest path in unweighted graphs",
                "BFS only works on binary trees"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Graphs & Trees"
        },
        {
            q: "How does Two-Pointer and Sliding Window pattern optimize array problems?",
            a: "Instead of O(n^2) nested loops over subarrays/pairs, Two Pointers and Sliding Window maintain dynamic bounds moving across sorted or contiguous sequences in O(n) time and O(1) space.",
            options: [
                "They always increase time complexity to O(n^3)",
                "They reduce O(n^2) subarray/pair searches to O(n) by moving window/pointer bounds smartly",
                "They require creating n^2 subarrays",
                "They only work on linked lists"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Patterns"
        },
        {
            q: "When do you use Dynamic Programming (DP) vs Greedy?",
            a: "Greedy makes a locally optimal choice hoping it leads to a global optimum (fast, works for interval scheduling, Dijkstra). DP solves overlapping subproblems with optimal substructure by storing results (memoization/tabulation) when greedy fails.",
            options: [
                "Greedy always produces optimal answers for 0/1 Knapsack",
                "Greedy makes irreversible local choices; DP caches overlapping subproblems when local choices aren't globally optimal",
                "DP never uses extra memory",
                "Greedy is slower than backtracking"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Algorithms"
        }
    ],

    "PHP & Laravel": [
        {
            q: "What is the difference between `include`, `require`, `include_once`, and `require_once` in PHP?",
            a: "`include` emits a warning and continues if the file is missing, whereas `require` throws a fatal error and halts execution. The `_once` variants ensure a file is loaded only once to prevent redeclaration errors.",
            options: [
                "include throws a fatal error while require only warns",
                "require halts on missing file with fatal error; include only warns; _once prevents duplicate loading",
                "Both delete the file after execution",
                "require_once allows loading the same class twice"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core PHP"
        },
        {
            q: "What is Eloquent ORM in Laravel and how do you avoid the N+1 query problem?",
            a: "Eloquent maps database tables to PHP ActiveRecord models. The N+1 problem occurs when looping over models and lazy-loading relationships per row; solve it using Eager Loading (`Model::with('relation')->get()`).",
            options: [
                "Run raw SQL inside every Blade loop",
                "Use Eager Loading via with() instead of lazy loading inside loops",
                "Disable database indexes",
                "Store all tables in session cookies"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Laravel"
        },
        {
            q: "How does Laravel protect forms against CSRF and SQL Injection?",
            a: "Laravel verifies a per-session CSRF token via `@csrf` in Blade forms using `VerifyCsrfToken` middleware, and prevents SQL injection by using PDO parameter binding in Eloquent and Query Builder.",
            options: [
                "By trusting raw $_POST values directly in SQL strings",
                "Using @csrf tokens via middleware and PDO parameterized queries in Eloquent/Query Builder",
                "Disabling POST requests",
                "Storing plain-text passwords in URLs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Security"
        },
        {
            q: "What are Migrations and Middleware in Laravel?",
            a: "Migrations are version-controlled PHP classes defining database schema changes (`up`/`down`). Middleware filters incoming HTTP requests before/after controllers (auth, rate limiting, CORS).",
            options: [
                "Migrations compile CSS; Middleware renders HTML tables",
                "Migrations version-control DB schemas; Middleware filters HTTP requests around controllers",
                "Middleware directly replaces MySQL",
                "Migrations delete production data automatically"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Laravel"
        }
    ],

    "AI & Machine Learning": [
        {
            q: "What is the difference between Supervised, Unsupervised, and Reinforcement Learning?",
            a: "Supervised learning trains on labeled input-output pairs (classification/regression). Unsupervised learning discovers hidden structure in unlabeled data (clustering, PCA). Reinforcement learning learns optimal actions via trial-and-error rewards in an environment.",
            options: [
                "Unsupervised learning requires labeled target answers for every row",
                "Supervised uses labeled data; Unsupervised finds patterns in unlabeled data; RL learns via reward signals",
                "Reinforcement learning only sorts spreadsheets",
                "Supervised learning cannot predict continuous numbers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "ML Fundamentals"
        },
        {
            q: "What is Overfitting vs Underfitting, and how do you prevent Overfitting?",
            a: "Overfitting occurs when a model memorizes training noise and fails on unseen test data (high variance). Underfitting means the model is too simple to capture patterns (high bias). Prevent overfitting via more data, cross-validation, regularization (L1/L2), dropout, or early stopping.",
            options: [
                "Train on the test set directly until accuracy is 100%",
                "Use cross-validation, regularization (L1/L2), dropout, early stopping, or more diverse training data",
                "Remove validation splits",
                "Increase model parameters endlessly on tiny data"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Model Evaluation"
        },
        {
            q: "Explain Precision, Recall, and F1-Score—when does Accuracy mislead?",
            a: "Accuracy misleads on imbalanced datasets (e.g., 99% non-fraud). Precision = TP/(TP+FP) measures positive prediction exactness; Recall = TP/(TP+FN) measures catching actual positives; F1 is their harmonic mean.",
            options: [
                "Accuracy is always reliable even when 99% of samples belong to one class",
                "Precision measures positive prediction exactness, Recall measures coverage of true positives, F1 balances both",
                "Recall ignores false negatives",
                "Precision and Recall are identical formulas"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Metrics"
        },
        {
            q: "What is RAG (Retrieval-Augmented Generation) in modern LLM applications?",
            a: "RAG retrieves relevant, up-to-date documents from a vector/search database using embeddings and injects them into the LLM prompt context, reducing hallucinations and grounding answers in private or current data without retraining weights.",
            options: [
                "Retraining the entire LLM from scratch for every user question",
                "Retrieving relevant external chunks via search/embeddings and supplying them as context to ground LLM answers",
                "Compressing JPEG images",
                "Deleting system prompts"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "GenAI"
        }
    ],

    "Cloud & DevOps": [
        {
            q: "What is the difference between a Docker Container and a Virtual Machine (VM)?",
            a: "VMs virtualize full hardware and run a separate guest OS per instance (heavier, slower boot). Containers share the host OS kernel while isolating processes/dependencies via namespaces and cgroups (lightweight, millisecond startup).",
            options: [
                "Containers run a separate full guest OS kernel for each app",
                "Containers share the host OS kernel for lightweight isolation; VMs virtualize hardware with full guest OSes",
                "VMs start faster than containers",
                "Docker images cannot run on Linux"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Docker"
        },
        {
            q: "What is CI/CD (Continuous Integration & Continuous Delivery/Deployment)?",
            a: "CI automatically builds and runs tests whenever code is pushed/merged to catch bugs early. CD automates packaging and deploying validated builds reliably to staging or production environments.",
            options: [
                "Manually emailing ZIP files to servers once a year",
                "Automating code integration/testing (CI) and reliable release/deployment pipelines (CD)",
                "Disabling unit tests before deployment",
                "Writing SQL queries in Notepad"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Pipelines"
        },
        {
            q: "What is the difference between `git merge` and `git rebase`?",
            a: "`git merge` preserves full branch history by creating a merge commit. `git rebase` replays commits onto a new base commit for a clean linear history (never rebase shared public branches).",
            options: [
                "git rebase deletes all commit messages",
                "merge creates a merge commit preserving branch topology; rebase replays commits linearly",
                "You should always rebase shared main branches force-pushing over teammates",
                "git merge cannot combine two branches"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Git"
        },
        {
            q: "In AWS, how do EC2, S3, and IAM differ?",
            a: "EC2 provides scalable virtual compute servers; S3 provides durable object storage for files/backups/static assets; IAM manages users, roles, and fine-grained least-privilege permissions.",
            options: [
                "S3 runs Linux virtual machines; EC2 stores objects",
                "EC2 is virtual compute, S3 is object storage, and IAM controls access/permissions",
                "IAM is a relational database",
                "EC2 automatically stores backups in IAM"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Cloud"
        }
    ],

    "Cyber Security": [
        {
            q: "What is the CIA Triad in Cyber Security?",
            a: "Confidentiality (preventing unauthorized data access via encryption/auth), Integrity (ensuring data is accurate and untampered via hashes/signatures), and Availability (keeping systems/data accessible to authorized users against outages/DDoS).",
            options: [
                "Cookies, Inputs, APIs",
                "Confidentiality, Integrity, and Availability",
                "CPU, Internet, Antivirus",
                "Caching, Indexing, Authentication"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Fundamentals"
        },
        {
            q: "What is the difference between Authentication and Authorization?",
            a: "Authentication verifies *who* you are (login, password, MFA, biometrics). Authorization verifies *what* you are permitted to access or do (roles, RBAC, permissions).",
            options: [
                "Authorization checks your password; Authentication checks your role",
                "Authentication verifies identity (who you are); Authorization checks permissions (what you can access)",
                "They mean the exact same thing",
                "HTTPS handles authorization automatically"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Identity"
        },
        {
            q: "Explain Symmetric vs Asymmetric Encryption.",
            a: "Symmetric encryption (AES) uses one shared secret key to encrypt and decrypt (very fast, used for bulk data). Asymmetric encryption (RSA/ECC) uses a public/private key pair (used for key exchange, TLS handshakes, and digital signatures).",
            options: [
                "Asymmetric encryption uses the exact same single key for both sides",
                "Symmetric uses one shared key (fast); Asymmetric uses public/private key pairs (key exchange & signatures)",
                "Hashing like SHA-256 is reversible symmetric encryption",
                "AES cannot encrypt files"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Cryptography"
        },
        {
            q: "What is Phishing and how does MFA (Multi-Factor Authentication) mitigate credential theft?",
            a: "Phishing tricks users into revealing credentials via fake emails/sites. MFA requires a second independent factor (authenticator app, hardware key/FIDO2), blocking attackers even if a password leaks.",
            options: [
                "Using the same password across all sites prevents phishing",
                "MFA adds an extra verification factor (OTP/security key) so stolen passwords alone cannot grant access",
                "Phishing only affects offline computers",
                "MFA disables HTTPS"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Threats"
        }
    ],

    "Graphic Design": [
        {
            q: "What is the difference between RGB and CMYK color modes?",
            a: "RGB (Red, Green, Blue) is an additive light model used for digital screens/web. CMYK (Cyan, Magenta, Yellow, Key/Black) is a subtractive ink model used for physical printing (brochures, packaging, banners).",
            options: [
                "CMYK is for mobile screens; RGB is for offset printing",
                "RGB is additive for digital screens; CMYK is subtractive for print media",
                "Both produce identical neon colors on paper",
                "RGB only supports black and white"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Color Theory"
        },
        {
            q: "What is the difference between Vector (Illustrator/CorelDRAW) and Raster (Photoshop) graphics?",
            a: "Raster images (JPEG, PNG, PSD) are pixel-based and lose sharpness when scaled up too far—best for photo editing. Vector graphics (SVG, AI, CDR, EPS) use mathematical paths and scale infinitely without losing quality—best for logos and typography.",
            options: [
                "Raster graphics scale infinitely without pixelation",
                "Raster is pixel-based (photos); Vector is math-path based and infinitely scalable (logos/icons)",
                "Illustrator only edits raster photos",
                "PNG is a vector format"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Formats & Tools"
        },
        {
            q: "What DPI/PPI should you use for Web vs Print designs, and what is Bleed?",
            a: "Use 72–96 PPI (or @2x export) for screens/web, and 300 DPI for crisp print output. Bleed (typically 3mm or 0.125 in) extends artwork past the trim edge so no white slivers appear after cutting.",
            options: [
                "Print requires 72 DPI and zero bleed",
                "Web uses 72–96 PPI; Print requires 300 DPI plus ~3mm bleed past trim lines",
                "Bleed shrinks the canvas inside margins",
                "DPI only applies to audio files"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Print & Export"
        },
        {
            q: "In Photoshop, what is the difference between Masking and Erasing, and Smart Objects?",
            a: "Layer Masks hide/reveal pixels non-destructively (editable anytime with black/white brushes), whereas the Eraser permanently deletes pixels. Smart Objects preserve original image data so resizing or applying Smart Filters remains non-destructive.",
            options: [
                "Erasing is non-destructive while Layer Masks delete pixels permanently",
                "Layer Masks and Smart Objects allow non-destructive editing without permanently destroying original pixels",
                "Smart Objects lower image resolution every time you resize",
                "Photoshop does not support layers"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Photoshop"
        },
        {
            q: "Explain Kerning, Tracking, Leading, and Visual Hierarchy in Typography.",
            a: "Kerning adjusts space between two specific letters; Tracking adjusts overall letter spacing across a word/block; Leading is vertical line spacing. Visual Hierarchy uses size, weight, contrast, and spacing to guide the viewer's eye first to key info.",
            options: [
                "Leading adjusts space between two letters; Kerning adjusts line height",
                "Kerning = pair spacing, Tracking = uniform character spacing, Leading = line spacing",
                "Visual Hierarchy means making every line the exact same font size",
                "Tracking only applies to video timelines"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Typography"
        }
    ],

    "Video Editing": [
        {
            q: "What is the difference between Frame Rate (24fps, 30fps, 60fps) and when do you use each?",
            a: "24fps gives a cinematic film look; 30fps is standard for YouTube/broadcast/tutorials; 60fps+ captures smooth motion for sports/gaming or allows clean 2x slow-motion when conformed to a 24/30fps timeline.",
            options: [
                "24fps is used for 4x slow motion on a 60fps timeline",
                "24fps is cinematic, 30fps is standard web/broadcast, 60fps+ gives smooth motion or slow-motion flexibility",
                "Higher fps lowers file size automatically",
                "Frame rate controls audio volume"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Video Basics"
        },
        {
            q: "What is an L-Cut vs a J-Cut in editing (Premiere Pro / DaVinci Resolve)?",
            a: "In a J-Cut, the *audio* of the next clip starts before its video appears (shaped like a J on the timeline). In an L-Cut, the *audio* of the current clip continues playing over the next video clip—making transitions feel natural and seamless.",
            options: [
                "Both cut the video and audio at the exact same frame",
                "J-Cut brings next audio in early; L-Cut carries current audio over the next video cut",
                "L-Cut deletes all background music",
                "They are export file formats"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Editing Techniques"
        },
        {
            q: "What is the difference between Color Correction and Color Grading?",
            a: "Color Correction fixes technical issues first (exposure, white balance, skin tones, matching cameras) so footage looks natural. Color Grading applies a creative mood or stylistic look (teal & orange, film LUTs) afterward.",
            options: [
                "Color Grading comes before fixing exposure or white balance",
                "Color Correction balances technical exposure/white balance; Color Grading applies creative style/mood",
                "They are identical steps",
                "Color Correction only works in black and white"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Color"
        },
        {
            q: "Why use Proxy Workflows when editing 4K/8K footage?",
            a: "Proxies are lightweight, edit-friendly lower-resolution copies (e.g., ProRes Proxy / DNxHR) linked to high-res originals so timelines scrub smoothly on mid-range hardware, while final export automatically renders from the full-quality original media.",
            options: [
                "Proxies permanently lower the final exported video quality",
                "Proxies let you edit smoothly on lighter copies while exporting at full original resolution",
                "Proxies replace audio tracks with silence",
                "Proxies only work for still images"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Workflow"
        },
        {
            q: "In After Effects / Premiere Pro, what are Keyframes and Easing (Easy Ease)?",
            a: "Keyframes mark property values (position, scale, opacity) at specific timestamps to create animation. Easing (`Easy Ease` / Bezier velocity curves) smooths acceleration and deceleration instead of robotic linear movement.",
            options: [
                "Keyframes lock layers so they cannot move",
                "Keyframes store property values over time; Easing creates smooth natural acceleration curves",
                "Easy Ease lowers video resolution",
                "Keyframes only work on audio gain"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Motion Graphics"
        }
    ],

    "UI/UX Design": [
        {
            q: "What is the difference between UI (User Interface) and UX (User Experience) Design?",
            a: "UX focuses on the end-to-end user journey, research, information architecture, and usability (solving user problems smoothly). UI focuses on visual presentation, layout, typography, colors, and interactive components.",
            options: [
                "UI is only backend SQL; UX is only Photoshop",
                "UX designs the overall usability and user journey; UI designs the visual interface and interactive elements",
                "UX ignores user research",
                "UI and UX never collaborate"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Fundamentals"
        },
        {
            q: "Explain Wireframe vs Mockup vs Prototype.",
            a: "Wireframes are low-fidelity structural blueprints focusing on layout/hierarchy. Mockups are static high-fidelity visual designs with colors/typography. Prototypes are interactive clickable flows used for usability testing and developer handoff.",
            options: [
                "Wireframes are fully coded production apps",
                "Wireframe = low-fi structure, Mockup = high-fi visual static design, Prototype = interactive clickable flow",
                "Prototypes contain no interactive links",
                "Mockups come before discovering user requirements"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Process"
        },
        {
            q: "What is Auto Layout and Components/Variants in Figma?",
            a: "Auto Layout creates responsive frames that automatically resize, pad, and align as content changes (like CSS Flexbox). Components & Variants allow reusable UI elements (buttons, inputs with hover/disabled states) updated globally from one master.",
            options: [
                "Auto Layout flattens designs into static JPEGs",
                "Auto Layout builds responsive spacing/alignment; Components & Variants provide reusable consistent UI states",
                "Components duplicate changes randomly without linking",
                "Figma only supports print flyers"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Figma"
        },
        {
            q: "What is Accessibility (WCAG) in UI Design (Contrast, Focus States, Touch Targets)?",
            a: "Designing so everyone—including users with visual, motor, or cognitive impairments—can use the product: minimum 4.5:1 text contrast (WCAG AA), clear keyboard focus indicators, readable font sizes, and >=44x44px mobile touch targets.",
            options: [
                "Using light-gray text on white background for aesthetics",
                "Ensuring >=4.5:1 contrast, visible focus states, clear labels, and >=44px touch targets",
                "Relying solely on color without icons/text for errors",
                "Hiding keyboard focus outlines completely"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Accessibility"
        }
    ],

    "Digital Marketing": [
        {
            q: "What is the difference between On-Page SEO, Off-Page SEO, and Technical SEO?",
            a: "On-Page SEO optimizes content, headings, title tags, meta descriptions, and internal links. Off-Page SEO builds external authority (quality backlinks, brand mentions). Technical SEO improves crawlability, speed (Core Web Vitals), mobile UX, and sitemaps.",
            options: [
                "Off-Page SEO means changing H1 tags on your own website",
                "On-Page optimizes content/tags, Off-Page builds backlinks/authority, Technical optimizes speed/crawling",
                "Technical SEO means buying social media followers",
                "SEO results appear instantly like paid ads"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "SEO"
        },
        {
            q: "Explain CPC, CTR, CPA, and ROAS in Performance Marketing (Google/Meta Ads).",
            a: "CPC = Cost Per Click; CTR = Click-Through Rate (Clicks / Impressions); CPA = Cost Per Acquisition/Conversion; ROAS = Return On Ad Spend (Revenue generated / Ad spend).",
            options: [
                "CTR measures server uptime",
                "CPC = cost per click, CTR = clicks/impressions, CPA = cost per conversion, ROAS = revenue/ad spend",
                "High CPC always means higher profit",
                "ROAS ignores ad revenue"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Paid Ads"
        },
        {
            q: "What is the Marketing Funnel (TOFU, MOFU, BOFU)?",
            a: "TOFU (Top of Funnel) builds awareness (reels, blogs, educational content); MOFU (Middle) nurtures consideration (case studies, webinars, lead magnets); BOFU (Bottom) drives conversion (demos, discounts, retargeting ads).",
            options: [
                "Showing hard-sell discount popups to cold audiences who never heard of your brand",
                "Guiding audiences from Awareness (TOFU) -> Consideration (MOFU) -> Conversion (BOFU)",
                "A tool for cropping Instagram images",
                "Deleting email subscribers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Strategy"
        },
        {
            q: "What is A/B Testing in Digital Marketing and Landing Pages?",
            a: "Running a controlled split test comparing two versions (A vs B) changing *one* element at a time (headline, CTA, ad creative) to measure statistically significant improvements in CTR or conversion rate.",
            options: [
                "Changing 10 things at once without tracking metrics",
                "Comparing two variants changing one variable at a time to measure conversion lift",
                "Deleting Google Analytics",
                "Posting only on weekends"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Analytics"
        }
    ],

    "Tally": [
        {
            q: "What are the main Accounting Vouchers in Tally Prime (F4 to F9)?",
            a: "F4 = Contra (Cash/Bank transfers), F5 = Payment, F6 = Receipt, F7 = Journal (adjustments/non-cash), F8 = Sales, F9 = Purchase. Credit Note is Alt+F6 and Debit Note is Alt+F5 in Tally Prime.",
            options: [
                "F8 is Purchase and F9 is Contra",
                "F4 Contra, F5 Payment, F6 Receipt, F7 Journal, F8 Sales, F9 Purchase",
                "F5 is used for Sales Invoices",
                "Journal voucher is only for cash deposits"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Vouchers"
        },
        {
            q: "How does GST (CGST, SGST, IGST) work in Tally Prime?",
            a: "Intra-state sales (within the same state) split tax equally into CGST + SGST/UTGST. Inter-state sales (different states) charge IGST. Enable GST under F11 Features, configure HSN/SAC and tax rates on stock items/ledgers, and verify GSTR-1 / GSTR-3B reports.",
            options: [
                "Intra-state transactions charge IGST",
                "Intra-state uses CGST + SGST; Inter-state uses IGST, configured via F11 GST & HSN/SAC",
                "Tally cannot generate GSTR-1 or GSTR-3B",
                "CGST and IGST are always charged together on the same line item"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "GST"
        },
        {
            q: "What is the Golden Rules of Accounting applied in Tally ledgers?",
            a: "Personal A/c: Debit the receiver, Credit the giver. Real A/c: Debit what comes in, Credit what goes out. Nominal A/c: Debit all expenses & losses, Credit all incomes & gains.",
            options: [
                "Credit all expenses and debit all incomes",
                "Personal (Dr Receiver/Cr Giver), Real (Dr Comes in/Cr Goes out), Nominal (Dr Expenses/Cr Incomes)",
                "All assets have a credit balance",
                "Sales ledger goes under Purchase Accounts"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Accounting Basics"
        },
        {
            q: "What is Bank Reconciliation (BRS) in Tally Prime and why is it needed?",
            a: "BRS matches your Tally Bank Ledger against the actual Bank Statement by entering bank realization/clearance dates for cheques/NEFT, identifying unpresented cheques, bank charges, or unrecorded deposits.",
            options: [
                "Deleting all bank entries at year end",
                "Matching Tally bank book dates with bank statement clearance dates to reconcile balances",
                "Changing cash ledger into fixed assets",
                "Generating GST e-way bills"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Banking"
        },
        {
            q: "What is the difference between Cost Centres, Godowns, and Stock Groups in Tally?",
            a: "Stock Groups categorize inventory items (e.g., Laptops, Printers); Godowns track physical warehouse locations; Cost Centres allocate expenses/revenues to specific departments, branches, or projects.",
            options: [
                "Godowns track employee salaries",
                "Stock Groups classify items, Godowns track physical storage locations, Cost Centres track department/project costs",
                "Cost Centres replace GST ledgers",
                "Stock Groups cannot hold stock items"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Inventory & Costing"
        }
    ],

    "Busy": [
        {
            q: "How do you configure GST and E-Invoice / E-Way Bill in Busy Accounting Software?",
            a: "Under Administration -> Configuration -> Features/Options -> GST/VAT, set GSTIN, State, and Regular/Composition type; enable E-Way Bill / E-Invoice credentials so Busy validates HSN codes and generates JSON/IRN directly from Sales vouchers.",
            options: [
                "Busy does not support GST billing or E-Way Bills",
                "Configure GSTIN & features under Administration -> Configuration -> GST, then enter HSN on items for GST/E-Way generation",
                "Enter GSTIN inside the company phone number field",
                "E-Way bills must be handwritten outside Busy"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "GST & E-Way Bill"
        },
        {
            q: "What are Account Groups and Bill-by-Bill Maintenance in Busy?",
            a: "Account Groups classify ledgers (Sundry Debtors, Sundry Creditors, Bank Accounts) into Trial Balance/P&L/Balance Sheet. Bill-by-Bill tracks pending invoice references (`New Ref`, `Adjust Ref`) for accurate party ageing and overdue reminders.",
            options: [
                "Bill-by-Bill deletes old customer invoices",
                "Account Groups organize financial statements; Bill-by-Bill tracks invoice-wise receivables/payables & ageing",
                "Sundry Debtors go under Expenses",
                "Trial Balance only shows stock quantities"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Accounting"
        },
        {
            q: "How do Material Centres and Voucher Series work in Busy?",
            a: "Material Centres represent warehouses/godowns/branches for stock tracking and stock transfers. Voucher Series let you maintain separate invoice numbering/formats (e.g., Retail, Wholesale, Tax Invoice) under one company.",
            options: [
                "Material Centres track bank interest",
                "Material Centres manage multi-location stock/godowns; Voucher Series separate billing prefixes/formats",
                "You can only have one invoice number format per company",
                "Voucher Series are used for backups"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Inventory & Billing"
        },
        {
            q: "What is the purpose of Data Backup, Restore, and User Rights in Busy?",
            a: "Regular Backup (`Company -> Backup Data`) protects against system crashes/corruption; User Rights restrict staff from deleting/modifying locked financial vouchers or viewing sensitive profit reports.",
            options: [
                "Every cashier should have full SuperUser delete permissions",
                "Backup protects accounting data from loss; User Rights enforce audit control and prevent unauthorized edits",
                "Restore erases Windows OS",
                "Busy stores backups only in browser cookies"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Administration"
        }
    ],

    "MS Office & Excel": [
        {
            q: "What is the difference between `VLOOKUP`, `INDEX/MATCH`, and `XLOOKUP` in Excel?",
            a: "`VLOOKUP` searches only the leftmost column and breaks if columns shift. `INDEX/MATCH` looks up in any direction flexibly. `XLOOKUP` (modern Excel) replaces both—searching left/right, defaulting to exact match, and handling missing values cleanly.",
            options: [
                "VLOOKUP can look up columns to the left of the lookup column",
                "VLOOKUP searches left-to-right only; XLOOKUP/INDEX-MATCH look up any direction with exact-match safety",
                "XLOOKUP only works for numbers, not text",
                "VLOOKUP automatically updates column index numbers when columns are inserted"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Excel Formulas"
        },
        {
            q: "What are Pivot Tables in Excel and why are they so valuable in interviews?",
            a: "Pivot Tables summarize thousands of raw rows interactively without writing complex formulas—allowing drag-and-drop grouping by date/category, sums, counts, percentages, and Slicers for quick management dashboards.",
            options: [
                "Pivot Tables permanently delete duplicate source rows",
                "Pivot Tables dynamically aggregate, group, and slice large datasets without modifying source data",
                "Pivot Tables only work on 10 rows",
                "Pivot Tables are used for spell checking"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Excel Analysis"
        },
        {
            q: "What is the difference between Relative (`A1`), Absolute (`$A$1`), and Mixed (`$A1` / `A$1`) cell references?",
            a: "Relative references shift when copied across cells. Absolute (`$A$1`) locks both column and row (e.g., fixed tax rate cell). Mixed locks either the column (`$A1`) or the row (`A$1`). Toggle with `F4`.",
            options: [
                "$A$1 shifts both row and column when dragged",
                "A1 shifts when copied; $A$1 locks row & column; $A1/A$1 lock one axis",
                "$ adds currency formatting to formulas",
                "Mixed references cause #REF! errors"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Excel Core"
        },
        {
            q: "Explain `SUMIFS`, `COUNTIFS`, and `IF` with nested/AND/OR conditions in Excel.",
            a: "`SUMIFS(sum_range, criteria_range1, criteria1, ...)` and `COUNTIFS` aggregate rows matching multiple conditions simultaneously (e.g., Region='West' AND Month='Jan'). `IF(condition, true_val, false_val)` evaluates conditional outputs.",
            options: [
                "SUMIFS only accepts a single condition",
                "SUMIFS/COUNTIFS apply multiple AND criteria across ranges; IF branches on logical tests",
                "COUNTIFS adds text strings together",
                "IF cannot compare dates or numbers"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Excel Formulas"
        }
    ],

    "Django": [
        {
            q: "Explain Django's MVT (Model-View-Template) architecture vs MVC.",
            a: "Model defines database schema via Django ORM; Template handles presentation (HTML/DTL); View contains business logic and acts like the Controller in MVC, while Django's URLconf handles routing.",
            options: [
                "Django Views are raw HTML files with no Python logic",
                "Model = ORM data, View = request/business logic (like MVC Controller), Template = HTML presentation",
                "Django has no built-in URL router",
                "MVT forbids using relational databases"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Architecture"
        },
        {
            q: "How do `select_related` and `prefetch_related` optimize Django ORM queries?",
            a: "They prevent N+1 query bottlenecks: `select_related` performs a SQL `JOIN` for single-valued `ForeignKey`/`OneToOne` relations, while `prefetch_related` runs a separate batch query and joins in Python for `ManyToMany` or reverse `ForeignKey` relations.",
            options: [
                "Both execute 100 extra queries inside loops",
                "select_related uses SQL JOIN (FK/OneToOne); prefetch_related batches separate queries (M2M/reverse FK)",
                "prefetch_related disables caching",
                "select_related only works with MongoDB"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Django ORM"
        },
        {
            q: "What are Django Migrations (`makemigrations` vs `migrate`)?",
            a: "`makemigrations` inspects model changes in `models.py` and generates migration files; `migrate` executes those migration files against the database to apply or roll back schema changes.",
            options: [
                "makemigrations alters the database immediately without creating files",
                "makemigrations creates migration scripts from model changes; migrate applies them to the database",
                "migrate deletes models.py",
                "Migrations only work for static CSS"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Migrations"
        },
        {
            q: "How do Serializers and ViewSets work in Django REST Framework (DRF)?",
            a: "Serializers convert complex QuerySets/model instances to/from JSON and validate incoming payloads. ViewSets bundle CRUD actions (`list`, `create`, `retrieve`, `update`, `destroy`) cleanly with DRF Routers.",
            options: [
                "Serializers only render HTML forms",
                "Serializers validate and convert models to/from JSON; ViewSets group CRUD endpoints with Routers",
                "DRF requires writing separate raw sockets",
                "ViewSets disable authentication"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "DRF"
        }
    ],

    ".NET": [
        {
            q: "What is the CLR (Common Language Runtime) and Managed Code in .NET?",
            a: "The CLR is .NET's execution engine providing JIT compilation of IL bytecode, automatic Garbage Collection, type safety, exception handling, and cross-language interoperability (C#, F#, VB.NET).",
            options: [
                "CLR is a CSS preprocessor",
                "CLR executes IL bytecode with JIT compilation, Garbage Collection, and type/memory safety",
                "Managed code requires manual free() calls",
                ".NET Core only runs on Windows XP"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Core .NET"
        },
        {
            q: "Explain Dependency Injection lifetimes in ASP.NET Core (`Transient`, `Scoped`, `Singleton`).",
            a: "`Transient` creates a new instance every time requested; `Scoped` creates one instance per HTTP request (ideal for `DbContext`); `Singleton` creates a single shared instance for the entire application lifetime.",
            options: [
                "Singleton creates a fresh instance on every method call",
                "Transient = per resolution, Scoped = per HTTP request, Singleton = once per app lifetime",
                "DbContext should always be registered as Singleton",
                "ASP.NET Core does not support built-in DI"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "ASP.NET Core"
        },
        {
            q: "What is the difference between `IEnumerable<T>` and `IQueryable<T>` in LINQ / Entity Framework?",
            a: "`IEnumerable<T>` executes filters in memory (LINQ-to-Objects) after pulling rows from DB. `IQueryable<T>` builds an expression tree translated into SQL so filtering/sorting/paging happen directly in the database.",
            options: [
                "IEnumerable translates filters into SQL WHERE clauses on the server",
                "IQueryable translates expression trees into database SQL queries; IEnumerable filters in client memory",
                "IQueryable loads the entire table before filtering",
                "They behave identically in Entity Framework"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "LINQ & EF"
        },
        {
            q: "What is the difference between `async`/`await` (`Task`) and blocking `.Result` / `.Wait()` in .NET?",
            a: "`await` frees the thread-pool thread back to handle other requests while awaiting I/O. Calling `.Result` or `.Wait()` blocks the thread, hurting scalability and risking deadlocks in synchronization contexts.",
            options: [
                "Calling .Result is faster and safer than await",
                "await releases the thread during I/O; .Result/.Wait() block threads and can cause deadlocks",
                "Task runs synchronously on the UI thread",
                "async/await cannot be used in Web APIs"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Async .NET"
        }
    ],

    "DBMS": [
        {
            q: "What is the difference between a Primary Key, Unique Key, Candidate Key, and Foreign Key?",
            a: "Candidate Keys uniquely identify rows; one is chosen as Primary Key (unique + NOT NULL). Unique Key enforces uniqueness while typically allowing NULL. Foreign Key references a Primary/Unique Key in another table to enforce referential integrity.",
            options: [
                "Primary Key allows multiple NULL values",
                "Primary Key = unique & NOT NULL; Unique allows NULL; Foreign Key links tables for referential integrity",
                "Foreign Key must always be unique in the child table",
                "A table can have three Primary Keys simultaneously"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Keys & Schema"
        },
        {
            q: "Explain Database Normalization (1NF, 2NF, 3NF, BCNF) and when Denormalization makes sense.",
            a: "Normalization removes redundancy and insert/update/delete anomalies (1NF atomic values, 2NF full PK dependency, 3NF no transitive non-key dependency, BCNF every determinant is a candidate key). Controlled denormalization optimizes heavy read/analytics queries.",
            options: [
                "Normalization duplicates all columns across every table",
                "Normalization eliminates redundancy/anomalies up to BCNF; selective denormalization speeds read-heavy reporting",
                "3NF allows transitive dependencies between non-key columns",
                "Denormalization is mandatory for OLTP writes"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Normalization"
        },
        {
            q: "What are Transaction Isolation Levels and anomalies (Dirty Read, Non-Repeatable Read, Phantom Read)?",
            a: "Read Uncommitted allows Dirty Reads; Read Committed prevents dirty reads; Repeatable Read prevents non-repeatable reads; Serializable prevents Phantom Reads (highest isolation, lowest concurrency). MVCC helps balance concurrency and consistency.",
            options: [
                "Read Uncommitted prevents all concurrency anomalies",
                "Levels trade concurrency for safety: Read Committed -> Repeatable Read -> Serializable prevents Dirty, Non-Repeatable, and Phantom reads",
                "Phantom Read happens when a server loses power",
                "Serializable allows dirty reads"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Transactions"
        },
        {
            q: "What is the difference between B-Tree Indexing and Hash Indexing in DBMS?",
            a: "B-Tree (or B+ Tree) indexes keep keys sorted, supporting both equality (`=`) and range queries (`<`, `>`, `BETWEEN`, `ORDER BY`). Hash indexes support ultra-fast O(1) exact equality lookups only, not range scans.",
            options: [
                "Hash indexes excel at BETWEEN range queries",
                "B+ Trees support equality and range queries; Hash indexes support fast equality lookups only",
                "B-Tree indexes cannot be updated",
                "Indexes slow down SELECT queries"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Indexing"
        }
    ],

    "Frontend Development": [
        {
            q: "Explain the Browser Critical Rendering Path (DOM, CSSOM, Render Tree, Layout, Paint).",
            a: "The browser parses HTML into the DOM and CSS into the CSSOM, merges visible nodes into the Render Tree, computes element geometry (Layout/Reflow), paints pixels, and composites GPU layers. Minimizing render-blocking CSS/JS speeds First Contentful Paint.",
            options: [
                "HTML parses directly into GPU pixels without CSSOM",
                "DOM + CSSOM -> Render Tree -> Layout (Reflow) -> Paint -> Composite",
                "Reflow happens before DOM construction",
                "Blocking <script> tags speed up HTML parsing"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Browser Internals"
        },
        {
            q: "What are Core Web Vitals (LCP, INP, CLS) and how do you optimize them?",
            a: "LCP (Largest Contentful Paint < 2.5s) measures loading; INP (Interaction to Next Paint < 200ms) measures responsiveness; CLS (Cumulative Layout Shift < 0.1) measures visual stability. Optimize via image sizing/lazy-loading, preloading hero assets, splitting JS, and reserving image dimensions.",
            options: [
                "CLS measures server CPU speed",
                "LCP (loading), INP (interactivity), CLS (visual stability)—improved via image dimensions, code splitting, and fast assets",
                "Adding un-sized images improves CLS",
                "Core Web Vitals only apply to backend APIs"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Web Performance"
        },
        {
            q: "How do Responsive Web Design units (`px`, `rem`, `em`, `%`, `vw/vh`, `clamp()`) differ?",
            a: "`px` is fixed; `rem` scales relative to root `<html>` font-size (great for accessibility); `em` scales relative to parent font-size; `%` and `vw/vh` size fluidly; `clamp(min, preferred, max)` creates fluid typography/spacing with safe bounds.",
            options: [
                "rem scales relative to its immediate parent element",
                "rem is relative to root html; em to parent; vw/vh to viewport; clamp() sets bounded fluid sizing",
                "px automatically scales with user browser zoom settings identically to rem",
                "Media queries only work with px"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CSS & Responsive"
        },
        {
            q: "What is Semantic HTML + ARIA and why should you prefer native elements first?",
            a: "Native elements (`<button>`, `<nav>`, `<main>`, `<label>`) provide built-in keyboard navigation, focus, and screen-reader roles automatically. Use ARIA attributes only to enhance custom widgets when native HTML cannot express the behavior.",
            options: [
                "Always use <div onclick> instead of <button>",
                "Native semantic tags provide built-in accessibility/keyboard support; add ARIA only when native elements fall short",
                "ARIA replaces all CSS",
                "Screen readers ignore <button> tags"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Accessibility"
        }
    ],

    "Fullstack Development": [
        {
            q: "Walk through what happens end-to-end when a user submits a form in a Fullstack web app.",
            a: "Client validates UX fields and sends an HTTPS `fetch`/API request (JSON + auth cookie/token); backend verifies auth/CSRF, validates payload with a schema, runs parameterized DB transactions, and returns structured JSON/status codes for the UI to update state.",
            options: [
                "Frontend connects directly to the production database using root credentials",
                "Frontend sends HTTPS request -> Backend validates auth & schema -> DB transaction -> JSON response updates UI",
                "Validation is only needed in HTML attributes",
                "Servers should always return HTTP 200 even on validation failures"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Architecture"
        },
        {
            q: "Compare Session-Cookie Authentication vs JWT Token Authentication in Fullstack apps.",
            a: "Session cookies store session IDs in an `HttpOnly`, `Secure`, `SameSite` cookie checked against Redis/DB (easy instant revocation). JWTs are stateless signed tokens verified by signature—store access tokens safely (prefer `HttpOnly` cookies over `localStorage` to mitigate XSS).",
            options: [
                "Storing long-lived JWTs in localStorage is immune to XSS",
                "Sessions allow easy server revocation via HttpOnly cookies; stateless JWTs verify signatures and work well with short expiry + refresh tokens",
                "SameSite=Strict weakens CSRF protection",
                "JWTs encrypt payloads so clients cannot decode them"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Authentication"
        },
        {
            q: "How do Pagination (Offset vs Cursor), Caching, and Rate Limiting keep fullstack APIs fast?",
            a: "Cursor pagination scales cleanly on large changing tables without `OFFSET` drift; HTTP/Redis caching serves hot reads rapidly; rate limiting protects login/API endpoints against brute-force and traffic spikes.",
            options: [
                "Return all 1,000,000 database rows in one GET request",
                "Use cursor pagination for large datasets, caching for hot reads, and rate limiting for stability/security",
                "OFFSET 500000 is O(1) in SQL",
                "Disable caching headers in production"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Scalability"
        },
        {
            q: "How do environment variables, `.env` files, and CORS differ between development and production?",
            a: "Secrets (DB URLs, API keys) live in `.env` locally (never committed to Git) and secret managers in production. CORS `Access-Control-Allow-Origin` should whitelist only trusted frontend domains rather than `*` with credentials.",
            options: [
                "Commit .env files with production passwords to public GitHub",
                "Keep secrets in env/secret managers outside Git and restrict CORS origins in production",
                "CORS Access-Control-Allow-Origin: * works with credentials: true",
                "Production apps should use localhost URLs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Deployment"
        }
    ],

    "Website Design": [
        {
            q: "What are the key principles of modern Website Design (Visual Hierarchy, Whitespace, Grid, Contrast)?",
            a: "Visual hierarchy guides attention via size/weight/color; generous whitespace improves readability and focus; consistent 12-column/CSS grids align layouts; strong color contrast ensures legibility across devices.",
            options: [
                "Fill every pixel with flashing banners and zero whitespace",
                "Use clear visual hierarchy, balanced whitespace, alignment grids, and readable contrast",
                "Use 6 different font families per section",
                "Design only for 1920px desktop monitors"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Design Principles"
        },
        {
            q: "What is Mobile-First Design and how do breakpoints work?",
            a: "Mobile-first designs and writes CSS for small screens first, progressively enhancing layout for tablets/desktops via `@media (min-width: ...)` queries—ensuring clean performance and prioritized content on mobile.",
            options: [
                "Hiding 80% of content on mobile with display: none",
                "Designing for smallest screens first and scaling layouts up with min-width media queries",
                "Forcing horizontal scrolling on phones",
                "Using fixed 1200px tables for layout"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Responsive Design"
        },
        {
            q: "How do Bootstrap / Tailwind CSS grids accelerate Website Design?",
            a: "Bootstrap offers pre-built 12-column grids and UI components; Tailwind CSS provides composable utility classes (`flex`, `grid`, `md:grid-cols-3`, `gap-6`) for rapid, custom, tree-shaken responsive styling.",
            options: [
                "Tailwind forces every site to look identical with fixed themes",
                "Bootstrap provides pre-styled components/12-col grid; Tailwind provides utility-first responsive classes",
                "Neither supports mobile responsiveness",
                "Both require writing PHP"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CSS Frameworks"
        },
        {
            q: "How do you optimize website images, SVGs, and web fonts for fast page loads?",
            a: "Use `WebP`/`AVIF` for photos, `SVG` for crisp icons/logos, `loading=\"lazy\"` on below-the-fold images, explicit `width`/`height` to prevent layout jump, and `font-display: swap` for web fonts.",
            options: [
                "Upload uncompressed 15MB BMP files for hero backgrounds",
                "Use WebP/AVIF photos, SVG icons, lazy loading, explicit dimensions, and font-display: swap",
                "Avoid setting width and height on images",
                "Load 12 external Google Font weights"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Optimization"
        }
    ],

    "Android": [
        {
            q: "Explain the Android Activity Lifecycle (`onCreate`, `onStart`, `onResume`, `onPause`, `onStop`, `onDestroy`).",
            a: "`onCreate` initializes views/state; `onStart` makes UI visible; `onResume` brings it to foreground interaction; `onPause` pauses lightweight tasks when partially obscured; `onStop` runs when hidden; `onDestroy` cleans up before termination.",
            options: [
                "onDestroy runs before onCreate",
                "onCreate -> onStart -> onResume (active) -> onPause -> onStop -> onDestroy",
                "Network calls should run directly in onCreate on the main thread",
                "Configuration changes never recreate Activities by default"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Lifecycle"
        },
        {
            q: "How do `ViewModel` and `LiveData` / `StateFlow` survive screen rotation?",
            a: "`ViewModel` is scoped to the lifecycle owner across configuration changes (like screen rotation), keeping UI data in memory so Activities/Composables don't re-fetch network data, while `StateFlow`/`LiveData` emits updates lifecycle-safely.",
            options: [
                "ViewModel is destroyed and recreated on every screen rotation",
                "ViewModel outlives configuration changes, preserving UI state with StateFlow/LiveData",
                "Store Activity Context directly inside ViewModel fields",
                "LiveData updates UI even when the Fragment is destroyed"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Jetpack & MVVM"
        },
        {
            q: "What is Jetpack Compose vs XML Views, and how do Kotlin Coroutines help?",
            a: "Jetpack Compose is Android's modern declarative UI toolkit in Kotlin (replaces XML boilerplate with `@Composable` functions). Kotlin Coroutines (`viewModelScope.launch`, `Dispatchers.IO`) handle async API/Room DB calls cleanly off the main UI thread.",
            options: [
                "Jetpack Compose requires writing separate XML layout files for every button",
                "Compose builds declarative Kotlin UIs; Coroutines run async I/O cleanly off the main thread",
                "Dispatchers.Main should run heavy SQLite migrations",
                "Coroutines block the UI thread like Thread.sleep"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Modern Android"
        },
        {
            q: "What is `RecyclerView` (ViewHolder pattern) vs `LazyColumn` in Android?",
            a: "`RecyclerView` recycles off-screen item views via `ViewHolder` and `DiffUtil` to scroll thousands of items smoothly without inflating new views per row. In Jetpack Compose, `LazyColumn` composes only visible items lazily.",
            options: [
                "ScrollView with 5,000 LinearLayout rows is faster than RecyclerView",
                "RecyclerView reuses ViewHolders with DiffUtil; Compose LazyColumn renders visible items lazily",
                "RecyclerView loads all 10,000 bitmaps at full resolution simultaneously",
                "LazyColumn requires XML adapters"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "UI Lists"
        }
    ],

    "iOS": [
        {
            q: "How does ARC (Automatic Reference Counting) manage memory in Swift, and what causes retain cycles?",
            a: "ARC tracks strong references to class instances and deallocates them when count reaches zero. A retain cycle occurs when two objects hold `strong` references to each other (or closures capture `self` strongly)—fix with `weak` or `unowned` references.",
            options: [
                "Swift uses a periodic Java-style garbage collector",
                "ARC frees instances when strong reference counts hit 0; break retain cycles using `weak` or `unowned`",
                "Structs suffer from retain cycles just like classes",
                "`weak` variables can never be optional"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Memory & Swift"
        },
        {
            q: "What is the difference between `struct` (Value Type) and `class` (Reference Type) in Swift?",
            a: "`struct` is a value type (copied on assignment, stack-friendly, thread-safe, used for SwiftUI Views and models). `class` is a reference type (shared pointer, supports inheritance and deinit, managed by ARC).",
            options: [
                "Structs support class inheritance and ARC retain cycles",
                "Structs are copied value types (favored in Swift/SwiftUI); Classes are reference types supporting inheritance",
                "Classes cannot have methods",
                "SwiftUI Views must always be classes"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Swift Core"
        },
        {
            q: "Explain Optionals (`?`, `!`, `if let`, `guard let`, `??`) in Swift.",
            a: "Optionals safely model values that may be `nil`. Prefer safe unwrapping with `if let`, early-exit `guard let`, or nil-coalescing `??`; avoid force-unwrapping (`!`) unless guaranteed non-nil to prevent runtime crashes.",
            options: [
                "Force-unwrapping (!) is safest for API responses",
                "Optionals represent possible nil; unwrap safely with if let, guard let, or ?? instead of !",
                "guard let continues running if the optional is nil",
                "Swift does not allow nil values"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Swift Core"
        },
        {
            q: "How does SwiftUI's `@State`, `@Binding`, and `@Observable` / `@StateObject` work?",
            a: "`@State` owns local value state inside a View; `@Binding` shares two-way read/write access with a child View; `@StateObject`/`@Observable` manages reference-type model state driving declarative UI re-renders automatically.",
            options: [
                "@Binding creates an independent copy disconnected from parent state",
                "@State owns local view state, @Binding shares two-way parent state, @StateObject/@Observable tracks model objects",
                "SwiftUI requires manual reloadData() calls for every text label",
                "UIKit is strictly required to run any SwiftUI app"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "SwiftUI"
        }
    ],

    "Cordova": [
        {
            q: "How does Apache Cordova run web apps as native mobile apps?",
            a: "Cordova packages HTML, CSS, and JavaScript inside a native app shell (`WebView`) and exposes native device hardware (Camera, GPS, FileSystem, Push) via a JavaScript-to-Native plugin bridge (`cordova.exec`).",
            options: [
                "Cordova compiles JavaScript directly into Swift assembly",
                "Cordova wraps HTML/CSS/JS in a native WebView and accesses hardware via a native plugin bridge",
                "Cordova apps cannot run offline",
                "Cordova only supports Windows desktop"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Architecture"
        },
        {
            q: "Why is the `deviceready` event critical in Apache Cordova?",
            a: "Native Cordova plugins are unavailable until the native bridge finishes initializing. Listening for `document.addEventListener('deviceready', ...)` ensures plugin calls (Camera, Geolocation, SQLite) don't fail on startup.",
            options: [
                "It fires before HTML starts loading",
                "It signals that Cordova's native plugin bridge has initialized and plugins are safe to call",
                "It closes the mobile app",
                "It compiles config.xml"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Lifecycle"
        },
        {
            q: "What is `config.xml` used for in a Cordova project?",
            a: "`config.xml` is the central manifest configuring app ID, name, version, splash screens/icons, whitelist/access rules (`<access origin>`), platform preferences, and declared plugins.",
            options: [
                "Storing user passwords in plain text",
                "Configuring app metadata, permissions, platform preferences, icons, and access rules",
                "Writing CSS stylesheets",
                "Replacing JavaScript event handlers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Configuration"
        },
        {
            q: "How do you debug performance and CORS/CSP issues in Cordova hybrid apps?",
            a: "Use Chrome Remote Inspector (`chrome://inspect`) for Android WebView and Safari Web Inspector for iOS; configure `<meta http-equiv=\"Content-Security-Policy\">` and keep heavy DOM updates or animations GPU-accelerated.",
            options: [
                "Hybrid WebViews cannot be inspected with DevTools",
                "Use Chrome/Safari remote WebView DevTools, proper CSP headers, and GPU-friendly CSS transforms",
                "Disable Content-Security-Policy completely",
                "Load external unverified HTTP scripts in production"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Debugging"
        }
    ],

    "Data Analytics": [
        {
            q: "Walk through the end-to-end Data Analytics lifecycle (Collection -> Cleaning -> EDA -> Visualization -> Decision).",
            a: "Define business KPIs, gather raw data (SQL/CSV/APIs), clean missing values/duplicates/outliers, perform Exploratory Data Analysis (Pandas/SQL), build interactive dashboards (Power BI/Tableau), and communicate actionable insights.",
            options: [
                "Build charts immediately on uncleaned duplicate raw data",
                "Define KPIs -> collect -> clean/transform -> explore (EDA) -> visualize dashboards & share insights",
                "Delete all rows with any optional column",
                "Ignore stakeholder business questions"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Process"
        },
        {
            q: "In Power BI / Tableau, what is a Star Schema (Fact vs Dimension tables) and why prefer it?",
            a: "A Star Schema places measurable events/metrics (Sales Amount, Quantity) in a central Fact table linked to descriptive Dimension tables (Date, Customer, Product)—making DAX/aggregations faster and simpler than flat mega-tables or tangled snowflakes.",
            options: [
                "Fact tables store only customer addresses",
                "Star Schema separates numeric metrics (Fact) from descriptive attributes (Dimensions) for fast, clean BI modeling",
                "All tables should be unconnected",
                "Power BI forbids relationships between tables"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "BI Modeling"
        },
        {
            q: "In Power BI DAX, what is the difference between a Calculated Column and a Measure?",
            a: "Calculated Columns compute row-by-row during data refresh and consume RAM/storage. Measures compute dynamically at query time based on filter context (slicers, visuals)—prefer Measures for KPIs like Total Revenue or YoY Growth%.",
            options: [
                "Measures are precomputed statically during refresh and ignore slicers",
                "Calculated Columns evaluate per row and use memory; Measures evaluate dynamically on filter context",
                "Calculated Columns respond dynamically to every report slicer",
                "Measures cannot use SUM or DIVIDE"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Power BI & DAX"
        },
        {
            q: "How do `Mean`, `Median`, and `Standard Deviation` help detect skewed data or outliers?",
            a: "When extreme outliers exist (e.g., billionaire income in a city sample), the Mean gets pulled heavily while the Median stays representative. Standard deviation/IQR quantifies spread so anomalies can be flagged cleanly.",
            options: [
                "Mean is completely unaffected by extreme outliers",
                "Median resists extreme skew/outliers better than Mean; Std Dev & IQR measure spread",
                "Standard Deviation is always larger than the maximum value",
                "Outliers should always be silently altered to 0"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Statistics"
        }
    ],

    "2D-3D Gaming": [
        {
            q: "Explain the Game Loop (`Update` vs `FixedUpdate` in Unity / `Tick` in Unreal) and Delta Time.",
            a: "`Update` runs once per rendered frame (use `Time.deltaTime` so movement speed is frame-rate independent). `FixedUpdate` runs on a fixed physics timestep so rigidbody forces, collisions, and gravity stay deterministic across all PCs.",
            options: [
                "Move characters without multiplying by deltaTime so 144Hz players run 2x faster",
                "Use Update + deltaTime for frame logic/input, and FixedUpdate for deterministic physics",
                "Run heavy file I/O every frame inside Update",
                "Physics should only run when FPS drops"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Game Engine Core"
        },
        {
            q: "What is Object Pooling and why is it essential in 2D/3D games?",
            a: "Repeatedly instantiating and destroying bullets, particles, or enemies triggers memory fragmentation and Garbage Collection frame stutters. Object Pooling pre-allocates reusable objects and toggles them active/inactive for smooth 60+ FPS.",
            options: [
                "Spawning and destroying 500 bullets per second with new/Destroy",
                "Pre-allocating and reusing inactive objects to eliminate runtime GC spikes and stutters",
                "Saving player high scores in SQL",
                "Increasing texture size to 8K"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Performance"
        },
        {
            q: "What is the difference between Colliders (`IsTrigger`) and Rigidbodies, and Raycasting?",
            a: "Colliders define physical shapes (`IsTrigger` detects overlap events without physical bounce); Rigidbodies apply gravity/velocity/forces; Raycasting shoots an invisible ray to detect hits (shooting, line-of-sight, mouse picking).",
            options: [
                "IsTrigger makes objects bounce violently",
                "Colliders define shape (Trigger = overlap detection), Rigidbodies simulate physics, Raycasts test line-of-sight/hits",
                "Rigidbodies are only for 2D UI text",
                "Raycasting renders shadows"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Physics"
        },
        {
            q: "How do Draw Calls, Batching, LODs (Level of Detail), and Occlusion Culling optimize 3D FPS?",
            a: "Merging materials/atlases reduces CPU draw calls (batching/instancing); LODs swap distant high-poly meshes for simpler ones; Occlusion/Frustum Culling skips rendering geometry hidden behind walls or outside the camera view.",
            options: [
                "Render every 100,000-polygon tree behind walls at full detail",
                "Reduce draw calls via batching, use simpler LODs at distance, and cull off-screen/occluded geometry",
                "Use 50 separate materials per small prop",
                "Disable mipmaps on distant textures"
            ],
            correct: 1,
            difficulty: "Hard",
            topic: "Optimization"
        }
    ],

    "2D-3D Animation": [
        {
            q: "Name key 12 Principles of Animation (Squash & Stretch, Anticipation, Follow-Through, Ease In/Out).",
            a: "Squash & Stretch conveys weight/flexibility; Anticipation prepares the viewer before an action (wind-up before jump); Ease In/Out (Slow In/Out) gives natural acceleration; Follow-Through & Overlapping Action keep hair/cloth moving naturally after stops.",
            options: [
                "Keep all motion strictly linear with zero wind-up or overlap",
                "Use Squash & Stretch, Anticipation, Ease In/Out, and Follow-Through to give weight and lifelike motion",
                "Stop every body part on the exact same frame",
                "Ignore arcs and timing"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Animation Principles"
        },
        {
            q: "What is Rigging, Weight Painting, and FK vs IK in 3D Animation (Blender/Maya)?",
            a: "Rigging builds a skeleton of bones/controls for a mesh, and Weight Painting defines how vertices deform per bone. FK (Forward Kinematics) rotates parent-to-child (great for swinging arms); IK (Inverse Kinematics) moves end-effectors like feet planted on the ground.",
            options: [
                "IK rotates shoulders to accidentally slide feet through the floor",
                "Rigging + Weight Painting drive mesh deformation; FK suits arcs/arms while IK keeps feet/hands pinned",
                "Weight Painting colors final movie textures",
                "FK and IK cannot be switched on the same rig"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Rigging"
        },
        {
            q: "Explain the Graph Editor / Dope Sheet and Bezier Tangents in Keyframe Animation.",
            a: "The Dope Sheet manages keyframe timing across tracks, while the Graph Editor displays value curves over time—adjusting Bezier handles controls acceleration, overshoot, and crisp holds.",
            options: [
                "Dope Sheet edits 3D polygon vertices",
                "Dope Sheet adjusts timing; Graph Editor refines velocity/interpolation curves via Bezier tangents",
                "Graph Editor exports audio tracks",
                "Linear curves always look most organic"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Keyframe Workflow"
        },
        {
            q: "What is Clean Topology (Quads vs N-gons) and UV Unwrapping before animating/texturing?",
            a: "Clean quad-based edge loops around joints (elbows, knees, face) deform smoothly without pinching during animation, whereas N-gons/triangles can crease. UV Unwrapping flattens 3D surface coordinates onto a 2D map so textures align cleanly.",
            options: [
                "Put dense random N-gons right on bending knees and elbows",
                "Use clean quad edge loops for smooth deformation and proper UV unwrapping for distortion-free textures",
                "UV unwrapping deletes geometry",
                "Topology never matters for rigged characters"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "3D Modeling"
        }
    ],

    "Visual Effects (VFX)": [
        {
            q: "What is Rotoscoping and Chroma Keying (Green/Blue Screen) in VFX Compositing?",
            a: "Chroma Keying removes a uniform green/blue background using color-difference mattes + spill suppression (keep lighting even and avoid green clothing). Rotoscoping manually animates Bezier masks frame-by-frame to isolate subjects when keying isn't possible.",
            options: [
                "Green screen works best when the actor wears bright green clothes",
                "Chroma Keying pulls mattes from even green/blue screens with spill suppression; Rotoscoping draws frame masks manually",
                "Rotoscoping automatically deletes camera shake",
                "Keying requires no edge feathering or spill cleanup"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Matte & Keying"
        },
        {
            q: "Explain 2D Point Tracking vs Planar Tracking (Mocha) vs 3D Camera Tracking.",
            a: "2D Tracking follows x/y position/rotation/scale of pixels; Planar Tracking tracks flat surfaces with perspective (screens, signs, walls); 3D Camera Tracking solves real camera focal length and 3D motion to place CG objects accurately into live-action footage.",
            options: [
                "2D single-point tracking solves full 3D parallax camera motion",
                "2D tracks XY points, Planar tracks perspective surfaces, 3D Camera Tracking solves 3D camera motion & parallax",
                "Planar tracking only works on spheres",
                "3D tracking skips lens distortion"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Matchmoving"
        },
        {
            q: "How do you make CG elements blend seamlessly into live-action plates (Compositing)?",
            a: "Match black levels/white points, color temperature, light direction/shadows, depth-of-field blur, motion blur, lens distortion, and add matching film grain over the final composite—never leave CG razor-sharp on grainy footage.",
            options: [
                "Leave CG objects razor-sharp with pure #000000 shadows on hazy footage",
                "Match black/white levels, lighting, shadows, depth/motion blur, lens distortion, and film grain",
                "Increase saturation to 200% on the CG layer",
                "Render without an alpha channel"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Compositing"
        },
        {
            q: "What is the difference between 2D Point Tracking, Planar Tracking, and 3D Camera Tracking in VFX?",
            a: "2D tracking tracks single XY feature points for simple stabilization/matchmove; Planar tracking tracks flat perspective surfaces (screens/signs); 3D Camera Tracking solves full scene camera motion and parallax in 3D space.",
            options: [
                "2D tracking solves full 3D camera focal length automatically",
                "2D tracks XY points, Planar tracks flat perspective planes, and 3D Camera Tracking reconstructs 3D camera parallax",
                "Planar tracking cannot handle perspective rotation",
                "3D tracking only works on still photos"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Tracking"
        }
    ],

    "AutoCAD Master": [
        {
            q: "Why are Layers, Blocks, and Xrefs essential in professional AutoCAD drafting?",
            a: "Layers organize geometry by discipline, linetype, and plot weight; Blocks reuse standard components consistently across drawings; Xrefs (External References) link shared base plans so multi-user updates sync automatically.",
            options: [
                "Draw everything on Layer 0 with exploded lines only",
                "Layers organize standards/weights, Blocks standardize reusable symbols, and Xrefs link shared reference drawings",
                "Xrefs delete original source DWG files",
                "Blocks cannot be scaled or rotated"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "CAD Organization"
        },
        {
            q: "What is the difference between Model Space and Paper Space (Layout Viewports) in AutoCAD?",
            a: "Model Space is where you draft geometry at true 1:1 full scale. Paper Space layouts arrange title blocks and scaled Viewports at exact print sheet sizes (A1/A3/A4) with independent viewport scales and layer overrides.",
            options: [
                "Always scale walls down by 1:100 directly in Model Space",
                "Draft 1:1 true scale in Model Space; compose title blocks and viewport print scales in Paper Space",
                "Paper Space cannot show 2D floor plans",
                "Viewports modify real dimensions in Model Space"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Layouts & Plotting"
        },
        {
            q: "What do OSNAP (F3) and ORTHO (F8) do in AutoCAD?",
            a: "OSNAP (Object Snap, F3) locks cursor picks accurately to exact geometry points (Endpoint, Midpoint, Center, Intersection), while ORTHO (F8) restricts cursor movement strictly to horizontal and vertical 90-degree axes.",
            options: [
                "OSNAP changes layer colors while F8 exports PDFs",
                "OSNAP snaps to exact geometric points (Endpoint/Midpoint/Center); ORTHO (F8) locks drawing to horizontal/vertical axes",
                "F8 deletes selected blocks",
                "OSNAP only works when printing PDFs"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Precision Tools"
        },
        {
            q: "What is the difference between `TRIM`/`EXTEND`, `OFFSET`, `FILLET`, and `PURGE`?",
            a: "`OFFSET` creates parallel copies at exact distances; `TRIM`/`EXTEND` cut or lengthen lines to boundaries; `FILLET` rounds/joins corners (radius 0 creates sharp corners); `PURGE` removes unused layers/blocks/styles to keep DWG files clean and fast.",
            options: [
                "PURGE deletes visible walls on active layers",
                "OFFSET parallels, TRIM/EXTEND adjust boundaries, FILLET rounds/joins corners, PURGE cleans unused definitions",
                "FILLET scales the entire drawing",
                "TRIM converts 2D lines to 3D meshes"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Modify Commands"
        }
    ],

    "Electronic Project": [
        {
            q: "What is the difference between Digital Pins, Analog (ADC) Pins, and PWM Pins on Arduino/ESP32?",
            a: "Digital pins read/write binary HIGH/LOW (5V/3.3V or 0V). Analog (ADC) pins read continuous sensor voltages (e.g., 0–1023 or 0–4095). PWM pins (`~`) simulate variable analog output (motor speed, LED dimming) via fast duty-cycle pulses.",
            options: [
                "Digital pins read 0–1023 continuous voltage levels directly",
                "Digital = HIGH/LOW, Analog ADC = continuous sensor voltage reading, PWM = duty-cycle modulated output",
                "PWM generates true high-current AC mains power",
                "Analog inputs drive DC motors directly without drivers"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Microcontrollers"
        },
        {
            q: "Why do you use Pull-Up / Pull-Down Resistors on pushbuttons and Flyback Diodes on relays/motors?",
            a: "Pull-up/pull-down resistors prevent floating input pins from reading random electrical noise when a switch is open. Flyback (freewheeling) diodes absorb inductive voltage spikes when a relay coil or DC motor switches off, protecting transistors/MCUs.",
            options: [
                "Leave button pins floating and connect motors straight to MCU pins",
                "Pull resistors prevent floating noise; flyback diodes protect MCUs from inductive back-EMF spikes",
                "Flyback diodes amplify voltage spikes",
                "Pull-up resistors make LEDs blink faster"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Circuit Design"
        },
        {
            q: "Compare `UART`, `I2C`, and `SPI` communication protocols in embedded electronics.",
            a: "UART (TX/RX, async 2-wire, point-to-point for GPS/Bluetooth/Serial); I2C (SDA/SCL, 2 wires supporting many addressed sensors slowly); SPI (MOSI/MISO/SCK/CS, 4+ wires, full-duplex high speed for displays/SD cards).",
            options: [
                "UART supports 127 addressed devices on 2 wires without extra hardware",
                "UART = point-to-point TX/RX, I2C = 2-wire addressed bus, SPI = fast 4-wire full-duplex",
                "I2C is faster than SPI for high-FPS TFT displays",
                "SPI uses only 1 wire total"
            ],
            correct: 1,
            difficulty: "Medium",
            topic: "Protocols"
        },
        {
            q: "How do you calculate a current-limiting resistor for an LED and debug hardware safely with a Multimeter?",
            a: "Use Ohm's Law: `R = (V_supply - V_LED) / I_LED` (e.g., `(5V - 2V) / 0.015A = 200Ω`, use 220Ω). Check continuity (power off!), supply rail voltage polarity, and current draw with a multimeter before powering sensitive ICs.",
            options: [
                "Connect LEDs directly to a 12V battery without a resistor",
                "Calculate R = (Vs - Vf) / If via Ohm's Law and verify continuity/rail voltages with a multimeter",
                "Test circuit continuity while AC mains power is switched ON",
                "Ignore 3.3V vs 5V logic level differences"
            ],
            correct: 1,
            difficulty: "Easy",
            topic: "Troubleshooting"
        }
    ]
};

// Case-insensitive lookup for built-in curated banks (supports aliases like "js", "py", "dsa", "node", "tally prime", etc.)
function resolveCuratedBankKey(language) {
    const raw = String(language || "").trim().toLowerCase();
    const aliases = {
        "java": "Java",
        "core java": "Java",
        "python": "Python",
        "py": "Python",
        "javascript": "JavaScript",
        "js": "JavaScript",
        "react": "React",
        "reactjs": "React",
        "react js": "React",
        "react.js": "React",
        "node": "Node.js",
        "nodejs": "Node.js",
        "node.js": "Node.js",
        "node j.s": "Node.js",
        "noje js": "Node.js",
        "sql": "SQL",
        "mysql": "SQL",
        "postgresql": "SQL",
        "c++": "C++",
        "cpp": "C++",
        "c / c++": "C++",
        "c/c++": "C++",
        "typescript": "TypeScript",
        "ts": "TypeScript",
        "html": "HTML & CSS",
        "css": "HTML & CSS",
        "html & css": "HTML & CSS",
        "html/css": "HTML & CSS",
        "dsa": "Data Structures & Algorithms",
        "data structures": "Data Structures & Algorithms",
        "data structures & algorithms": "Data Structures & Algorithms",
        "php": "PHP & Laravel",
        "laravel": "PHP & Laravel",
        "php & laravel": "PHP & Laravel",
        "ai": "AI & Machine Learning",
        "artificial intelligence": "AI & Machine Learning",
        "ml": "AI & Machine Learning",
        "machine learning": "AI & Machine Learning",
        "ai & ml": "AI & Machine Learning",
        "ai & machine learning": "AI & Machine Learning",
        "cloud": "Cloud & DevOps",
        "devops": "Cloud & DevOps",
        "aws": "Cloud & DevOps",
        "docker": "Cloud & DevOps",
        "cloud & devops": "Cloud & DevOps",
        "cyber security": "Cyber Security",
        "cybersecurity": "Cyber Security",
        "security": "Cyber Security",
        "graphic design": "Graphic Design",
        "graphics": "Graphic Design",
        "photoshop": "Graphic Design",
        "illustrator": "Graphic Design",
        "coreldraw": "Graphic Design",
        "canva": "Graphic Design",
        "video editing": "Video Editing",
        "film & video editing": "Video Editing",
        "film and video editing": "Video Editing",
        "premiere pro": "Video Editing",
        "after effects": "Video Editing",
        "davinci resolve": "Video Editing",
        "ui/ux": "UI/UX Design",
        "ui/ux design": "UI/UX Design",
        "figma": "UI/UX Design",
        "digital marketing": "Digital Marketing",
        "seo and digital marketing": "Digital Marketing",
        "seo & digital marketing": "Digital Marketing",
        "seo and digitaal marketing": "Digital Marketing",
        "seo": "Digital Marketing",
        "marketing": "Digital Marketing",
        "tally": "Tally",
        "tally with gst": "Tally",
        "tally prime": "Tally",
        "tally erp 9": "Tally",
        "busy": "Busy",
        "busy accounting": "Busy",
        "excel": "MS Office & Excel",
        "ms office": "MS Office & Excel",
        "ms office & excel": "MS Office & Excel",
        "django": "Django",
        ".net": ".NET",
        "net": ".NET",
        "net.": ".NET",
        "dotnet": ".NET",
        "asp.net": ".NET",
        "dbms": "DBMS",
        "database management system": "DBMS",
        "frontend": "Frontend Development",
        "frontend development": "Frontend Development",
        "fullstack": "Fullstack Development",
        "fullstack development": "Fullstack Development",
        "full stack development": "Fullstack Development",
        "website design": "Website Design",
        "web design": "Website Design",
        "android": "Android",
        "android development": "Android",
        "ios": "iOS",
        "swift": "iOS",
        "cordova": "Cordova",
        "apache cordova": "Cordova",
        "data analytics": "Data Analytics",
        "power bi": "Data Analytics",
        "tableau": "Data Analytics",
        "2d-3d gaming": "2D-3D Gaming",
        "gaming": "2D-3D Gaming",
        "unity": "2D-3D Gaming",
        "unreal": "2D-3D Gaming",
        "2d-3d animation": "2D-3D Animation",
        "animation": "2D-3D Animation",
        "blender": "2D-3D Animation",
        "maya": "2D-3D Animation",
        "visual effects (vfx)": "Visual Effects (VFX)",
        "visual effect (vfx)": "Visual Effects (VFX)",
        "vfx": "Visual Effects (VFX)",
        "autocad master": "AutoCAD Master",
        "autocard master": "AutoCAD Master",
        "autocad": "AutoCAD Master",
        "electronic project": "Electronic Project",
        "electronics": "Electronic Project",
        "arduino": "Electronic Project",
        "iot": "Electronic Project"
    };
    if (aliases[raw]) return aliases[raw];
    return Object.keys(CURATED_QUESTION_BANK).find(k => k.toLowerCase() === raw) || null;
}

function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function detectTopicCategory(language) {
    const l = String(language || "").toLowerCase();
    if (/(tally|busy|excel|office|gst|accounting|bookkeeping)/.test(l)) return "accounting";
    if (/(data analytics|power bi|tableau)/.test(l)) return "tech";
    if (/(graphic|photoshop|illustrator|corel|canva|video|premiere|after effects|davinci|ui\/ux|figma|animation|vfx|visual effect|autocad|autocard|website design|gaming)/.test(l)) return "creative";
    if (/(marketing|seo|ads|social media|branding)/.test(l)) return "marketing";
    return "tech";
}

// Offline Interview Practice Matrix Generator:
// Ensures students ALWAYS receive fresh, non-repeating, domain-relevant questions
// for ANY language/topic and ANY count (10, 50, 100, 200+) even without a Gemini API key.
function generateOfflineExpansionQuestions(language, neededCount, difficultyFilter, existingQuestions, seenHistory = new Set()) {
    const lang = String(language || "Programming").trim();
    const seen = new Set([
        ...existingQuestions.map(item => item.q.toLowerCase().trim()),
        ...Array.from(seenHistory).map(q => String(q).toLowerCase().trim())
    ]);
    const category = detectTopicCategory(lang);

    const dimensionsByCategory = {
        tech: [
            {
                topic: "Core Fundamentals",
                diff: "Easy",
                qTpl: (l, sc) => `In ${l}, how do type handling, scoping rules, and immutability help avoid subtle bugs in a ${sc}?`,
                aTpl: (l, sc) => `In ${l}, keeping state scoped tightly and favoring immutable data prevents unintended side effects across modules in a ${sc}.`,
                opts: (l) => [
                    `By isolating scope, validating types cleanly, and avoiding unintended shared mutations in ${l}`,
                    `By placing every variable in global scope without validation`,
                    `By disabling all compiler or runtime checks`,
                    `By duplicating logic across unrelated files`
                ],
                correct: 0
            },
            {
                topic: "Memory & Performance",
                diff: "Medium",
                qTpl: (l, sc) => `What are the main causes of memory leaks or latency spikes in a ${l} ${sc}, and how would you profile them?`,
                aTpl: (l, sc) => `In a ${sc} built with ${l}, watch for unclosed handles, retained caches, and N+1 or quadratic loops; diagnose with heap snapshots and CPU profiling.`,
                opts: (l) => [
                    `Adding arbitrary sleep timers in loops`,
                    `Using heap snapshots, CPU flamegraphs, and closing retained resources in ${l}`,
                    `Disabling memory reclamation completely`,
                    `Logging every single loop iteration to disk in production`
                ],
                correct: 1
            },
            {
                topic: "Error Handling",
                diff: "Easy",
                qTpl: (l, sc) => `How should you structure error handling, logging, and fallback recovery for a ${l} ${sc}?`,
                aTpl: (l, sc) => `Catch specific recoverable errors, validate inputs early, attach contextual correlation IDs without leaking secrets, and clean up resources reliably.`,
                opts: () => [
                    `Swallow every exception inside an empty catch block`,
                    `Use typed/specific error handling, clean resource teardown, and contextual logs without secrets`,
                    `Return HTTP 200 OK for server crashes`,
                    `Expose full internal stack traces to end users`
                ],
                correct: 1
            },
            {
                topic: "Concurrency & Async",
                diff: "Hard",
                qTpl: (l, sc) => `How do you prevent race conditions, deadlocks, and queue backlogs in a concurrent ${l} ${sc}?`,
                aTpl: (l, sc) => `Minimize shared mutable state, enforce consistent lock ordering or timeouts, bound worker queues, and use ${l}'s non-blocking async primitives.`,
                opts: (l) => [
                    `Share unsynchronized global variables across parallel workers`,
                    `Bound queues, avoid shared mutable state, and apply timeouts/safe concurrency primitives in ${l}`,
                    `Spawn unlimited threads per incoming request`,
                    `Remove all locks even during shared writes`
                ],
                correct: 1
            },
            {
                topic: "Testing & QA",
                diff: "Medium",
                qTpl: (l, sc) => `What unit, integration, and edge-case tests are essential before shipping a ${l} ${sc}?`,
                aTpl: (l, sc) => `Combine fast unit tests with mocked I/O, integration tests for real data flows, boundary/empty/malformed input checks, and automated CI runs.`,
                opts: () => [
                    `Only check the happy path manually after deployment`,
                    `Automate unit tests, boundary/edge cases, and integration tests in CI`,
                    `Skip tests whenever a release is urgent`,
                    `Test only visual fonts`
                ],
                correct: 1
            },
            {
                topic: "Data Structures",
                diff: "Medium",
                qTpl: (l, sc) => `When optimizing lookups and sorting inside a ${l} ${sc}, how do you pick between Hash Maps, Arrays, Heaps, and Trees?`,
                aTpl: (l, sc) => `Choose Arrays for indexed access, Hash Maps/Sets for O(1) lookups and deduplication, Heaps for top-K streams, and Trees for ordered range queries.`,
                opts: () => [
                    `Use nested array scans for every lookup`,
                    `Match data structure to access pattern: Hash Maps (O(1) lookup), Heaps (top-K), Trees (sorted ranges)`,
                    `Heaps support O(1) arbitrary value deletion`,
                    `Hash Maps always keep elements sorted alphabetically`
                ],
                correct: 1
            },
            {
                topic: "Security",
                diff: "Medium",
                qTpl: (l, sc) => `Which security controls must be enforced when building a production ${l} ${sc}?`,
                aTpl: (l, sc) => `Validate and sanitize untrusted input, use parameterized queries, enforce least-privilege authorization, audit packages, and keep secrets in env/vaults.`,
                opts: () => [
                    `Rely solely on browser-side validation`,
                    `Server-side validation, parameterized queries, least-privilege auth, and secret management`,
                    `Commit API keys into source control for convenience`,
                    `Skip authentication on internal endpoints`
                ],
                correct: 1
            },
            {
                topic: "System Design",
                diff: "Hard",
                qTpl: (l, sc) => `How would you scale a ${l} ${sc} cleanly when traffic grows 100x?`,
                aTpl: (l, sc) => `Keep application nodes stateless behind a load balancer, cache hot reads (Redis), index/partition databases, offload heavy jobs to queues, and track p95/p99 metrics.`,
                opts: () => [
                    `Store all sessions only in one server's RAM forever`,
                    `Stateless horizontal scaling, hot-path caching, DB indexing/replicas, and async job queues`,
                    `Delete database indexes to reduce storage`,
                    `Run heavy batch reports synchronously during login`
                ],
                correct: 1
            },
            {
                topic: "Debugging",
                diff: "Easy",
                qTpl: (l, sc) => `Walk through your debugging checklist if a ${l} ${sc} fails intermittently in production.`,
                aTpl: (l, sc) => `Inspect structured logs and correlation IDs, isolate recent commits, write a failing minimal reproduction test, then verify the fix under load.`,
                opts: () => [
                    `Restart servers blindly without reading logs`,
                    `Inspect traces/logs, isolate recent changes, reproduce with a test, and verify the minimal fix`,
                    `Clear all monitoring alerts`,
                    `Rewrite the whole codebase from scratch`
                ],
                correct: 1
            },
            {
                topic: "APIs & Resilience",
                diff: "Medium",
                qTpl: (l, sc) => `How do timeouts, retries with jitter, and idempotency protect a ${l} ${sc} during external outages?`,
                aTpl: (l, sc) => `Explicit timeouts prevent hung threads, exponential backoff with jitter prevents retry storms, and idempotency keys prevent duplicate charges or writes.`,
                opts: () => [
                    `Retry immediately in an infinite tight loop on 400 errors`,
                    `Use bounded timeouts, exponential backoff with jitter, circuit breakers, and idempotency keys`,
                    `Leave network timeouts infinite`,
                    `Ignore partial network failures`
                ],
                correct: 1
            }
        ],
        accounting: [
            {
                topic: "GST & Compliance",
                diff: "Easy",
                qTpl: (l, sc) => `In ${l}, how do you verify accurate CGST, SGST, IGST, and HSN/SAC tax calculation for a ${sc}?`,
                aTpl: (l, sc) => `Verify company state vs party GSTIN state (intra-state = CGST+SGST, inter-state = IGST), confirm HSN/SAC codes and tax slabs on items, and cross-check GSTR-1/3B summaries.`,
                opts: () => [
                    `Apply IGST on all local within-state sales`,
                    `Verify party state/GSTIN, HSN/SAC tax rates, and reconcile against GSTR-1/3B summaries`,
                    `Skip HSN codes on B2B tax invoices`,
                    `Post GST directly into Capital Account`
                ],
                correct: 1
            },
            {
                topic: "Vouchers & Entries",
                diff: "Easy",
                qTpl: (l, sc) => `Which voucher types and ledger classifications should be used when recording a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Use Sales/Purchase vouchers for trading bills, Receipt/Payment for party settlements, Contra for cash-bank transfers, and Journal for non-cash adjustments under proper groups.`,
                opts: () => [
                    `Record all sales and expenses inside Contra vouchers`,
                    `Match transactions to Sales, Purchase, Receipt, Payment, Contra, or Journal under accurate account groups`,
                    `Create every ledger under Fixed Assets`,
                    `Avoid narration and invoice reference numbers`
                ],
                correct: 1
            },
            {
                topic: "Reconciliation & Audit",
                diff: "Medium",
                qTpl: (l, sc) => `How do you audit discrepancies during month-end reconciliation for a ${sc} using ${l}?`,
                aTpl: (l, sc) => `Compare bank statements (BRS), review Trial Balance and suspense ledgers, verify bill-by-bill party outstanding, and check stock/tax mismatches before closing.`,
                opts: () => [
                    `Delete mismatched vouchers without checking`,
                    `Run Bank Reconciliation, inspect Suspense/Trial Balance, and verify bill-wise party & tax reports`,
                    `Ignore unpresented cheques`,
                    `Force-edit opening balances mid-year`
                ],
                correct: 1
            },
            {
                topic: "Inventory & Costing",
                diff: "Medium",
                qTpl: (l, sc) => `How do you track multi-godown stock movement, batches, and valuation cleanly for a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Configure warehouses/material centres, enable batch/expiry or serial tracking if needed, record stock journals for transfers, and review FIFO/Weighted Average valuation.`,
                opts: () => [
                    `Track all warehouses under one mixed bucket with no transfers`,
                    `Maintain separate godowns/material centres, stock transfer vouchers, and consistent valuation methods`,
                    `Record stock purchases as office stationery expense`,
                    `Disable unit of measurement conversions`
                ],
                correct: 1
            },
            {
                topic: "Reporting & Controls",
                diff: "Hard",
                qTpl: (l, sc) => `What data backup, user permissions, and financial reporting checks keep a ${l} ${sc} audit-ready?`,
                aTpl: (l, sc) => `Schedule daily off-site backups, restrict backdated edits/deletions with role permissions and audit logs, and validate P&L, Balance Sheet, and GST return totals.`,
                opts: () => [
                    `Give every data-entry user full delete rights with no backups`,
                    `Enforce role-based permissions, voucher locks, regular backups, and reconciled P&L/Balance Sheet`,
                    `Never lock closed financial periods`,
                    `Keep accounting files only on a temporary USB drive`
                ],
                correct: 1
            }
        ],
        creative: [
            {
                topic: "Workflow & Non-Destructive Editing",
                diff: "Easy",
                qTpl: (l, sc) => `In ${l}, how do you structure non-destructive layers, assets, or timelines for a ${sc}?`,
                aTpl: (l, sc) => `Use named folders/groups, adjustment layers, masks, smart objects/components, or proxy timelines so client revisions can be made anytime without losing original quality.`,
                opts: () => [
                    `Flatten all layers and overwrite original source files immediately`,
                    `Use organized layers, masks, smart objects/components, and non-destructive adjustments`,
                    `Leave 100 unnamed layers like 'Layer 1 copy'`,
                    `Delete raw footage before final client approval`
                ],
                correct: 1
            },
            {
                topic: "Color, Typography & Composition",
                diff: "Medium",
                qTpl: (l, sc) => `How do you apply color harmony, contrast, and visual hierarchy when creating a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Establish a clear focal point with scale and contrast, limit palette to primary/accent/neutral roles, maintain legible typography spacing, and check color profiles (RGB vs CMYK / Rec.709).`,
                opts: () => [
                    `Use 8 unrelated fonts and low-contrast neon text everywhere`,
                    `Guide attention with clear scale/contrast hierarchy, cohesive color palette, and proper color space`,
                    `Ignore safe margins and alignment grids`,
                    `Export print layouts in 72 PPI RGB`
                ],
                correct: 1
            },
            {
                topic: "Export & Delivery Standards",
                diff: "Medium",
                qTpl: (l, sc) => `Which export settings, formats, and quality checks should you apply before delivering a ${sc} from ${l}?`,
                aTpl: (l, sc) => `Match client platform specs—correct aspect ratio, resolution, bitrate/codec (H.264/ProRes) or print bleed (300 DPI CMYK PDF) / SVG/WebP—and review the final export end-to-end.`,
                opts: () => [
                    `Export without watching or inspecting the final output`,
                    `Match target aspect ratio, resolution, color space, codec/bleed specs, and QA the exported file`,
                    `Send raw 50GB project files for an Instagram story`,
                    `Stretch 16:9 content forcibly into 9:16`
                ],
                correct: 1
            },
            {
                topic: "Client Brief & Revisions",
                diff: "Easy",
                qTpl: (l, sc) => `How do you translate an ambiguous client brief into clear milestones and revisions for a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Clarify target audience, deliverables, dimensions, and moodboard references upfront; share low-fi drafts/cuts early before investing in final polish.`,
                opts: () => [
                    `Skip moodboards and guess what the client wants at the final deadline`,
                    `Confirm audience, specs, moodboards, and review early rough drafts/wireframes first`,
                    `Never save versioned backups (v1, v2, final)`,
                    `Ignore brand guidelines`
                ],
                correct: 1
            }
        ],
        marketing: [
            {
                topic: "Audience & Funnel Strategy",
                diff: "Easy",
                qTpl: (l, sc) => `In ${l}, how would you structure TOFU, MOFU, and BOFU campaigns for a ${sc}?`,
                aTpl: (l, sc) => `Attract cold audiences with value-first awareness content (TOFU), nurture intent with proof/case studies (MOFU), and convert warm leads via targeted offers and retargeting (BOFU).`,
                opts: () => [
                    `Show only identical hard-sell ads to cold and warm audiences alike`,
                    `Tailor messaging by funnel stage: Awareness (TOFU), Consideration (MOFU), Conversion/Retargeting (BOFU)`,
                    `Stop tracking conversions after clicks`,
                    `Target every country with zero audience segmentation`
                ],
                correct: 1
            },
            {
                topic: "SEO & Content Performance",
                diff: "Medium",
                qTpl: (l, sc) => `How do you research search intent, optimize pages, and measure organic growth for a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Map keywords to informational vs transactional intent, optimize titles/headings/internal links/Core Web Vitals, and monitor Search Console clicks, impressions, and conversions.`,
                opts: () => [
                    `Stuff identical keywords 50 times in hidden white text`,
                    `Match search intent, optimize on-page/technical SEO, and track Search Console + conversions`,
                    `Ignore mobile page speed`,
                    `Copy competitor articles word-for-word`
                ],
                correct: 1
            },
            {
                topic: "Paid Ads & Analytics",
                diff: "Medium",
                qTpl: (l, sc) => `If CTR is strong but conversions are low for a ${sc}, what would you diagnose first in ${l}?`,
                aTpl: (l, sc) => `Audit ad-to-landing-page message match, page load speed, mobile checkout friction, form length, pixel/GA4 event tracking accuracy, and audience intent quality.`,
                opts: () => [
                    `Double ad spend blindly without checking the landing page`,
                    `Check ad-to-page message match, landing speed, CTA clarity, form friction, and conversion tracking`,
                    `Delete UTM parameters`,
                    `Pause analytics tracking`
                ],
                correct: 1
            },
            {
                topic: "Testing & Retention",
                diff: "Hard",
                qTpl: (l, sc) => `How do you run clean A/B experiments and improve customer LTV/retention for a ${sc} in ${l}?`,
                aTpl: (l, sc) => `Test one hypothesis at a time with enough sample size, segment email/WhatsApp lifecycle flows by behavior, and track CAC vs LTV and repeat purchase rate.`,
                opts: () => [
                    `Change headline, price, audience, and creative simultaneously in one test`,
                    `Isolate one test variable with sufficient sample size and nurture retention via segmented lifecycle flows`,
                    `Ignore customer churn and repeat rate`,
                    `Judge winning ads after 5 impressions`
                ],
                correct: 1
            }
        ]
    };

    const scenariosByCategory = {
        tech: [
            "real-time user dashboard",
            "e-commerce checkout flow",
            "authentication & session service",
            "search & filtering engine",
            "file upload & processing worker",
            "analytics reporting job",
            "multi-tenant API gateway",
            "notification delivery queue",
            "distributed caching layer",
            "rate-limited public endpoint",
            "collaborative workspace app",
            "scheduled batch data pipeline",
            "student exam portal",
            "payment webhook handler"
        ],
        accounting: [
            "retail GST billing counter",
            "multi-branch wholesale distributor",
            "manufacturing & raw material unit",
            "service agency invoicing & TDS setup",
            "e-commerce marketplace reconciliation",
            "quarterly GST return filing",
            "annual financial year-end closing",
            "multi-warehouse stock audit",
            "credit sales & overdue tracking",
            "petty cash & bank reconciliation"
        ],
        creative: [
            "social media brand campaign",
            "YouTube long-form documentary edit",
            "e-commerce product launch reel",
            "print brochure & packaging layout",
            "SaaS landing page & mobile UI",
            "corporate explainer motion graphics",
            "logo & complete brand identity kit",
            "high-converting ad creative set",
            "multi-screen design system",
            "event highlight & color grade project"
        ],
        marketing: [
            "local D2C brand launch",
            "B2B SaaS lead-generation funnel",
            "ed-tech student enrollment campaign",
            "e-commerce festive sale retargeting",
            "organic blog & YouTube SEO growth",
            "high-intent Google Search campaign",
            "abandoned-cart email automation",
            "multi-channel influencer & Meta funnel"
        ]
    };

    const dimensions = dimensionsByCategory[category] || dimensionsByCategory.tech;
    const scenarios = scenariosByCategory[category] || scenariosByCategory.tech;

    // Build randomized candidate pairs so every session draws fresh combinations
    const candidates = [];
    for (const dim of dimensions) {
        if (difficultyFilter && difficultyFilter !== "All" && dim.diff !== difficultyFilter) {
            continue;
        }
        for (const sc of scenarios) {
            candidates.push({ dim, sc });
        }
    }

    const shuffledCandidates = shuffleArray(candidates);
    const results = [];

    for (const { dim, sc } of shuffledCandidates) {
        if (results.length >= neededCount) break;
        const questionText = dim.qTpl(lang, sc);
        const norm = questionText.toLowerCase().trim();
        if (seen.has(norm)) continue;
        seen.add(norm);

        results.push({
            q: questionText,
            a: dim.aTpl(lang, sc),
            options: dim.opts(lang),
            correct: dim.correct,
            difficulty: dim.diff,
            topic: dim.topic,
            source: "Practice Matrix"
        });
    }

    // If neededCount exceeds all unseen combinations, vary by scenario angle so count is always satisfied
    let extraIdx = 0;
    const angles = [
        "key tradeoffs",
        "common mistakes to avoid",
        "step-by-step workflow",
        "real-world interview example",
        "edge cases & verification",
        "team collaboration checklist"
    ];
    while (results.length < neededCount && extraIdx < neededCount * 10) {
        const pair = shuffledCandidates[extraIdx % shuffledCandidates.length];
        const angle = angles[Math.floor(extraIdx / Math.max(1, shuffledCandidates.length)) % angles.length];
        extraIdx++;
        if (!pair) break;

        const baseQ = pair.dim.qTpl(lang, pair.sc);
        const questionText = `${baseQ} (Focus on: ${angle})`;
        const norm = questionText.toLowerCase().trim();
        if (seen.has(norm)) continue;
        seen.add(norm);

        results.push({
            q: questionText,
            a: `${pair.dim.aTpl(lang, pair.sc)} Emphasize ${angle} clearly when answering.`,
            options: pair.dim.opts(lang),
            correct: pair.dim.correct,
            difficulty: pair.dim.diff,
            topic: pair.dim.topic,
            source: "Practice Matrix"
        });
    }

    return results;
}