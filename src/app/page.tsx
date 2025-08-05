// src/app/page.tsx
import AnimeCard from "@/components/AnimeCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-100 flex items-center justify-center p-10">
      <AnimeCard
        title="ARCANE"
        imageUrl="https://i.pinimg.com/736x/fc/d0/53/fcd0537054b2306309ead36f9736f375.jpg"
        episodes={30}
        seasons={2}
        year={2024}
      />
    </main>
  );
}
