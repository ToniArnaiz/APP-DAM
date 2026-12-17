import { describe, expect, test } from "vitest";
import { formatearImporte } from "./formatearImporte.js";

describe("formatearImporte", () => {
  // Cada fila contiene el importe, el símbolo y el resultado esperado.
  test.each([
    [120, "€", "120,00\u00a0€"],
    [25.5, "€", "25,50\u00a0€"],
    [0, "€", "0,00\u00a0€"],
    [-50, "€", "-50,00\u00a0€"],
    [12.456, "€", "12,46\u00a0€"],
    [1500, "€", "1.500,00\u00a0€"],
    [100, "$", "100,00\u00a0$"],
    [75.5, "£", "75,50\u00a0£"],
  ])("formatea %s con el símbolo %s", (importe, simbolo, esperado) => {
    expect(formatearImporte(importe, simbolo)).toBe(esperado);
  });
});
