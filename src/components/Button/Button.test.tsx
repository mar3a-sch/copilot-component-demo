import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("zeigt das Label an", () => {
    render(<Button label="Kaufen" />);
    expect(screen.getByRole("button", { name: "Kaufen" })).toBeInTheDocument();
  });

  it("ruft onClick beim Klicken auf", () => {
    const onClick = vi.fn();
    render(<Button label="Kaufen" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("ist deaktivierbar", () => {
    render(<Button label="Kaufen" disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
