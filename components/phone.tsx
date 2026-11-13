"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BatteryFull, Bookmark, ChevronLeft, Heart, House, MessageCircle,
  Search, Send, ShoppingBag, Signal, SquarePlay, UserRound, Wifi,
} from "lucide-react";

const POSTS = [
  { image: "/images/phone-strawberry-cake-v1.png", alt: "Strawberry cream layer cake served at Hans & René", likes: "3,421", caption: "A world of sweet creations crafted just for you. 🍰", position: "object-center" },
  { image: "/images/location-3.jpg", alt: "Gelato counter at Hans & René", likes: "2,876", caption: "A look inside our gelato counter — made fresh, every day.", position: "object-center" },
  { image: "/images/menu-cake.webp", alt: "Chocolate celebration cake", likes: "1,948", caption: "Celebrations taste better with chocolate. Pre-orders are open.", position: "object-center" },
] as const;

function Post({ post, index }: { post: (typeof POSTS)[number]; index: number }) {
  return (
    <article className="border-b border-black/8 bg-white pb-12">
      <div className="flex items-center gap-6 px-8 py-7">
        <span className="relative size-17 shrink-0 overflow-hidden rounded-full ring-1 ring-[#d79a73]">
          <Image src="/images/phone-cake.webp" alt="" fill sizes="20px" className="object-cover" />
        </span>
        <span className="min-w-0 leading-[1.1]">
          <span className="block fs-7 font-bold text-[#191919]">Hans &amp; René</span>
          <span className="block fs-5 text-[#858585]">Lagos · Artisan desserts</span>
        </span>
        <span className="ml-auto fs-8 tracking-[0.08em] text-[#777]">•••</span>
      </div>
      <div className="relative h-145 w-full overflow-hidden bg-[#ead8c9]">
        <Image src={post.image} alt={post.alt} fill sizes="220px" className={`object-cover ${post.position}`} priority={index === 0} />
      </div>
      <div className="flex items-center gap-7 px-8 pt-8 text-[#1f1f1f]">
        <Heart className={`size-10 ${index === 0 ? "fill-[#ee3b52] text-[#ee3b52]" : ""}`} strokeWidth={1.8} />
        <MessageCircle className="size-10" strokeWidth={1.7} />
        <Send className="size-10" strokeWidth={1.7} />
        <Bookmark className="ml-auto size-10" strokeWidth={1.7} />
      </div>
      <p className="px-8 pt-6 fs-7 font-bold text-[#1d1d1d]">{post.likes} likes</p>
      <p className="px-8 pt-3 fs-7 leading-[1.35] text-[#333]"><strong>hansandrene</strong> {post.caption}</p>
    </article>
  );
}

export function Phone() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: 2, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: 8, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-400 w-192 origin-center"
      style={{ transformOrigin: "50% 55%" }}
    >
      <span className="absolute -left-3 top-82 h-32 w-4 rounded-l-full bg-[#5a5651] shadow-[inset_1px_0_rgba(255,255,255,.4)]" />
      <span className="absolute -left-3 top-123 h-52 w-4 rounded-l-full bg-[#5a5651] shadow-[inset_1px_0_rgba(255,255,255,.4)]" />
      <span className="absolute -right-3 top-110 h-68 w-4 rounded-r-full bg-[#403d39]" />

      <div className="absolute inset-0 rounded-[2.2rem] bg-[linear-gradient(135deg,#a7a39d_0%,#35322f_14%,#151413_52%,#57524d_86%,#aaa69f_100%)] p-4 shadow-[0_1.5rem_2.6rem_rgba(55,28,15,.34),inset_0_0_0_1px_rgba(255,255,255,.45)]">
        <div className="relative flex size-full flex-col overflow-hidden rounded-[1.9rem] bg-white ring-1 ring-black/75">
          <div className="absolute left-1/2 top-3 z-40 h-14 w-75 -translate-x-1/2 rounded-full bg-[#050505] shadow-[inset_0_-1px_3px_rgba(255,255,255,.12)]">
            <span className="absolute right-8 top-1/2 size-5 -translate-y-1/2 rounded-full bg-[#151d25] ring-1 ring-[#242f3b]" />
          </div>
          <div className="relative z-30 flex h-23 shrink-0 items-end justify-between bg-white px-16 pb-3 text-[#161616]">
            <span className="fs-7 font-bold">9:41</span>
            <span className="flex items-center gap-2"><Signal className="size-6" strokeWidth={2.6} /><Wifi className="size-6" strokeWidth={2.6} /><BatteryFull className="size-8" strokeWidth={2} /></span>
          </div>
          <div className="relative z-30 flex h-34 shrink-0 items-center justify-between border-b border-black/8 bg-white px-9">
            <ChevronLeft className="size-9 text-[#555]" strokeWidth={2} />
            <span className="font-display fs-13 font-semibold tracking-[-0.04em] text-[#321d13]">Hans&amp;René</span>
            <Search className="size-9 text-[#555]" strokeWidth={2} />
          </div>
          <div aria-label="Hans and René social feed. Scroll for more posts." className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white pb-4">
            {POSTS.map((post, index) => <Post key={post.image} post={post} index={index} />)}
          </div>
          <div className="relative z-30 flex h-32 shrink-0 items-center justify-around border-t border-black/8 bg-white px-6 text-[#222]">
            <House className="size-10" strokeWidth={2.2} /><Search className="size-10" strokeWidth={1.8} /><SquarePlay className="size-10" strokeWidth={1.8} /><ShoppingBag className="size-10" strokeWidth={1.8} /><UserRound className="size-10" strokeWidth={1.8} />
          </div>
          <div className="pointer-events-none absolute inset-0 z-50 rounded-[1.9rem] bg-[linear-gradient(115deg,rgba(255,255,255,.32)_0%,rgba(255,255,255,0)_29%)]" />
        </div>
      </div>
    </motion.div>
  );
}
