"use client";

import { useState } from "react";

export default function Home() {
  const [selectedColor, setSelectedColor] = useState<string>("red");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [selectedImage, setSelectedImage] = useState<number>(0);

  const images = [
    {
      id: 0,
      src:
        "https://m.media-amazon.com/images/I/51jP3jnEu+L._AC_SX679_.jpg",
      alt: "Blue Parka",
    },
    {
      id: 1,
      src:
        "https://m.media-amazon.com/images/I/51XPo8xeGmL._AC_SX679_.jpg",
      alt: "Black Parka",
    },
    {
      id: 2,
      src:
        "https://m.media-amazon.com/images/I/61AdGmuOc5L._AC_SX679_.jpg",
      alt: "Purple Parka",
    },
    {
      id: 3,
      src:
        "https://m.media-amazon.com/images/I/51hPEfR4dSL._AC_SX569_.jpg",
      alt: "Red Parka",
    },
    {
      id: 4,
      src:
        "https://m.media-amazon.com/images/I/31WJR19vOML._AC_SR38,50_.jpg",
      alt: "Parka coat close-up detail",
    },
  ];

  const colors = [
    { id: "red", label: "Red", cssVar: "var(--color-error)" },
    { id: "blue", label: "Blue", cssVar: "var(--color-info)" },
    { id: "green", label: "Green", cssVar: "var(--color-success)" },
    { id: "yellow", label: "Yellow", cssVar: "var(--color-accent)" },
  ];

  const sizes = ["S", "M", "L", "XL"] as const;

  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                RL
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "shop", label: "Shop" },
                { id: "contact", label: "Contact" },
                { id: "about", label: "About" },
                { id: "signup", label: "Sign Up" },
              ].map((item) => (
                <button
                  key={item.id}
                  className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-3">
              <button
                className="px-5 py-3 rounded-lg text-white font-bold"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                Log In
              </button>
              <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="relative">
              <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={images[selectedImage].src}
                  alt={images[selectedImage].alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute bottom-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-blue-600 ring-2 ring-blue-200"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover hover:scale-110 transition-transform"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info + Controls */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                The Perfect Pockets Long Parka
              </h1>
              <p className="text-2xl font-semibold text-gray-900">$145</p>
            </div>

            <div>
              <p className="text-lg text-gray-700 leading-relaxed">
                This cozy parka has a water-resistant shell made of upcycled
                materials, synthetic down filling, and an abundance of pockets.
                There are six zipper-close pockets plus one roomy
                velcro-close pouch. Engineered for storage, this parka provides
                space for all the necessities you'll bring on your next
                cold-weather adventure.
              </p>
            </div>

            {/* Color selector */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Color</h3>
              <div className="flex space-x-4">
                {colors.map((c) => (
                  <div key={c.id} className="text-center">
                    <button
                      onClick={() => setSelectedColor(c.id)}
                      className={`w-16 h-10 rounded-lg border-2 transition-all ${
                        selectedColor === c.id
                          ? "border-gray-900 ring-2 ring-gray-300"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      style={{ backgroundColor: c.cssVar as string }}
                      aria-label={`Select ${c.label} color`}
                    />
                    <p className="text-sm text-gray-700 mt-2 font-medium">
                      {c.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Size</h3>
              <div className="flex space-x-4">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-16 h-10 rounded-lg border-2 transition-all font-medium ${
                      selectedSize === s
                        ? "bg-blue-600 text-white border-blue-600 ring-2 ring-blue-200"
                        : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to bag */}
            <div className="space-y-4">
              <AddToBag selectedColor={selectedColor} selectedSize={selectedSize} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function AddToBag({
  selectedColor,
  selectedSize,
}: {
  selectedColor: string;
  selectedSize: string;
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  async function handleAdd() {
    setIsAdding(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsAdding(false);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  }

  return (
    <div className="space-y-4">
      <button
        onClick={handleAdd}
        disabled={isAdding}
        className={`w-full py-4 px-8 rounded-lg font-bold text-xl transition-colors ${
          isAdded
            ? "bg-green-600 text-white"
            : "text-white disabled:opacity-70"
        }`}
        style={{ backgroundColor: isAdded ? undefined : "var(--color-primary)" }}
      >
        {isAdding ? (
          <div className="flex items-center justify-center space-x-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Adding...</span>
          </div>
        ) : isAdded ? (
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Added to Bag!</span>
          </div>
        ) : (
          "Add To Bag"
        )}
      </button>

      <div className="p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">Your Selection</h4>
        <div className="space-y-1 text-sm text-gray-600">
          <p>
            Color: <span className="font-medium capitalize">{selectedColor}</span>
          </p>
          <p>
            Size: <span className="font-medium">{selectedSize}</span>
          </p>
          <p>
            Price: <span className="font-medium">$145</span>
          </p>
        </div>
      </div>
    </div>
  );
}
