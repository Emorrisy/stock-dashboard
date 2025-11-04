import { Coffee } from 'lucide-react';

function Header() {
  return (
    <header className="bg-starbucks-green text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2">
              <Coffee className="w-8 h-8 text-starbucks-green" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Starbucks Menu</h1>
              <p className="text-green-100 text-sm mt-1">Explore our drinks & recipes</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
