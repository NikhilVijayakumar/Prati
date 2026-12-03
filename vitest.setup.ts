import "@testing-library/jest-dom";
import { configure } from "@testing-library/react";

// Lazy-loaded modules (for example react-markdown) can take longer than the 1 s default to import when the whole suite runs in parallel.
configure({ asyncUtilTimeout: 5000 });
