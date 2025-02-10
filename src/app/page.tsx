import Image from "next/image";
import pic from "../../public/pic.gif";
export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen relative">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={pic}
            alt="AI Background Animation"
            fill
            style={{objectFit: "cover"}}
            
          />
        </div>
        <div className="bg-white/90 shadow-lg rounded-lg p-6 w-full max-w-md text-center relative z-10">
          <h1 className="text-3xl font-bold mb-4 text-purple-600">Welcome to Quiz App! 🎯</h1>
          <p className="text-lg mb-6">Test your knowledge with our fun quiz questions.</p>
          <a href="/quiz" className="mt-4 w-full bg-green-500 text-white p-3 rounded hover:bg-green-600 transition-all duration-200 inline-block text-lg font-medium">
            Start Quiz
          </a>
        </div>
      </div>
    </div>
  );
}
