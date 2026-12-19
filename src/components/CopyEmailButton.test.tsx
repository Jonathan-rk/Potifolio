import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/render";
import { CopyEmailButton } from "./CopyEmailButton";

const EMAIL = "test@example.com";

afterEach(() => vi.useRealTimers());

test("copies the email, announces success and resets after a moment", async () => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  renderWithProviders(<CopyEmailButton email={EMAIL} />);

  await user.click(screen.getByRole("button", { name: /Copiar e-mail/ }));

  expect(writeText).toHaveBeenCalledWith(EMAIL);
  expect(screen.getByRole("status")).toHaveTextContent("E-mail copiado!");
  act(() => vi.advanceTimersByTime(3000));
  expect(screen.getByRole("button", { name: /Copiar e-mail/ })).toBeInTheDocument();
});

test("shows the email as a fallback when copying fails", async () => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
  renderWithProviders(<CopyEmailButton email={EMAIL} />);

  await user.click(screen.getByRole("button", { name: /Copiar e-mail/ }));

  expect(screen.getByRole("status")).toHaveTextContent(`Não foi possível copiar. O e-mail é ${EMAIL}`);
});
