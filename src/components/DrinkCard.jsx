import { Coffee, Flame, Zap } from 'lucide-react';

function DrinkCard({ drink, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Card Header with Category Badge */}
      <div className="relative bg-gradient-to-br from-starbucks-green to-starbucks-light-green p-6 h-32">
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 text-starbucks-green text-xs font-semibold px-3 py-1 rounded-full">
            {drink.category}
          </span>
        </div>
        <div className="flex items-center justify-center h-full">
          <Coffee className="w-16 h-16 text-white opacity-80 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
          {drink.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {drink.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>{drink.calories}</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>{drink.caffeine}</span>
          </div>
        </div>

        {/* Ingredients Preview */}
        <div className="border-t pt-3">
          <p className="text-xs text-gray-500 mb-2 font-semibold">Key Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {drink.ingredients.slice(0, 3).map((ingredient, index) => (
              <span
                key={index}
                className="text-xs bg-green-50 text-starbucks-green px-2 py-1 rounded"
              >
                {ingredient}
              </span>
            ))}
            {drink.ingredients.length > 3 && (
              <span className="text-xs text-gray-500 px-2 py-1">
                +{drink.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* View Recipe Button */}
        <button className="w-full mt-4 bg-starbucks-green text-white py-2 rounded-lg font-medium hover:bg-starbucks-light-green transition-colors">
          View Recipe
        </button>
      </div>
    </div>
  );
}

export default DrinkCard;
