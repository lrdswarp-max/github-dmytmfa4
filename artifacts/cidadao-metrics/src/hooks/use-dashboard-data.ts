import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { useFilter } from "../context/FilterContext";

export function useDashboardData() {
  const { period } = useFilter();

  const secretariasQuery = useQuery({
    queryKey: ['secretarias'],
    queryFn: () => api.getSecretarias(),
  });

  const totensQuery = useQuery({
    queryKey: ['totens'],
    queryFn: () => api.getTotens(),
  });

  const avaliacoesQuery = useQuery({
    queryKey: ['avaliacoes', period],
    queryFn: () => api.getAvaliacoes(period),
  });

  return {
    secretarias: secretariasQuery.data || [],
    totens: totensQuery.data || [],
    avaliacoes: avaliacoesQuery.data || [],
    isLoading: secretariasQuery.isLoading || totensQuery.isLoading || avaliacoesQuery.isLoading,
  };
}
