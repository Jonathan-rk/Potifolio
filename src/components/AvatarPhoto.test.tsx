import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/render";
import { AvatarPhoto } from "./AvatarPhoto";

function getDialog() {
  // A closed <dialog> is not in the accessibility tree, so query it directly.
  const dialog = document.querySelector("dialog");
  if (!dialog) throw new Error("dialog not rendered");
  expect(dialog).toHaveAttribute("aria-label", "Foto de Jonathan Redmerski Kalinoski");
  return dialog;
}

test("opens the full photo when the avatar is tapped and closes it again", async () => {
  const user = userEvent.setup();
  renderWithProviders(<AvatarPhoto />);
  expect(getDialog()).not.toHaveAttribute("open");

  await user.click(screen.getByRole("button", { name: "Ver foto ampliada" }));

  const dialog = getDialog();
  expect(dialog).toHaveAttribute("open");
  expect(screen.getByRole("img", { name: "Foto de Jonathan Redmerski Kalinoski" })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Fechar foto" }));
  expect(getDialog()).not.toHaveAttribute("open");
});

test("closes when the backdrop around the photo is clicked", async () => {
  const user = userEvent.setup();
  renderWithProviders(<AvatarPhoto />);
  await user.click(screen.getByRole("button", { name: "Ver foto ampliada" }));

  await user.click(getDialog());

  expect(getDialog()).not.toHaveAttribute("open");
});
