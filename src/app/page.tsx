import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
export default function Home() {
 return (
 <main className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
 <Navbar />
 <Hero />
 <Features />
 {/* Tự thêm phần Footer nhé! */}
 </main>
 );
}