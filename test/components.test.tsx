import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RCInput } from "../src/components/RCInput";
import { NIFInput } from "../src/components/NIFInput";
import { AlgerianPhoneInput } from "../src/components/AlgerianPhoneInput";
import { WilayaSelect } from "../src/components/WilayaSelect";

describe("RCInput", () => {
  it("emits normalized value and validity", () => {
    const onChange = vi.fn();
    render(<RCInput onChange={onChange} placeholder="rc" />);
    fireEvent.change(screen.getByPlaceholderText("rc"), {
      target: { value: "16/16-0123456 B" },
    });
    const arg = onChange.mock.calls.at(-1)![0];
    expect(arg.validation.valid).toBe(true);
    expect(arg.normalized).toBe("16/16-0123456 B");
  });
});

describe("NIFInput", () => {
  it("caps to 15 digits and strips non-digits", () => {
    const onChange = vi.fn();
    render(<NIFInput onChange={onChange} placeholder="nif" />);
    fireEvent.change(screen.getByPlaceholderText("nif"), {
      target: { value: "00001600123456789999" },
    });
    const arg = onChange.mock.calls.at(-1)![0];
    expect(arg.value).toHaveLength(15);
    expect(arg.validation.valid).toBe(true);
  });
});

describe("AlgerianPhoneInput", () => {
  it("shows the +213 prefix and emits E.164 when valid", () => {
    const onChange = vi.fn();
    render(<AlgerianPhoneInput onChange={onChange} />);
    expect(screen.getByText("+213")).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText("661 23 45 67"), {
      target: { value: "0661234567" },
    });
    const arg = onChange.mock.calls.at(-1)![0];
    expect(arg.nsn).toBe("661234567");
    expect(arg.e164).toBe("+213661234567");
    expect(arg.validation.valid).toBe(true);
  });
});

describe("WilayaSelect", () => {
  it("renders a trigger with placeholder", () => {
    render(<WilayaSelect lang="en" placeholder="Pick" />);
    expect(screen.getByText("Pick")).toBeInTheDocument();
  });
});
