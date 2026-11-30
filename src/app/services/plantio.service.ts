import { computed, Injectable, signal } from "@angular/core";
import { ESPECIES } from "../models/especie.model";
import { criarPlantiosExemplo } from "../models/plantios-exemplo";
import {
  DadosSalvos,
  dataValida,
  hojeLocal,
  NovoPlantio,
  Plantio,
} from "../models/plantio.model";

export const CHAVE_STORAGE = "floresce-conquista-academico:v1";
const META_INICIAL = 10;

@Injectable({ providedIn: "root" })
export class PlantioService {
  private readonly registros = signal<readonly Plantio[]>([]);
  private readonly metaPessoal = signal(META_INICIAL);
  readonly avisoPersistencia = signal("");
  readonly plantios = this.registros.asReadonly();
  readonly meta = this.metaPessoal.asReadonly();
  readonly total = computed(() => this.plantios().length);
  readonly exemplos = computed(
    () => this.plantios().filter((plantio) => plantio.exemplo === true).length,
  );
  readonly realizados = computed(
    () =>
      this.plantios().filter((plantio) => plantio.status === "realizado")
        .length,
  );
  readonly planejados = computed(() => this.total() - this.realizados());
  readonly especiesRegistradas = computed(
    () => new Set(this.plantios().map((plantio) => plantio.especieId)).size,
  );
  readonly especiesPlantadas = computed(
    () =>
      new Set(
        this.plantios()
          .filter((plantio) => plantio.status === "realizado")
          .map((plantio) => plantio.especieId),
      ).size,
  );
  readonly progresso = computed(() =>
    Math.min(100, Math.round((this.realizados() / this.meta()) * 100)),
  );
  readonly percentualConcluido = computed(() =>
    this.total() ? Math.round((this.realizados() / this.total()) * 100) : 0,
  );

  constructor() {
    this.carregarDados();
  }

  adicionar(dados: NovoPlantio): void {
    const registro: Plantio = {
      ...dados,
      id: crypto.randomUUID(),
      localizacao: dados.localizacao.trim(),
      observacao: dados.observacao.trim(),
    };
    if (!this.registroValido(registro))
      throw new Error(
        "Confira a espécie, a localização e a data. Plantios realizados não podem ter data futura.",
      );
    this.registros.update((registros) => [registro, ...registros]);
    this.salvarDados();
  }

  concluir(id: string): void {
    this.registros.update((registros) =>
      registros.map((registro) =>
        registro.id === id && registro.status === "planejado"
          ? { ...registro, status: "realizado", dataConclusao: hojeLocal() }
          : registro,
      ),
    );
    this.salvarDados();
  }

  remover(id: string): void {
    this.registros.update((registros) =>
      registros.filter((registro) => registro.id !== id),
    );
    this.salvarDados();
  }

  definirMeta(meta: number): void {
    if (!Number.isInteger(meta) || meta < 1 || meta > 10000)
      throw new Error("Use uma meta inteira entre 1 e 10.000 árvores.");
    this.metaPessoal.set(meta);
    this.salvarDados();
  }

  private salvarDados(): void {
    const dados: DadosSalvos = {
      versao: 1,
      plantios: [...this.plantios()],
      meta: this.meta(),
      exemplosInicializados: true,
    };
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dados));
      this.avisoPersistencia.set("");
    } catch {
      this.avisoPersistencia.set(
        "O navegador não permitiu salvar. As alterações estão apenas nesta sessão e serão perdidas ao fechar ou recarregar. Verifique o espaço e as permissões de armazenamento.",
      );
    }
  }

  private carregarDados(): void {
    try {
      const texto = localStorage.getItem(CHAVE_STORAGE);
      if (texto === null) {
        this.registros.set(criarPlantiosExemplo());
        this.salvarDados();
        return;
      }
      const dados: unknown = JSON.parse(texto);
      if (
        !dados ||
        typeof dados !== "object" ||
        !("versao" in dados) ||
        dados.versao !== 1 ||
        !("plantios" in dados) ||
        !Array.isArray(dados.plantios)
      ) {
        throw new Error("Formato incompatível");
      }
      const ids = new Set<string>();
      const validos = dados.plantios.filter(
        (item: unknown): item is Plantio => {
          if (!this.registroValido(item) || ids.has(item.id)) return false;
          ids.add(item.id);
          return true;
        },
      );
      this.registros.set(validos);
      const metaValida =
        "meta" in dados &&
        typeof dados.meta === "number" &&
        Number.isInteger(dados.meta) &&
        dados.meta >= 1 &&
        dados.meta <= 10000;
      if (metaValida) this.metaPessoal.set(dados.meta as number);
      if (validos.length !== dados.plantios.length || !metaValida) {
        this.avisoPersistencia.set(
          "Parte dos dados salvos estava inválida. Apenas os registros válidos foram carregados; a meta inválida volta para 10. O armazenamento só será atualizado na próxima alteração.",
        );
      } else if (
        !("exemplosInicializados" in dados) ||
        dados.exemplosInicializados !== true
      ) {
        const exemplosNovos = criarPlantiosExemplo().filter(
          (exemplo) => !ids.has(exemplo.id),
        );
        this.registros.set([...validos, ...exemplosNovos]);
        this.salvarDados();
      }
    } catch {
      this.avisoPersistencia.set(
        "Não foi possível ler os dados salvos. O caderno abriu vazio e a meta voltou para 10. O conteúdo anterior só será substituído quando você salvar uma alteração.",
      );
    }
  }

  private registroValido(item: unknown): item is Plantio {
    if (!item || typeof item !== "object") return false;
    const valor = item as Record<string, unknown>;
    return (
      typeof valor["id"] === "string" &&
      valor["id"].length > 0 &&
      valor["id"].length <= 100 &&
      ESPECIES.some((especie) => especie.id === valor["especieId"]) &&
      typeof valor["localizacao"] === "string" &&
      valor["localizacao"].trim().length > 0 &&
      valor["localizacao"].length <= 160 &&
      typeof valor["observacao"] === "string" &&
      valor["observacao"].length <= 500 &&
      (valor["exemplo"] === undefined ||
        typeof valor["exemplo"] === "boolean") &&
      dataValida(valor["data"]) &&
      (valor["status"] === "planejado" ||
        (valor["status"] === "realizado" &&
          (valor["dataConclusao"]
            ? dataValida(valor["dataConclusao"]) &&
              valor["dataConclusao"] <= hojeLocal()
            : valor["data"] <= hojeLocal()))) &&
      (valor["dataConclusao"] === undefined ||
        (valor["status"] === "realizado" && dataValida(valor["dataConclusao"])))
    );
  }
}
