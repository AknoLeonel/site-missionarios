"use client";

import { motion } from "framer-motion";
import { FileText, ExternalLink, FolderOpen, Landmark } from "lucide-react";

// ============================================================================
// DADOS — Transferegov / Painel Discricionárias e Legais (CNPJ 44.441.844/0001-43)
// Fonte: planilha exportada do painel dd-publico.serpro.gov.br
// ============================================================================

export const CNPJ = "44.441.844/0001-43";
export const DADOS_ATUALIZADOS_EM = "16/12/2026";

const PAINEL_URL =
  "https://dd-publico.serpro.gov.br/extensions/painel/DiscricionariasInicio.html";

const TRANSFEREGOV = (id: number) =>
  `https://discricionarias.transferegov.sistema.gov.br/voluntarias/ConsultarProposta/ResultadoDaConsultaDePropostaDetalharProposta.do?idProposta=${id}&Usr=guest&Pwd=guest`;

export interface Instrumento {
  numero: string;
  objeto: string;
  orgao: string;
  situacao: string;
  emExecucao: boolean;
  inicio: string;
  fim: string;
  valorGlobal: number;
  valorLiberado: number;
  link: string;
}

export const INSTRUMENTOS: Instrumento[] = [
  {
    numero: "7AAAPO",
    objeto: "Implementação e Desenvolvimento do Projeto Melhor Versão, no Distrito Federal",
    orgao: "Ministério do Esporte",
    situacao: "Em execução",
    emExecucao: true,
    inicio: "30/07/2026",
    fim: "30/07/2027",
    valorGlobal: 196000,
    valorLiberado: 0,
    link: TRANSFEREGOV(2215765),
  },
  {
    numero: "993948",
    objeto: "Projeto Imersão Fulldome na Escola, para estudantes de escolas públicas do Distrito Federal",
    orgao: "Ministério da Cultura",
    situacao: "Em execução",
    emExecucao: true,
    inicio: "29/05/2026",
    fim: "26/01/2027",
    valorGlobal: 100000,
    valorLiberado: 100000,
    link: TRANSFEREGOV(2183424),
  },
  {
    numero: "993387",
    objeto: "Realização do Evento Futebol União Social no Distrito Federal",
    orgao: "Ministério do Esporte",
    situacao: "Prestação de contas enviada para análise",
    emExecucao: false,
    inicio: "03/06/2026",
    fim: "03/09/2026",
    valorGlobal: 196000,
    valorLiberado: 196000,
    link: TRANSFEREGOV(2189388),
  },
  {
    numero: "992769",
    objeto: "Realização do Evento Copa União Satélite no Distrito Federal",
    orgao: "Ministério do Esporte",
    situacao: "Prestação de contas enviada para análise",
    emExecucao: false,
    inicio: "08/06/2026",
    fim: "13/09/2026",
    valorGlobal: 392000,
    valorLiberado: 392000,
    link: TRANSFEREGOV(2177285),
  },
  {
    numero: "975323",
    objeto: "Realização do Evento Torneio Expansão Society no Distrito Federal",
    orgao: "Ministério do Esporte",
    situacao: "Prestação de contas em análise",
    emExecucao: false,
    inicio: "22/12/2025",
    fim: "06/04/2026",
    valorGlobal: 98000,
    valorLiberado: 98000,
    link: TRANSFEREGOV(2087674),
  },
  {
    numero: "968401",
    objeto: "Realização do Evento Futebol 7 da 2ª Copa Lite da Expansão no Distrito Federal",
    orgao: "Ministério do Esporte",
    situacao: "Prestação de contas em análise",
    emExecucao: false,
    inicio: "31/12/2024",
    fim: "30/06/2025",
    valorGlobal: 100000,
    valorLiberado: 100000,
    link: TRANSFEREGOV(1997488),
  },
];

// Indicadores do painel (propostas apresentadas / aprovadas)
const PROPOSTAS_APRESENTADAS = 8;
const PROPOSTAS_APROVADAS = 6;

interface Documento {
  tipo: string;
  titulo: string;
  anoBase?: string;
  link: string;
}

const DOCUMENTOS: Documento[] = [
  {
    tipo: "Documento",
    titulo: "Estatuto Social",
    link: "https://drive.google.com/file/d/1R7MT5ocRpeZh_Qa8fv6JtWu4fKKAJ1Wh/view",
  },
  {
    tipo: "Ata",
    titulo: "Ata de Constituição e Estatuto Registrados",
    link: "https://drive.google.com/file/d/1sMSP-q9uu8VRsfgWJnVNtw7tbOPeOUbX/view",
  },
  {
    tipo: "Edital",
    titulo: "Edital de Convocação – Assembleia Geral Ordinária",
    anoBase: "2025",
    link: "https://drive.google.com/file/d/1F3JSxuSQ_A4B-8H9XNGP2SCleFB1eaoh/view",
  },
  {
    tipo: "Ata",
    titulo: "Ata de Assembleia Geral – Eleição da Diretoria 2025-2027",
    anoBase: "2025",
    link: "https://drive.google.com/file/d/1Rp1a5I8G8VaAyVbP5jGvISWafFgBmwsJ/view",
  },
  {
    tipo: "Termo",
    titulo: "Termo de Posse da Diretoria 2025-2027",
    anoBase: "2025",
    link: "https://drive.google.com/file/d/1Sb1Hb1_OFLhpFWJ7W0-tNk9UPqdzU8EF/view",
  },
];

