"use client";

import { ReactNode } from "react";

interface ScrollWrapperProps {
  children: ReactNode;
}

export default function ScrollWrapper({ children }: ScrollWrapperProps) {
  // Scroll snap hook removed - using normal scrolling

  return <>{children}</>;
}
