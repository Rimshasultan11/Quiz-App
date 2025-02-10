'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import pic from '../../../public/pic.gif';

export default function QuizSuccess() {
  const router = useRouter();

  return (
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
        <h1 className="text-2xl font-bold mb-4 text-green-600">🎉 Congratulations! 🎉</h1>
        <p className="text-lg mb-4">You have successfully completed the quiz.</p>
        <button
          onClick={() => router.push('/')}
          className="mt-4 w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-all duration-200"
        >
          Go to Home
        </button> 
        <button
          onClick={() => router.push('/quiz')}
          className="mt-2 w-full bg-purple-500 text-white p-2 rounded hover:bg-purple-600 transition-all duration-200"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
