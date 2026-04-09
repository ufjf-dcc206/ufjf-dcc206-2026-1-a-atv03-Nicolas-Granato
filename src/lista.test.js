import { expect, it } from "vitest";
import { getLista, limpaLista } from "./lista.js";

it("deve ter elementos iniciais", () => {
    const lista = getLista();
    expect(lista.length).toBe(3);
});

it("deve ter 0 elementos após limpar a lista", () => {
    const lista = getLista();
    limpaLista();
    expect(lista.length).toBe(0);
});