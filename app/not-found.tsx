import React from 'react'

import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-icon" aria-hidden="true">
        <SearchX size={34} strokeWidth={1.6} />
      </div>
      <p className="not-found-code">404</p>
      <h1>Page not found</h1>
      <p className="not-found-message">
        The page you&apos;re looking for may have moved or doesn&apos;t exist.
      </p>
      <Link className="not-found-link" href="/">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to home
      </Link>
    </div>
  );
}