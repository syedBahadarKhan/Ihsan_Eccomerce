import React from 'react';
import { Providers } from './providers';
import { Router } from './router';

export default function App() {
  return (
    <Providers>
      <Router />
    </Providers>
  );
}
