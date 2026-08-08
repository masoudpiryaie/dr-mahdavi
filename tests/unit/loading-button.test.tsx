import { render,screen } from "@testing-library/react";
import { describe,expect,it } from "vitest";
import { LoadingButton } from "@/components/loading/loading-system";
describe("LoadingButton",()=>{it("shows a busy disabled state",()=>{render(<LoadingButton loading loadingLabel="Sending...">Send</LoadingButton>);const button=screen.getByRole("button");expect(button).toBeDisabled();expect(button).toHaveAttribute("aria-busy","true");expect(screen.getByText("Sending...")).toBeInTheDocument();});});
