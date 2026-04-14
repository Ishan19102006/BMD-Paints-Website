import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Layout } from "@/components/layout";
import { Home } from "@/pages/home";
import { ColorsPage } from "@/pages/colors";
import { ProductsPage } from "@/pages/products";
import { TryOnPage } from "@/pages/try-on";
import { AboutPage } from "@/pages/about";
import { LiquidPage } from "@/pages/liquid";
import { CartPage } from "@/pages/cart";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/products" component={ProductsPage} />
        <Route path="/colors" component={ColorsPage} />
        <Route path="/try" component={TryOnPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/liquid" component={LiquidPage} />
        <Route path="/cart" component={CartPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
