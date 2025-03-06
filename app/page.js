import BlogPost from "@/components/BlogPost";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-8">Angular vs React: Pros & Cons</h1>

      <BlogPost 
        title="📌 What is Angular?"
        content="Angular is a full-fledged framework developed by Google. It follows an opinionated architecture using TypeScript and provides built-in solutions for routing and state management."
        image="/angular.png"
      />

      <BlogPost 
        title="✅ Angular Pros"
        content="✔️ Full framework with built-in tools. ✔️ Strong TypeScript support. ✔️ Two-way data binding. ✔️ Great for enterprise apps."
      />

      <BlogPost 
        title="❌ Angular Cons"
        content="❌ Steep learning curve. ❌ Heavy bundle size. ❌ Verbose syntax makes development slower."
      />

      <BlogPost 
        title="📌 What is React?"
        content="React is a lightweight JavaScript library developed by Facebook. It follows a component-based architecture and uses JSX for rendering UI components efficiently."
        image="/react.png"
      />

      <BlogPost 
        title="✅ React Pros"
        content="✔️ Lightweight and fast. ✔️ Virtual DOM improves performance. ✔️ Large ecosystem and community support. ✔️ More flexibility in choosing libraries."
      />

      <BlogPost 
        title="❌ React Cons"
        content="❌ Requires external libraries for routing & state management. ❌ JSX syntax might be unfamiliar to beginners. ❌ Less structured than Angular."
      />

      <BlogPost 
        title="🎯 Conclusion"
        content="Angular is better for large enterprise projects needing a structured framework, while React is ideal for flexible and performance-driven applications."
      />
    </div>
  );
}
