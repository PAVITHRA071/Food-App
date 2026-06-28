const ShimmerCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
    <div className="shimmer h-48 w-full" />
    <div className="p-4 space-y-3">
      <div className="shimmer h-5 w-3/4 rounded" />
      <div className="shimmer h-4 w-1/2 rounded" />
      <div className="flex justify-between">
        <div className="shimmer h-4 w-16 rounded" />
        <div className="shimmer h-4 w-20 rounded" />
      </div>
    </div>
  </div>
);

const ShimmerList = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <ShimmerCard key={i} />
    ))}
  </div>
);

export default ShimmerList;
