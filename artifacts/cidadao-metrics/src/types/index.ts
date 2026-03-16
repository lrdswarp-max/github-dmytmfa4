export interface Municipio {
  id: string;
  nome: string;
  estado: string;
}

export interface Secretaria {
  id: string;
  municipio_id: string;
  nome: string;
  categoria: string;
}

export interface Unidade {
  id: string;
  secretaria_id: string;
  nome: string;
  bairro?: string;
  zona?: string;
}

export interface Totem {
  id: string;
  codigo: string;
  tipo: 'institucional' | 'avulso';
  unidade_id: string | null;
  localizacao: string;
  zona?: string;
  status: string;
  ultimo_ping: string;
}

export interface Avaliacao {
  id: string;
  totem_id: string;
  tipo: 'atendimento' | 'mandato';
  nota: number; // 1-5
  nps_categoria: 'promotor' | 'neutro' | 'detrator' | null;
  tags: string[];
  comentario?: string;
  created_at: string;
}
