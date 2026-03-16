import { mockMunicipio, mockSecretarias, mockUnidades, mockTotens, mockAvaliacoes } from "../data/mockData";
import { Avaliacao, Secretaria, Totem, Unidade } from "../types";
import { isToday, isAfter, subDays, parseISO } from "date-fns";

// TODO: substituir por query Supabase em todas as funções abaixo
// quando VITE_USE_MOCK_DATA = false

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
  async getSecretarias(): Promise<(Secretaria & { unidades: Unidade[] })[]> {
    await delay(300);
    return mockSecretarias.map(sec => ({
      ...sec,
      unidades: mockUnidades.filter(u => u.secretaria_id === sec.id)
    }));
  },

  async getTotens(): Promise<Totem[]> {
    await delay(300);
    return mockTotens;
  },

  async getAvaliacoes(periodo: "hoje" | "7d" | "30d"): Promise<Avaliacao[]> {
    await delay(400);
    const now = new Date();
    
    return mockAvaliacoes.filter(av => {
      const date = parseISO(av.created_at);
      if (periodo === "hoje") return isToday(date);
      if (periodo === "7d") return isAfter(date, subDays(now, 7));
      return isAfter(date, subDays(now, 30));
    });
  }
};
