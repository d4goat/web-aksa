import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] px-5 py-12 md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px] space-y-12">
        <Skeleton className="h-[76px] w-full rounded-[16px]" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <Skeleton className="h-10 w-60 rounded-[12px]" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-16 w-4/5" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton className="h-[360px] w-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Skeleton className="h-60 w-full" />
          <Skeleton className="h-60 w-full" />
        </div>
      </div>
    </div>
  );
}
