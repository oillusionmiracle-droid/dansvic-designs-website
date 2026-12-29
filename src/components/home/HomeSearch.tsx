"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  function search(e: React.FormEvent) {
    e.preventDefault();
    router.push("/designs?q=" + encodeURIComponent(q.trim().slice(0, 120)));
  }
  return (
    <div className="home-search-wrap">
      <form onSubmit={search} className="home-search" role="search">
        <label className="sr-only" htmlFor="home-search-input">Search designs</label>
        <input
          id="home-search-input"
          type="search"
          placeholder="Search embroidery, monograms, print designs…"
          value={q}
          maxLength={120}
          onChange={(e) => setQ(e.target.value)}
        />
        <button type="submit" aria-label="Search designs">
          <Search size={19} />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
}
