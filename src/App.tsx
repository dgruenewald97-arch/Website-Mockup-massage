import { SmoothScrollProvider } from "./providers/SmoothScrollProvider";
import { Hero } from "./sections/Hero";
import { Statement } from "./sections/Statement";
import { Showcase } from "./sections/Showcase";
import { Values } from "./sections/Values";
import { About } from "./sections/About";
import { Closing } from "./sections/Closing";

function App() {
  return (
    <SmoothScrollProvider>
      <main>
        <Hero />
        <Statement />
        <Showcase />
        <Values />
        <About />
        <Closing />
      </main>
    </SmoothScrollProvider>
  );
}

export default App;
