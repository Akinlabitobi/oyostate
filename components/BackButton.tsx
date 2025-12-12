"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
  className?: string;
  label?: string;
}

export default function BackButton({ className = "", label = "Back" }: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <button
      onClick={handleBack}
      className={`inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-all ${className}`}
      type="button"
    >
      <i className='bx bx-arrow-back text-xl'></i>
      {label}
    </button>
  );
}
