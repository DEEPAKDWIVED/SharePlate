const ShimmerCard = () => {
  return (
    <div className="min-w-[250px] bg-white shadow-lg rounded-xl p-4 text-center mx-2 animate-pulse">
      <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto mb-3"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto mb-2"></div>
      <div className="h-5 bg-gray-300 rounded w-1/2 mx-auto"></div>
    </div>
  );
};

export default ShimmerCard;