const PASTA_DOCUMENTOS =
  "https://drive.google.com/drive/folders/1YqTrX1ETeAKXvlBqBcWjLjD2MQC7t2uB";

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

// ============================================================================
// PAINEL DE PARCERIAS (Transferegov)
// ============================================================================

export function PainelParcerias() {
  const totalGlobal = INSTRUMENTOS.reduce((s, i) => s + i.valorGlobal, 0);
  const totalLiberado = INSTRUMENTOS.reduce((s, i) => s + i.valorLiberado, 0);
  const emExecucao = INSTRUMENTOS.filter((i) => i.emExecucao).length;
  const taxaAprovacao = Math.round((PROPOSTAS_APROVADAS / PROPOSTAS_APRESENTADAS) * 100);

  const kpis = [
    { label: "Propostas apresentadas", value: String(PROPOSTAS_APRESENTADAS) },
    { label: "Propostas aprovadas", value: `${taxaAprovacao}%` },
    { label: "Instrumentos assinados", value: String(INSTRUMENTOS.length) },
    { label: "Valor global", value: brl(totalGlobal) },
  ];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-5">
        <h3 className="font-semibold text-neutral-900 flex items-center gap-2">
          <Landmark size={16} className="text-blue-900" /> Parcerias com a União
        </h3>
        <span className="text-xs text-neutral-500">
          CNPJ {CNPJ} · Atualizado em: {DADOS_ATUALIZADOS_EM}
        </span>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-neutral-200 bg-gradient-to-br from-white to-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">{k.label}</p>
            <p className="font-serif text-xl sm:text-3xl text-neutral-900 tabular-nums whitespace-nowrap">{k.value}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-neutral-500 mb-3">
        {brl(totalLiberado)} liberados · {emExecucao} em execução · {INSTRUMENTOS.length - emExecucao} em prestação de contas
      </p>

      <ul className="divide-y divide-neutral-100 border-t border-neutral-100">
        {INSTRUMENTOS.map((inst) => (
          <li key={inst.numero} className="py-4 grid sm:grid-cols-[1fr_auto] gap-3 sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Termo de Fomento Nº {inst.numero}
                </span>
                <span
                  className={
                    inst.emExecucao
                      ? "text-[10px] font-semibold rounded-full px-2 py-0.5 bg-green-50 text-green-700"
                      : "text-[10px] font-semibold rounded-full px-2 py-0.5 bg-amber-50 text-amber-700"
                  }
                >
                  {inst.situacao}
                </span>
              </div>
              <p className="text-sm font-medium text-neutral-900 leading-snug">{inst.objeto}</p>
              <p className="text-xs text-neutral-500 mt-1">
                {inst.orgao} · Vigência {inst.inicio} a {inst.fim}
              </p>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
              <span className="font-serif text-lg text-neutral-900 tabular-nums">{brl(inst.valorGlobal)}</span>
              <a
                href={inst.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 hover:underline underline-offset-4"
              >
                Ver no Transferegov <ExternalLink size={12} />
              </a>
            </div>
          </li>
        ))}
      </ul>

      <a
        href={PAINEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-blue-900"
      >
        Fonte: Painel Discricionárias e Legais (Transferegov) <ExternalLink size={12} />
      </a>
    </div>
  );
}

// ============================================================================
// DOCUMENTOS INSTITUCIONAIS
// ============================================================================

export function DocumentosInstitucionais() {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-5">
        <h3 className="font-semibold text-neutral-900">Documentos Institucionais</h3>
        <span className="text-xs text-neutral-500">Atualizado em: {DADOS_ATUALIZADOS_EM}</span>
        <span className="font-semibold text-neutral-900 text-sm">Acesso público</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {DOCUMENTOS.map((doc, i) => (
          <motion.div
            key={doc.link}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-neutral-200 bg-gradient-to-br from-white to-slate-100 p-4 flex flex-col"
          >
            <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">{doc.tipo}</span>
            <p className="font-semibold text-neutral-900 leading-snug mt-0.5">{doc.titulo}</p>
            <p className="text-xs text-neutral-500 mt-0.5">
              {doc.anoBase ? `Ano-base: ${doc.anoBase}` : "Acesso público"}
            </p>
            <a
              href={doc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 self-start inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 hover:border-blue-900 hover:text-blue-900 transition-colors"
            >
              <FileText size={13} className="text-neutral-400" /> Ver documento
            </a>
          </motion.div>
        ))}
      </div>

      <a
        href={PASTA_DOCUMENTOS}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-blue-700 underline decoration-blue-200 underline-offset-4"
      >
        <FolderOpen size={16} /> Pasta com todos os documentos
      </a>
    </div>
  );
}
