// 1- interface
interface Article {
  id: number;
  title: string;
  author?: string;
  tags: string[];
}

// 2- array of articles
const articles: Article[] = [
  {
    id: 1,
    title: "Understanding TypeScript Generics",
    author: "Jane Smith",
    tags: ["typescript", "generics", "tutorial"],
  },
  {
    id: 2,
    title: "Building a REST API with Express",
    author: "John Doe",
    tags: ["node", "express", "api"],
  },
  {
    id: 3,
    title: "State Management in React",
    tags: ["react", "state", "frontend"],
  },
  {
    id: 4,
    title: "Docker Compose for Local Development",
    author: "Alice Wong",
    tags: ["docker", "devops", "containers"],
  },
  {
    id: 5,
    title: "TypeScript vs JavaScript: When to Use Each",
    author: "Bob Chen",
    tags: ["typescript", "javascript", "comparison"],
  },
];

// 3- write summarize
const summarize = (article: Article): string =>
  `${article.id}, ${article.title}, by ${article.author ?? "Unknown"}, ${article.tags}`;

// test
console.log("-------------------- Articles Summary --------------------");
articles.forEach((article) => console.log(summarize(article)));
