export default function VideosLoading() {
  return (
    <div className="band-full">
      <div className="shell-wrap grid grid-cols-1 gap-6 px-5 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx}>
            <div className="aspect-video animate-pulse border border-hairline bg-surface" />
            <div className="mt-3 h-4 w-2/3 animate-pulse bg-surface" />
            <div className="mt-2 h-3 w-full animate-pulse bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}
