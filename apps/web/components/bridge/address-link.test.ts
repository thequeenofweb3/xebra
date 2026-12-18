import * as React from "react";
import { createElement, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { AddressField } from "./send-ui";

// The components are compiled here without the automatic JSX runtime, so they look for `React`.
vi.stubGlobal("React", React);

/** The address field's handling of a pasted payment link, run through the real component. */

const G = "GBZXN7PIRZGNMHGA7MUUUF4GWPY5AYPV6LY4UV2GL6VJGIQRXFDNMADI";
const WALLET = "0x8e23ee67d1332ad560396262c48ffbb01f93d052";

type Node = { type?: unknown; props?: { children?: unknown; onChange?: (e: unknown) => void } };

function textarea(node: unknown): Node | undefined {
  if (Array.isArray(node)) return node.map(textarea).find(Boolean);
  const el = node as Node | null | undefined;
  if (!el?.props) return undefined;
  return el.type === "textarea" ? el : textarea(el.props.children);
}

/** Mounts the field holding `start`, then, if `pasted` is given, pastes it in. */
function mount(start: string, pasted?: string) {
  let value = start;
  let sent = false;
  function Field() {
    const [held, setHeld] = useState(start);
    value = held;
    const tree = AddressField({ id: "to", label: "Receiver", value: held, onChange: setHeld });
    if (pasted !== undefined && !sent) {
      sent = true;
      textarea(tree)?.props?.onChange?.({ target: { value: pasted, style: {} } });
    }
    return tree;
  }
  const html = renderToStaticMarkup(createElement(Field));
  return { value, html };
}

describe("AddressField with a pasted payment link", () => {
  it("empties the field when it refuses a link, so the old address cannot be sent to", () => {
    const after = mount(G, `web+stellar:pay?destination=${G}&memo=abc`);
    expect(after.value).toBe("");
    expect(after.html).toContain('role="alert"');
  });

  it("keeps the link's notes when the form is mounted again for another chain", () => {
    const first = mount("", `ethereum:${WALLET}@42161?value=1`);
    expect(first.value).toBe(WALLET);
    // AutoTo changes To and a new form takes the address: nothing is carried but the value.
    expect(mount(WALLET).html).toContain("The link is for Arbitrum");
  });

  it("drops the notes once something else is put in the field", () => {
    mount("", `ethereum:${WALLET}@42161`);
    mount(WALLET, G);
    expect(mount(WALLET).html).not.toContain("The link is for Arbitrum");
  });
});
