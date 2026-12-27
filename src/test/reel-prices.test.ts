import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { reelPrices, reelOptions } from "../components/reel-prices";

describe("Tarifs validés par taille de bobine", () => {
  it("petite de 7,5 cm : 10 €", () => {
    assert.deepEqual(reelPrices[0], { name: "Petite bobine", diameter: "7,5 cm", price: 10 });
  });
  it("moyenne de 12,5 cm : 14 €", () => {
    assert.deepEqual(reelPrices[1], { name: "Moyenne bobine", diameter: "12,5 cm", price: 14 });
  });
  it("grande de 18 cm : 18 €", () => {
    assert.deepEqual(reelPrices[2], { name: "Grande bobine", diameter: "18 cm", price: 18 });
  });
  it("envoi et retour Mondial Relay : 5 €", () => {
    assert.deepEqual(reelOptions[0], { name: "Envoi et retour suivi (Mondial Relay)", price: 5 });
  });
  it("clé USB : 10 €", () => {
    assert.deepEqual(reelOptions[1], { name: "rendu sur clé USB", price: 10 });
  });
});
