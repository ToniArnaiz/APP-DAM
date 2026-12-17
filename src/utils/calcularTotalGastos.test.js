import { describe, expect, test } from "vitest";
import { calcularTotalGastos } from "./calcularTotalGastos.js";

describe("calcularTotalGastos — Guillem (Sprint 3)", () => {
    test("devuelve cero cuando no hay gastos", () => {
        expect(calcularTotalGastos([])).toBe(0);
    });

    test("devuelve cero si la lista aún no se ha cargado", () => {
        expect(calcularTotalGastos(null)).toBe(0);
    });

    test("suma gastos numéricos y gastos guardados como texto", () => {
        const gastos = [
            { id: 1, precio: 12.5 },
            { id: 2, precio: "7.30" },
            { id: 3, precio: 10 },
        ];
        expect(calcularTotalGastos(gastos)).toBeCloseTo(29.8, 2);
    });

    test("considera cero los precios vacíos o nulos", () => {
        const gastos = [
            { precio: null },
            { precio: "" },
            { precio: 5 },
        ];
        expect(calcularTotalGastos(gastos)).toBe(5);
    });

    test("respeta los valores negativos (devoluciones)", () => {
        expect(calcularTotalGastos([{ precio: 25 }, { precio: -5 }])).toBe(20);
    });

    test("no modifica los datos de entrada", () => {
        const gastos = [{ precio: 20 }, { precio: "15" }];
        const copia = gastos.map((gasto) => ({ ...gasto }));
        calcularTotalGastos(gastos);
        expect(gastos).toEqual(copia);
    });
});
