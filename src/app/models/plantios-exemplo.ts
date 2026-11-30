import { Plantio } from "./plantio.model";

export function criarPlantiosExemplo(): Plantio[] {
  return [
    {
      id: "exemplo-ipe-roxo-recreio",
      especieId: "ipe-roxo",
      localizacao: "Rua Leôncio, Recreio — Vitória da Conquista",
      data: "2026-11-14",
      observacao:
        "Exemplo baseado no plantio real do ipê-roxo no Recreio, em 14 de novembro de 2026. Cópia independente para explorar o caderno acadêmico.",
      status: "realizado",
      exemplo: true,
    },
    {
      id: "exemplo-ipe-amarelo-jurema",
      especieId: "ipe-amarelo",
      localizacao: "Rua Humberto de Campos, Jurema — Vitória da Conquista",
      data: "2026-10-03",
      observacao:
        "Exemplo baseado no plantio real do ipê-amarelo da Jurema, em 3 de outubro de 2026. A muda tinha aproximadamente 1,60 m no registro inicial.",
      status: "realizado",
      exemplo: true,
    },
    {
      id: "exemplo-jacaranda-jurema",
      especieId: "jacaranda-mimoso",
      localizacao: "Rua Humberto de Campos, Jurema — Vitória da Conquista",
      data: "2026-09-26",
      observacao:
        "Exemplo baseado no plantio real do jacarandá-mimoso da Jurema, em 26 de setembro de 2026. A muda tinha aproximadamente 50 cm no registro inicial.",
      status: "realizado",
      exemplo: true,
    },
  ];
}
