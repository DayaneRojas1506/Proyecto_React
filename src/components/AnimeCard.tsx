import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const AnimeCard = () => {
  return (
<div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 text-pink-900 px-8 py-12">
      <nav className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-red-500">ENJOVIE</h1>
        <ul className="flex gap-8 text-lg">
          <li>Home</li>
          <li>Movies</li>
          <li>TV Shows</li>
          <li className="text-red-400">Animes</li>
          <li>My List</li>
        </ul>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="bg-zinc-800 rounded-md px-4 py-1 text-sm"
          />
          <div className="w-10 h-10 bg-white rounded-full overflow-hidden">
            <img
              src="/WIN_20250519_09_30_26_Pro.jpg"
              alt="Brigitte"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </nav>

      <Card className="bg-zinc-900/80 text-white rounded-xl shadow-xl max-w-4xl mx-auto flex">
        <div className="w-2/3 p-6">
          <div className="text-sm mb-1 text-gray-400">2 Season</div>
          <h2 className="text-4xl font-bold mb-4 text-pink-700">ARCANE</h2>

          <p className="text-sm text-gray-300 mb-4">
            When man-eating Titans first appeared 100 years ago, humans found
            safety behind massive walls that stopped the giants in their
            tracks. But the safety they have had for through the barriers.
          </p>
          <div className="flex items-center gap-2 mb-6">
            <Star className="text-yellow-400 fill-yellow-400 w-5 h-5" />
            <span className="font-bold text-yellow-300">IMDb Rating</span>
            <span className="ml-2">9.0/10</span>
          </div>
          <div className="flex gap-4">
           <Button className="bg-pink-500 hover:bg-pink-600 text-white px-6">Watch Now</Button>
           <Button variant="outline" className="border-pink-500 text-pink-500 px-6 hover:bg-pink-100">+ Add to List</Button>
          </div>
        </div>

        <div className="w-1/3 p-4 space-y-4">
          <img
            src="https://i.pinimg.com/736x/30/18/9c/30189c03666f647bf2ead41ac219487f.jpg"
            className="rounded-lg cursor-pointer"
            alt="scene1"
          />
          <img
            src="https://i.pinimg.com/736x/3d/b1/c7/3db1c7152c9fbff46681a9b1e4530b20.jpg"
            className="rounded-lg cursor-pointer"
            alt="scene2"
          />
          <img
            src="https://i.pinimg.com/736x/f8/d3/26/f8d326946453fca5d69b11167196f540.jpg"
            className="rounded-lg cursor-pointer"
            alt="scene3"
          />
        </div>
      </Card>
    </div>
  );
};

export default AnimeCard;
