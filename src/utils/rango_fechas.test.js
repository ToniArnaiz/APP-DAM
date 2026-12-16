import { describe, expect, test } from "vitest";
import { rango_fechas } from "./rango_fechas.js";

describe("rango_fechas", () => {
    // Cada fila contiene fecha de inicio, fecha final y texto esperado.
    test.each([
        ["2026-01-01", "2026-01-31", "1 al 31 de Enero"],
        ["2026-02-01", "2026-02-28", "1 al 28 de Febrero"],
        ["2028-02-28", "2028-02-29", "28 al 29 de Febrero"],
        ["2026-03-05", "2026-03-05", "5 al 5 de Marzo"],
        ["2026-04-09", "2026-04-10", "9 al 10 de Abril"],
        ["2026-05-30", "2026-05-31", "30 al 31 de Mayo"],
        ["2026-06-01", "2026-06-30", "1 al 30 de Junio"],
        ["2026-07-02", "2026-07-08", "2 al 8 de Julio"],
        ["2026-08-15", "2026-08-25", "15 al 25 de Agosto"],
        ["2026-09-01", "2026-09-30", "1 al 30 de Septiembre"],
        ["2026-10-10", "2026-10-15", "10 al 15 de Octubre"],
        ["2026-11-29", "2026-11-30", "29 al 30 de Noviembre"],
        ["2026-12-24", "2026-12-31", "24 al 31 de Diciembre"],
    ])("mismo mes del %s al %s", (fecha_inicio, fecha_final, esperado) => {
        expect(rango_fechas({ fecha_inicio, fecha_final })).toBe(esperado);
    });

    test.each([
        ["2026-01-31", "2026-02-01", "31 de Enero al 1 de Febrero"],
        ["2026-02-28", "2026-03-01", "28 de Febrero al 1 de Marzo"],
        ["2028-02-29", "2028-03-01", "29 de Febrero al 1 de Marzo"],
        ["2026-04-30", "2026-05-01", "30 de Abril al 1 de Mayo"],
        ["2026-06-05", "2026-11-05", "5 de Junio al 5 de Noviembre"],
        ["2026-12-31", "2027-01-01", "31 de Diciembre al 1 de Enero"],
    ])("meses distintos del %s al %s", (fecha_inicio, fecha_final, esperado) => {
        expect(rango_fechas({ fecha_inicio, fecha_final })).toBe(esperado);
    });

    // La función actual compara solo el mes y omite los años.
    test("mantiene el formato corto para el mismo mes de años distintos", () => {
        const viaje = { fecha_inicio: "2026-05-10", fecha_final: "2027-05-15" };
        expect(rango_fechas(viaje)).toBe("10 al 15 de Mayo");
    });
});
