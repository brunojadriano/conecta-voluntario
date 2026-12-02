import type { Interest, Opportunity, User } from "../types";

export const initialUsers: User[] = [
  {
    id: "org-1",
    name: "Instituto Laços do Vale",
    email: "organizacao@exemplo.com",
    phone: "(47) 90000-0101",
    password: "123456",
    role: "ORGANIZATION",
  },
  {
    id: "org-2",
    name: "Coletivo Maré Viva",
    email: "mare@exemplo.com",
    phone: "(47) 90000-0102",
    password: "123456",
    role: "ORGANIZATION",
  },
  {
    id: "vol-1",
    name: "Marina Costa",
    email: "voluntario@exemplo.com",
    phone: "(47) 90000-0201",
    password: "123456",
    role: "VOLUNTEER",
  },
  {
    id: "vol-2",
    name: "Lucas Vieira",
    email: "lucas@exemplo.com",
    phone: "(47) 90000-0202",
    password: "123456",
    role: "VOLUNTEER",
  },
  {
    id: "vol-3",
    name: "Ana Ribeiro",
    email: "ana@exemplo.com",
    phone: "(47) 90000-0203",
    password: "123456",
    role: "VOLUNTEER",
  },
];

export const initialOpportunities: Opportunity[] = [
  {
    id: "opp-1",
    organizationId: "org-1",
    title: "Campanha de arrecadação de alimentos",
    description:
      "Ajude a receber doações, conferir os alimentos e montar cestas para famílias da comunidade. Nossa equipe orientará a separação e a distribuição das cestas.",
    volunteersNeeded: 8,
    contact: "organizacao@exemplo.com • (47) 90000-0101",
  },
  {
    id: "opp-2",
    organizationId: "org-1",
    title: "Apoio em atividades educativas",
    description:
      "Acompanhe crianças em rodas de leitura e jogos de matemática. Você trabalhará em dupla com um educador e ajudará a preparar os materiais de cada atividade.",
    volunteersNeeded: 4,
    contact: "organizacao@exemplo.com",
  },
  {
    id: "opp-3",
    organizationId: "org-2",
    title: "Mutirão de limpeza ambiental",
    description:
      "Participe da coleta e da separação de resíduos nas margens do rio. O coletivo fornecerá luvas, sacos e orientações para o descarte adequado.",
    volunteersNeeded: 12,
    contact: "mare@exemplo.com",
  },
  {
    id: "opp-4",
    organizationId: "org-2",
    title: "Recreação infantil",
    description:
      "Ajude a organizar jogos cooperativos, contação de histórias e oficinas de desenho para as crianças do bairro, com o acompanhamento da equipe do coletivo.",
    volunteersNeeded: 6,
    contact: "(47) 90000-0102",
  },
  {
    id: "opp-5",
    organizationId: "org-1",
    title: "Arrecadação de roupas e agasalhos",
    description:
      "Receba as peças doadas, separe por tamanho e organize os kits de inverno destinados às famílias atendidas pelo instituto.",
    volunteersNeeded: 5,
    contact: "(47) 90000-0101",
  },
];

export const initialInterests: Interest[] = [
  { id: "interest-1", opportunityId: "opp-1", volunteerId: "vol-2" },
  { id: "interest-2", opportunityId: "opp-1", volunteerId: "vol-3" },
  { id: "interest-3", opportunityId: "opp-3", volunteerId: "vol-1" },
];
