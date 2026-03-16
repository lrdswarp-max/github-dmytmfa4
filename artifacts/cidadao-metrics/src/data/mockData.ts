import { format, subDays } from "date-fns";
import { Municipio, Secretaria, Unidade, Totem, Avaliacao } from "../types";

export const mockMunicipio: Municipio = { id: 'mun-1', nome: 'São Paulo', estado: 'SP' };

export const mockSecretarias: Secretaria[] = [
  { id: 'sec-1', municipio_id: 'mun-1', nome: 'Secretaria de Saúde', categoria: 'saude' },
  { id: 'sec-2', municipio_id: 'mun-1', nome: 'Secretaria de Educação', categoria: 'educacao' },
  { id: 'sec-3', municipio_id: 'mun-1', nome: 'Assistência Social', categoria: 'assistencia' },
  { id: 'sec-4', municipio_id: 'mun-1', nome: 'Administração', categoria: 'administracao' },
  { id: 'sec-5', municipio_id: 'mun-1', nome: 'Fazenda', categoria: 'fazenda' },
  { id: 'sec-6', municipio_id: 'mun-1', nome: 'Obras', categoria: 'obras' },
  { id: 'sec-7', municipio_id: 'mun-1', nome: 'Transporte', categoria: 'transporte' },
  { id: 'sec-8', municipio_id: 'mun-1', nome: 'Cultura e Esporte', categoria: 'cultura' },
];

