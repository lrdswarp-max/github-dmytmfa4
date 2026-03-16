import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FilterProvider } from "@/context/FilterContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import NotFound from "@/pages/not-found";

import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Orgaos from "@/pages/Orgaos";
import Mandato from "@/pages/Mandato";
import Feedbacks from "@/pages/Feedbacks";
import Totens from "@/pages/Totens";
import Relatorios from "@/pages/Relatorios";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    }
  }
});

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/">
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      </Route>
      <Route path="/orgaos">
        <ProtectedRoute><Orgaos /></ProtectedRoute>
      </Route>
      <Route path="/mandato">
        <ProtectedRoute><Mandato /></ProtectedRoute>
      </Route>
      <Route path="/feedbacks">
        <ProtectedRoute><Feedbacks /></ProtectedRoute>
      </Route>
      <Route path="/totens">
        <ProtectedRoute><Totens /></ProtectedRoute>
      </Route>
      <Route path="/relatorios">
        <ProtectedRoute><Relatorios /></ProtectedRoute>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <FilterProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </FilterProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
