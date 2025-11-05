// src/App.js
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Home from "./pages/Home";
import Initiative from "./pages/Initiative";
// import Stories from "./pages/Stories";
// import Achievers from "./pages/Achievers";
// import News from "./pages/News";
// import Supporters from "./pages/Supporters";
// import Gallery from "./pages/Gallery";
// import Events from "./pages/Events";
import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import Objectives from "./pages/Objectives";
import Impact from "./pages/Impact";
import Join from "./pages/Join";
import Volunteer from "./pages/Volunteer";
import Partners from "./pages/Partners";
import Resources from "./pages/Resources";
import Events from "./pages/Events";

// Optional: a simple Toast notification system using Bootstrap
// import ToastContainer from "./components/ToastContainer";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />

        {/* Global Toast Notifications (Bootstrap-based) */}
        {/* <ToastContainer /> */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/initiative" element={<Initiative />} />
          <Route path="/about" element={<About />} />
          <Route path="/objectives" element={<Objectives />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/join" element={<Join />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/events" element={<Events />} />
          {/* <Route path="/stories" element={<Stories />} />
          <Route path="/achievers" element={<Achievers />} />
          <Route path="/news" element={<News />} />
          <Route path="/supporters" element={<Supporters />} />
          <Route path="/gallery" element={<Gallery />} /> */}
          {/* <Route path="/events" element={<Events />} /> */}
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
