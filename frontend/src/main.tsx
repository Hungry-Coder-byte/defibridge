import React from 'react';
import { render } from 'react-dom';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import LoanCalculator from './pages/LoanCalculator';
import Homepage from './pages/Homepage';
import AboutUs from './pages/AboutUs';
import Blog from './pages/Blog';
import ContactUs from './pages/ContactUs';

const routing = (
  <Router>
    <Switch>
      <Route path="/" exact component={Homepage} />
      <Route path="/loan-calculator" component={LoanCalculator} />
      <Route path="/about-us" component={AboutUs} />
      <Route path="/blog" component={Blog} />
      <Route path="/contact-us" component={ContactUs} />
    </Switch>
  </Router>
);

render(routing, document.getElementById('root'));
reportWebVitals();