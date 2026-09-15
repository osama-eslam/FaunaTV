export default function Loading() {
  return (
    <div className="min-h-screen bg-background" aria-busy="true">
      <div className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
        <div className="skeleton h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
          <div className="skeleton mb-3 h-4 w-32 rounded-md" />
          <div className="skeleton mb-2 h-10 w-64 rounded-lg" />
          <div className="skeleton h-6 w-48 rounded-md" />
        </div>
      </div>
      <div className="wide-container mt-14 space-y-6 pb-24">
        <div className="skeleton h-10 w-56 rounded-lg" />
        <div className="skeleton h-48 rounded-3xl" />
        <div className="skeleton h-48 rounded-3xl" />
      </div>
    </div>
  );
}
