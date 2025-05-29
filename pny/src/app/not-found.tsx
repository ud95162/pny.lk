// src/app/not-found.tsx
"use client";

import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";

 function NotFound() {
  const router = useRouter();

  return (
    
   <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
           404 Page Not Found!
          </h1>
          <p className="text-gray-600 mb-6">
            The page you are looking for does not exist or has been moved.
          </p>
          <button
            onClick={() => router.push("/")}
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-sm hover:bg-blue-100 transition-colors flex items-center gap-2 mx-auto"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </button>
         
        </div>
      </div>
    );
    
}

export default NotFound;
