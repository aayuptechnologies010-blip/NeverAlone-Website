'use client';

import React from 'react';
import App from '../App';

export default function ClientApp({ pathname = '/' }) {
  return <App initialPath={pathname} />;
}
