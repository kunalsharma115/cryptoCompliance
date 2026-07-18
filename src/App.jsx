import React from 'react';
import AppRouter from './routes/AppRouter';

// WHY IS APP.JSX SO EMPTY?
// App.jsx is the root of our component tree, but we delegate all the heavy lifting (routing)
// to our AppRouter component. This keeps our code incredibly clean and easy to read.
function App() {
  return (
    // Instead of rendering a single page here, we render the Router.
    // The Router will look at the URL and decide which page to show!
    <AppRouter />
  );
}

export default App;
