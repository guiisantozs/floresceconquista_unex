export interface Especie {
  id: string;
  nome: string;
  imagem: string;
  cor: string;
  descricaoImagem: string;
}

export const ESPECIES: readonly Especie[] = [
  {
    id: "jacaranda-mimoso",
    nome: "Jacarandá-mimoso",
    imagem: "assets/jacaranda-arvore.png",
    cor: "#eee6f4",
    descricaoImagem: "Ilustração conceitual de um jacarandá florido",
  },
  {
    id: "ipe-amarelo",
    nome: "Ipê-amarelo",
    imagem: "assets/botanical.svg",
    cor: "#f7efcd",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "ipe-roxo",
    nome: "Ipê-roxo",
    imagem: "assets/botanical.svg",
    cor: "#efe8f1",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "ipe-branco",
    nome: "Ipê-branco",
    imagem: "assets/botanical.svg",
    cor: "#edf1e8",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "quaresmeira",
    nome: "Quaresmeira",
    imagem: "assets/botanical.svg",
    cor: "#eee4f1",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "oiti",
    nome: "Oiti",
    imagem: "assets/botanical.svg",
    cor: "#e5eddb",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "sibipiruna",
    nome: "Sibipiruna",
    imagem: "assets/botanical.svg",
    cor: "#eef0d8",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "pau-brasil",
    nome: "Pau-brasil",
    imagem: "assets/botanical.svg",
    cor: "#f0e6d9",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "manaca-da-serra",
    nome: "Manacá-da-serra",
    imagem: "assets/botanical.svg",
    cor: "#ede5f0",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
  {
    id: "pata-de-vaca",
    nome: "Pata-de-vaca",
    imagem: "assets/botanical.svg",
    cor: "#e4efeb",
    descricaoImagem: "Desenho botânico genérico; não representa a espécie",
  },
];

export function especiePorId(id: string): Especie {
  return ESPECIES.find((especie) => especie.id === id) ?? ESPECIES[0];
}
