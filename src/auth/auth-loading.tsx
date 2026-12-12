import { LoaderCircle, ShieldCheck } from "lucide-react";

export default function AuthLoading({
  label = "আপনার অ্যাকাউন্ট যাচাই করা হচ্ছে...",
}: {
  label?: string;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-2 bg-background px-4">
      {/* Animated Loader */}
      <div className="relative flex size-20 items-center justify-center">
        <LoaderCircle className="size-9 animate-spin text-[#0B5D35]" />
      </div>

      {/* Loading Message */}
      <div className="space-y-2 text-center">
        <h2 className="text-base font-semibold text-foreground">{label}</h2>

        <p className="text-sm text-muted-foreground">
          অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন
        </p>
      </div>
    </div>
  );
}
