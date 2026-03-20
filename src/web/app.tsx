import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import Index from "./pages/index";
import About from "./pages/about";
import Services from "./pages/services";
import Shop from "./pages/shop";
import Franchise from "./pages/franchise";
import Contacts from "./pages/contacts";
import Privacy from "./pages/privacy";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/shop" component={Shop} />
        <Route path="/franchise" component={Franchise} />
        <Route path="/contacts" component={Contacts} />
        <Route path="/privacy" component={Privacy} />
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {import.meta.env.DEV && <RunableBadge />}
    </Provider>
  );
}

export default App;
