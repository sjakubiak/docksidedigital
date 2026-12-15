import { useEffect, useRef } from "react";
import { Switch, Route, Redirect, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { trackMetaPageView } from "@/lib/metaPixel";
import Home from "@/pages/Home";
import Experience from "@/pages/Experience";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/not-found";

function MetaPixelRouteTracker() {
  const [location] = useLocation();
  const previousLocation = useRef(location);

  useEffect(() => {
    if (previousLocation.current === location) return;
    previousLocation.current = location;
    trackMetaPageView();
  }, [location]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* Old form pages: send bookmarks and ads to the contact section */}
      <Route path="/intake"><Redirect to="/#contact" /></Route>
      <Route path="/order"><Redirect to="/#contact" /></Route>
      <Route path="/experience" component={Experience} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <TooltipProvider>
      <Toaster />
      <MetaPixelRouteTracker />
      <Router />
    </TooltipProvider>
  );
}

export default App;
