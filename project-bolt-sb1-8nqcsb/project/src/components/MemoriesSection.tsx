export const MemoriesSection = () => {
  const memories = [
    {
      image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop",
      caption: "Our First Date"
    },
    {
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=3774&auto=format&fit=crop",
      caption: "Sunset Walks"
    },
    {
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=3869&auto=format&fit=crop",
      caption: "Beautiful Moments"
    }
  ];

  return (
    <div className="py-20 bg-rose-50">
      <h2 className="text-3xl font-serif text-center text-rose-900 mb-12">Our Beautiful Memories</h2>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {memories.map((memory, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
            <img 
              src={memory.image} 
              alt={memory.caption}
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <p className="text-white p-4 font-medium">{memory.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};