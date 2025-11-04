import { X, Coffee, Flame, Zap, ChefHat, ListChecks } from 'lucide-react';

function DrinkModal({ drink, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-br from-starbucks-green to-starbucks-light-green text-white p-6 rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-start gap-4">
            <div className="bg-white/20 rounded-full p-4">
              <Coffee className="w-12 h-12" />
            </div>
            <div className="flex-1">
              <span className="inline-block bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                {drink.category}
              </span>
              <h2 className="text-3xl font-bold mb-2">{drink.name}</h2>
              <p className="text-green-100 text-sm">{drink.description}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <Flame className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Calories</p>
              <p className="text-lg font-bold text-gray-800">{drink.calories}</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 text-center">
              <Zap className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Caffeine</p>
              <p className="text-lg font-bold text-gray-800">{drink.caffeine}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <Coffee className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Sizes</p>
              <p className="text-lg font-bold text-gray-800">{drink.size.length}</p>
            </div>
          </div>

          {/* Available Sizes */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-starbucks-green" />
              Available Sizes
            </h3>
            <div className="flex flex-wrap gap-2">
              {drink.size.map((size, index) => (
                <span
                  key={index}
                  className="bg-green-50 text-starbucks-green px-4 py-2 rounded-lg font-medium"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-starbucks-green" />
              Ingredients
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="space-y-2">
                {drink.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-starbucks-green rounded-full"></span>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recipe Steps */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-starbucks-green" />
              Recipe Steps
            </h3>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
              <ol className="space-y-3">
                {drink.recipe.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-starbucks-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full bg-starbucks-green text-white py-3 rounded-lg font-semibold hover:bg-starbucks-light-green transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default DrinkModal;
