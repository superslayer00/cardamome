import { describe, expect, it } from "vitest";
import { nextStatus } from "./orders";

describe("statut des commandes", () => {
  it("passe au statut suivant", () => {
    expect(nextStatus("en attente")).toBe("en préparation");
    expect(nextStatus("en préparation")).toBe("prête");
    expect(nextStatus("prête")).toBe("récupérée");
  });

  it("ne renvoie rien après le dernier statut", () => {
    expect(nextStatus("récupérée")).toBeNull();
  });
});
