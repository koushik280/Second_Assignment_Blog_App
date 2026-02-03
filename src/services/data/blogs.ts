export type Blog = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  authorName: string;
  category: string;
};

export const blogs: Blog[] = [
  {
    id: 1,
    title: "Mastering React Router",
    body: "React Router helps you manage navigation and nested routes in large applications...",
    authorId: 101,
    authorName: "John Doe",
    category: "React",
  },
  {
    id: 2,
    title: "Why TypeScript Matters",
    body: "Type safety improves developer confidence and prevents many runtime bugs...",
    authorId: 102,
    authorName: "Sarah Smith",
    category: "TypeScript",
  },
  {
    id: 3,
    title: "Advanced Hooks Explained",
    body: "Hooks like useMemo and useCallback can drastically improve performance...",
    authorId: 101,
    authorName: "John Doe",
    category: "React",
  },
  {
    id: 4,
    title: "Tailwind UI Tricks",
    body: "Tailwind lets you design quickly using utility-first classes and responsive layouts...",
    authorId: 103,
    authorName: "Alex Ray",
    category: "CSS",
  },
  {
    id: 5,
    title: "State Management in React",
    body: "Managing state effectively is crucial when building scalable React applications...",
    authorId: 104,
    authorName: "Emily Clark",
    category: "React",
  },
  {
    id: 6,
    title: "Understanding JavaScript Closures",
    body: "Closures allow functions to remember the scope in which they were created...",
    authorId: 105,
    authorName: "Mike Johnson",
    category: "JavaScript",
  },
  {
    id: 7,
    title: "CSS Flexbox vs Grid",
    body: "Flexbox and Grid solve different layout problems and are both powerful tools...",
    authorId: 103,
    authorName: "Alex Ray",
    category: "CSS",
  },
  {
    id: 8,
    title: "Building Accessible Web Apps",
    body: "Accessibility ensures that everyone can use your application regardless of ability...",
    authorId: 106,
    authorName: "Priya Patel",
    category: "Web",
  },
  {
    id: 9,
    title: "Optimizing React Performance",
    body: "Learn how memoization, code splitting, and lazy loading improve React apps...",
    authorId: 101,
    authorName: "John Doe",
    category: "React",
  },
  {
    id: 10,
    title: "TypeScript Generics Deep Dive",
    body: "Generics allow you to write reusable and type-safe functions and components...",
    authorId: 102,
    authorName: "Sarah Smith",
    category: "TypeScript",
  },
];
