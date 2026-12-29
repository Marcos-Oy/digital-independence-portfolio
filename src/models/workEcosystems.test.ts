import { describe, expect, it } from "vitest";
import { recommendEcosystem } from "./workEcosystems";

const base = { herramientas: "mezcla", documentos: "poco", programas: "nose", internet: "estable", tareas: "oficina" };

describe("recommendEcosystem", () => {
  it("no recomienda si falta una respuesta", () => {
    expect(recommendEcosystem({ herramientas: "office" })).toBeNull();
  });
  it("sugiere Microsoft y Windows cuando dependen de Excel y programas de escritorio", () => {
    expect(recommendEcosystem({ herramientas: "office", documentos: "archivos", programas: "si", internet: "inestable", tareas: "oficina" }))
      .toEqual({ ecosystem: "microsoft", device: "windows" });
  });
  it("sugiere Google y Chromebook cuando todo es web", () => {
    expect(recommendEcosystem({ herramientas: "navegador", documentos: "juntos", programas: "no", internet: "estable", tareas: "web" }))
      .toEqual({ ecosystem: "google", device: "chromebook" });
  });
  it("declara empate si las respuestas no inclinan la balanza", () => {
    expect(recommendEcosystem(base)?.ecosystem).toBe("empate");
  });
  it("prioriza Windows sobre MacBook si hay programas que lo exigen", () => {
    expect(recommendEcosystem({ ...base, tareas: "diseno", programas: "si" })?.device).toBe("windows");
    expect(recommendEcosystem({ ...base, tareas: "diseno", programas: "no" })?.device).toBe("macbook");
  });
});
