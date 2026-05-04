import Hero from "./components/section/main/Hero";
import Navbar from "./components/section/Bar/Navbar";
import Category from "./components/section/main/Category";

function App() {
  return (
    <div className="min-h-screen w-full relative text-white">
      {/* Dark Dot Matrix */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundColor: "#0a0a0a",
          backgroundImage: `
       radial-gradient(circle at 25% 25%, #222222 0.5px, transparent 1px),
       radial-gradient(circle at 75% 75%, #111111 0.5px, transparent 1px)
     `,
          backgroundSize: "10px 10px",
          imageRendering: "pixelated",
        }}
      />
      <Navbar />
      <Hero />
      <Category />
    </div>
  );
}

export default App;
