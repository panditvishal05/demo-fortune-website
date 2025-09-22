import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import React from "react";
import AnimatedCursor from "@/components/AnimatedCursor";

const About = React.lazy(() => import("./pages/About"));
const Rooms = React.lazy(() => import("./pages/Rooms"));
const Dining = React.lazy(() => import("./pages/Dining"));
const Spa = React.lazy(() => import("./pages/Spa"));
const Events = React.lazy(() => import("./pages/Events"));
const Gallery = React.lazy(() => import("./pages/Gallery"));
const Contact = React.lazy(() => import("./pages/Contact"));

const queryClient = new QueryClient();

function App() {
  // const cursorRef = useRef(null);

  // useEffect(() => {
  //   const moveCursor = (e) => {
  //     if (cursorRef.current) {
  //       cursorRef.current.style.left = e.clientX - 16 + "px";
  //       cursorRef.current.style.top = e.clientY - 16 + "px";
  //     }
  //   };
  //   document.addEventListener("mousemove", moveCursor);
  //   return () => document.removeEventListener("mousemove", moveCursor);
  // }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Navigation />
          <div className="min-h-[80vh] pt-20">
            <Routes>
              <Route
                path="/about"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <About />
                  </React.Suspense>
                }
              />
              <Route
                path="/rooms"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Rooms />
                  </React.Suspense>
                }
              />
              <Route
                path="/dining"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Dining />
                  </React.Suspense>
                }
              />
              <Route
                path="/spa"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Spa />
                  </React.Suspense>
                }
              />
              <Route
                path="/events"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Events />
                  </React.Suspense>
                }
              />
              <Route
                path="/gallery"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Gallery />
                  </React.Suspense>
                }
              />
              <Route
                path="/contact"
                element={
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Contact />
                  </React.Suspense>
                }
              />
              <Route path="/" element={<Index />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
          <AnimatedCursor />
        </BrowserRouter>
      </TooltipProvider>
      <Toaster />
      <Sonner />
    </QueryClientProvider>
  );
}

export default App;
