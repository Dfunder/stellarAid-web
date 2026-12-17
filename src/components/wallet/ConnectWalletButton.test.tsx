import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConnectWalletButton } from "./ConnectWalletButton";
import { useWallet } from "./WalletProvider";

vi.mock("./WalletProvider", () => ({ useWallet: vi.fn() }));

const connect = vi.fn(async () => {});

beforeEach(() => {
  connect.mockReset();
  vi.mocked(useWallet).mockReturnValue({
    address: null,
    status: "disconnected",
    error: null,
    connect,
    disconnect: vi.fn(),
    setError: vi.fn(),
  });
});

describe("ConnectWalletButton", () => {
  it("does not start a second connection while one is in progress", async () => {
    let resolveConnect: (() => void) | undefined;
    connect.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          resolveConnect = resolve;
        }),
    );

    render(<ConnectWalletButton />);
    const button = screen.getByRole("button", { name: /connect wallet/i });

    fireEvent.click(button);
    fireEvent.click(button);

    expect(connect).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    await act(async () => {
      resolveConnect?.();
    });
  });

  it("renders the disconnected state and starts a connection on click", async () => {
    connect.mockResolvedValue(undefined);
    render(<ConnectWalletButton />);
    const button = screen.getByRole("button", { name: "Connect wallet" });
    expect(button).toBeEnabled();
    await act(async () => {
      fireEvent.click(button);
    });
    expect(connect).toHaveBeenCalledTimes(1);
  });

  it("renders the connecting label", () => {
    vi.mocked(useWallet).mockReturnValue({
      address: null, status: "connecting", error: null,
      connect, disconnect: vi.fn(), setError: vi.fn(),
    });
    render(<ConnectWalletButton />);
    const button = screen.getByRole("button", { name: "Connecting..." });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("renders the connected state and calls disconnect", () => {
    const disconnect = vi.fn();
    const address = "GABCDEFGHIJKLMNOPQRSTUVWXYZ234567ABCDEFGHIJKLMNOPQRSTUVW";
    vi.mocked(useWallet).mockReturnValue({
      address, status: "connected", error: null,
      connect, disconnect, setError: vi.fn(),
    });
    render(<ConnectWalletButton />);
    expect(screen.getByTitle(address)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /connect wallet/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Disconnect" }));
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it("renders the error message", () => {
    vi.mocked(useWallet).mockReturnValue({
      address: null, status: "disconnected", error: "Connection request was rejected in the wallet.",
      connect, disconnect: vi.fn(), setError: vi.fn(),
    });
    render(<ConnectWalletButton />);
    expect(screen.getByRole("alert")).toHaveTextContent("Connection request was rejected in the wallet.");
    expect(screen.getByRole("button", { name: "Connect wallet" })).toBeInTheDocument();
  });
});
