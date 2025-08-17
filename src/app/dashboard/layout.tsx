"use client"
import Link from "next/link";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const [count,setCount] = useState(0)
  return (
   <div className="border-2 border-dashed border-black p-4">
   <div className="flex gap-4 font-bold text-lg mb-4 space-x-2 text-purple-500">
    <Link href="/dashboard/home">home</Link>
    <Link href="/dashboard/settings">Settings</Link>
   </div>
   <h2>{count}</h2>
    <button className="bg-black p-4 text-white my-4 rounded-md" onClick={() =>setCount(count+1)}>increment</button>
    {children}
   </div>
  );
}