export const mockUnidades: Unidade[] = [
  { id: 'uni-1', secretaria_id: 'sec-1', nome: 'UBS Centro', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-2', secretaria_id: 'sec-1', nome: 'UBS Jardim Norte', bairro: 'Jardim Norte', zona: 'Norte' },
  { id: 'uni-3', secretaria_id: 'sec-1', nome: 'Hospital Municipal', bairro: 'Vila Nova', zona: 'Sul' },
  { id: 'uni-4', secretaria_id: 'sec-1', nome: 'UPA Leste', bairro: 'Bairro Leste', zona: 'Leste' },
  { id: 'uni-5', secretaria_id: 'sec-1', nome: 'CAPS', bairro: 'Centro', zona: 'Centro' },
  
  { id: 'uni-6', secretaria_id: 'sec-2', nome: 'EMEF Dom Pedro', bairro: 'Vila Imperial', zona: 'Oeste' },
  { id: 'uni-7', secretaria_id: 'sec-2', nome: 'EMEF Santos Dumont', bairro: 'Aeroporto', zona: 'Sul' },
  { id: 'uni-8', secretaria_id: 'sec-2', nome: 'CEMEI Girassol', bairro: 'Jardim Flores', zona: 'Leste' },
  { id: 'uni-9', secretaria_id: 'sec-2', nome: 'CEI Arco-Íris', bairro: 'Vila Colorida', zona: 'Norte' },

  { id: 'uni-10', secretaria_id: 'sec-3', nome: 'CRAS Norte', bairro: 'Jardim Norte', zona: 'Norte' },
  { id: 'uni-11', secretaria_id: 'sec-3', nome: 'CRAS Sul', bairro: 'Vila Sul', zona: 'Sul' },
  { id: 'uni-12', secretaria_id: 'sec-3', nome: 'CREAS Central', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-13', secretaria_id: 'sec-3', nome: 'Abrigo Municipal', bairro: 'Vila Esperança', zona: 'Leste' },

  { id: 'uni-14', secretaria_id: 'sec-4', nome: 'Prefeitura Sede', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-15', secretaria_id: 'sec-4', nome: 'Protocolo Geral', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-16', secretaria_id: 'sec-4', nome: 'Ouvidoria', bairro: 'Centro', zona: 'Centro' },

  { id: 'uni-17', secretaria_id: 'sec-5', nome: 'Atendimento Fiscal', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-18', secretaria_id: 'sec-5', nome: 'IPTU/ISS', bairro: 'Centro', zona: 'Centro' },

  { id: 'uni-19', secretaria_id: 'sec-6', nome: 'Secretaria de Obras', bairro: 'Distrito Industrial', zona: 'Oeste' },
  { id: 'uni-20', secretaria_id: 'sec-6', nome: 'Habitação', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-21', secretaria_id: 'sec-6', nome: 'Meio Ambiente', bairro: 'Parque Verde', zona: 'Sul' },

  { id: 'uni-22', secretaria_id: 'sec-7', nome: 'Terminal Central', bairro: 'Centro', zona: 'Centro' },
  { id: 'uni-23', secretaria_id: 'sec-7', nome: 'Mobilidade Urbana', bairro: 'Vila Viária', zona: 'Leste' },

  { id: 'uni-24', secretaria_id: 'sec-8', nome: 'Centro Cultural', bairro: 'Centro Histórico', zona: 'Centro' },
  { id: 'uni-25', secretaria_id: 'sec-8', nome: 'CEU das Artes', bairro: 'Jardim Cultura', zona: 'Norte' },
  { id: 'uni-26', secretaria_id: 'sec-8', nome: 'Ginásio Municipal', bairro: 'Vila Olímpica', zona: 'Oeste' },
];

export const mockTotens: Totem[] = [
  ...mockUnidades.map((u, i) => ({
    id: `tot-${i+1}`,
    codigo: `TOT-${(i+1).toString().padStart(3, '0')}`,
    tipo: 'institucional' as const,
    unidade_id: u.id,
    localizacao: u.nome,
    zona: u.zona,
    status: i === 3 || i === 12 ? 'offline' : 'online',
    ultimo_ping: i === 3 || i === 12 
      ? new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() 
      : new Date().toISOString()
  })),
  { id: 'tot-a1', codigo: 'AV-001', tipo: 'avulso', unidade_id: null, localizacao: 'Praça Central', zona: 'Centro', status: 'online', ultimo_ping: new Date().toISOString() },
  { id: 'tot-a2', codigo: 'AV-002', tipo: 'avulso', unidade_id: null, localizacao: 'Feira Livre', zona: 'Norte', status: 'online', ultimo_ping: new Date().toISOString() },
  { id: 'tot-a3', codigo: 'AV-003', tipo: 'avulso', unidade_id: null, localizacao: 'Evento Municipal', zona: 'Sul', status: 'offline', ultimo_ping: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
];

const posTags = ['bom_atendimento', 'atendimento_cordial', 'boa_estrutura', 'resolucao_problema'];
const negTags = ['tempo_espera', 'demora', 'falta_vaga', 'sem_resposta', 'infraestrutura', 'limpeza'];

const generateMockAvaliacoes = (): Avaliacao[] => {
  const result: Avaliacao[] = [];
  let idCounter = 1;

  // deterministic generation to avoid UI jumps on re-renders
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const d = subDays(today, i);
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const baseVolume = isWeekend ? 30 : 150;
    const volume = baseVolume + (Math.sin(i) * 20);

    for (let j = 0; j < volume; j++) {
      // Deterministic pseudo-randomness based on i and j
      const r1 = Math.abs(Math.sin(i * 100 + j)) * 100;
      const r2 = Math.abs(Math.cos(i * 50 + j * 2)) * 100;

      const totem = mockTotens[Math.floor((r1 % mockTotens.length))];
      const isMandato = totem.tipo === 'avulso';
      
      let scoreProb = r2;
      let nota = 5;

      // specific distributions based on domain
      if (isMandato) {
        if (scoreProb < 40) nota = Math.floor(r1 % 2) + 1; // 1-2
        else if (scoreProb < 60) nota = Math.floor(r1 % 2) + 3; // 3-4
        else nota = 5;
      } else {
        const unidade = mockUnidades.find(u => u.id === totem.unidade_id);
        const secretaria = mockSecretarias.find(s => s.id === unidade?.secretaria_id);
        
        let targetSat = 65; // default
        if (secretaria?.categoria === 'educacao' || secretaria?.categoria === 'cultura') targetSat = 80;
        if (secretaria?.categoria === 'saude' || secretaria?.categoria === 'obras') targetSat = 50;

        if (scoreProb > targetSat) {
          nota = Math.floor(r1 % 3) + 1; // 1-3
        } else {
          nota = Math.floor(r1 % 2) + 4; // 4-5
        }
      }

      let nps: 'promotor'|'neutro'|'detrator' = 'promotor';
      if (nota <= 2) nps = 'detrator';
      else if (nota <= 4) nps = 'neutro';

      const tgs = [];
      let comentario = undefined;

      if (nps === 'detrator') {
        tgs.push(negTags[Math.floor(r1 % negTags.length)]);
        if (r1 > 50) comentario = "Muito insatisfeito com o " + tgs[0].replace('_', ' ');
      } else if (nps === 'promotor') {
        tgs.push(posTags[Math.floor(r1 % posTags.length)]);
        if (r1 > 80) comentario = "Ótimo " + tgs[0].replace('_', ' ');
      }

      // Add a time spread within the day
      const hour = 8 + Math.floor(r2 % 10);
      const min = Math.floor(r1 % 60);
      d.setHours(hour, min, 0, 0);

      result.push({
        id: `av-${idCounter++}`,
        totem_id: totem.id,
        tipo: isMandato ? 'mandato' : 'atendimento',
        nota,
        nps_categoria: nps,
        tags: tgs,
        comentario,
        created_at: d.toISOString()
      });
    }
  }

  return result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
};

export const mockAvaliacoes = generateMockAvaliacoes();
