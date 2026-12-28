import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import ScrollToTop from "./components/ScrollToTop";

// Public pages
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Pay from "./pages/Pay";
import Privacy from "./pages/Privacy";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminInventory from "./pages/admin/AdminInventory";
import AdminShows from "@/pages/admin/AdminShows";
import AdminSubscribers from "@/pages/admin/AdminSubscribers";
import AdminMessages from "@/pages/admin/AdminMessages";
import AdminContent from "@/pages/admin/AdminContent";

// Kiosk
import Kiosk from "./pages/Kiosk";

import { useSiteContent } from "./hooks/useSiteContent";
import { useEffect } from "react";

function Router() {
  const { content, isLoading } = useSiteContent();

  useEffect(() => {
    if (content) {
      const root = document.documentElement;
      if (content.theme_color_primary) root.style.setProperty("--theme-primary", content.theme_color_primary);
      if (content.theme_color_bg) root.style.setProperty("--theme-bg", content.theme_color_bg);
      if (content.theme_color_text) root.style.setProperty("--theme-text", content.theme_color_text);
    }
  }, [content]);

  return (
    <>
      <ScrollToTop />
      <Switch>
      {/* Public storefront */}
      <Route path="/" component={Home} />
      <Route path="/shop" component={Shop} />
      <Route path="/shop/:slug" component={ProductDetail} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/pay" component={Pay} />
      <Route path="/privacy" component={Privacy} />

      {/* Admin panel */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/products" component={AdminProducts} />
      <Route path="/admin/orders" component={AdminOrders} />
      <Route path="/admin/inventory" component={AdminInventory} />
      <Route path="/admin/shows" component={AdminShows} />
      <Route path="/admin/subscribers" component={AdminSubscribers} />
      <Route path="/admin/messages" component={AdminMessages} />
      <Route path="/admin/content" component={AdminContent} />

      {/* Kiosk / Trade-show display */}
      <Route path="/kiosk" component={Kiosk} />

      {/* Fallback */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <CartProvider>
          <TooltipProvider>
            <Toaster position="top-right" />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
