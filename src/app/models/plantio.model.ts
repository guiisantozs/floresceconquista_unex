export type StatusPlantio = "planejado" | "realizado";

export interface Plantio {
  id: string;
  especieId: string;
  localizacao: string;
  data: string;
  observacao: string;
  status: StatusPlantio;
  dataConclusao?: string;
  exemplo?: boolean;
}

export type NovoPlantio = Omit<Plantio, "id" | "dataConclusao" | "exemplo">;

export interface DadosSalvos {
  versao: 1;
  plantios: Plantio[];
  meta: number;
  exemplosInicializados?: boolean;
}

export function hojeLocal(): string {
  const hoje = new Date();
  return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
}

export function dataValida(valor: unknown): valor is string {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor))
    return false;
  const [ano, mes, dia] = valor.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return (
    ano >= 1900 &&
    ano <= 9999 &&
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia
  );
}
