import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppStateProvider } from "@/lib/AppStateContext";
import { MobileAppShell } from "@/components/MobileAppShell";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import Waitlist from "@/pages/waitlist";
import Tables from "@/pages/tables";
import Alerts from "@/pages/alerts";
import Tournaments from "@/pages/tournaments";
import Rewards from "@/pages/rewards";
import Food from "@/pages/food";
import Promotions from "@/pages/promotions";
import Chat from "@/pages/chat";
import Profile from "@/pages/profile";
import Shop from "@/pages/shop";
import Hotel from "@/pages/hotel";
import Restaurant from "@/pages/restaurant";

const queryClient = new QueryClient();

function Router() {
  return (
    <MobileAppShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/waitlist" component={Waitlist} />
        <Route path="/tables" component={Tables} />
        <Route path="/alerts" component={Alerts} />
        <Route path="/tournaments" component={Tournaments} />
        <Route path="/rewards" component={Rewards} />
        <Route path="/food" component={Food} />
        <Route path="/promotions" component={Promotions} />
        <Route path="/chat" component={Chat} />
        <Route path="/profile" component={Profile} />
        <Route path="/shop" component={Shop} />
        <Route path="/hotel" component={Hotel} />
        <Route path="/restaurant" component={Restaurant} />
        <Route component={NotFound} />
      </Switch>
    </MobileAppShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppStateProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </AppStateProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
