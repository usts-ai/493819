import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("renders MedIA Secure", () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/MedIA Secure/i).length).toBeGreaterThan(0);
});
