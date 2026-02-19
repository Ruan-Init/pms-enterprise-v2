export interface Company {
  id: string;
  name: string;
  industry: string;
  employeeCount: number;
  status: "active" | "inactive";
  founded: string;
  website: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  logo?: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  companyId: string;
  companyName: string;
  salary: number;
  hireDate: string;
  status: "active" | "inactive" | "on-leave";
  avatar?: string;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  companyId: string;
  managerId?: string;
  employeeCount: number;
}

export const mockCompanies: Company[] = [
  {
    id: "1",
    name: "TechVision Brasil",
    industry: "Tecnologia",
    employeeCount: 142,
    status: "active",
    founded: "2015-03-10",
    website: "https://techvision.com.br",
    email: "contato@techvision.com.br",
    phone: "+55 11 99999-0001",
    address: "Av. Paulista, 1000, São Paulo, SP",
    description: "Empresa líder em soluções tecnológicas para o mercado brasileiro.",
    createdAt: "2024-01-10",
  },
  {
    id: "2",
    name: "Construções Alfa",
    industry: "Construção Civil",
    employeeCount: 89,
    status: "active",
    founded: "2008-06-22",
    website: "https://construcoesalfa.com.br",
    email: "rh@construcoesalfa.com.br",
    phone: "+55 21 99999-0002",
    address: "Rua das Obras, 500, Rio de Janeiro, RJ",
    description: "Referência em construção civil sustentável.",
    createdAt: "2024-01-15",
  },
  {
    id: "3",
    name: "Saúde Total",
    industry: "Saúde",
    employeeCount: 230,
    status: "active",
    founded: "2001-09-15",
    website: "https://saudetotal.med.br",
    email: "admin@saudetotal.med.br",
    phone: "+55 31 99999-0003",
    address: "Av. do Contorno, 2000, Belo Horizonte, MG",
    description: "Rede de clínicas e hospitais com atendimento humanizado.",
    createdAt: "2024-01-20",
  },
  {
    id: "4",
    name: "FinanceHub",
    industry: "Financeiro",
    employeeCount: 67,
    status: "active",
    founded: "2019-01-05",
    website: "https://financehub.com.br",
    email: "contact@financehub.com.br",
    phone: "+55 11 99999-0004",
    address: "Rua XV de Novembro, 300, Curitiba, PR",
    description: "Fintech inovadora para gestão financeira empresarial.",
    createdAt: "2024-02-01",
  },
  {
    id: "5",
    name: "Agro Produções",
    industry: "Agronegócio",
    employeeCount: 185,
    status: "inactive",
    founded: "1995-04-18",
    website: "https://agroprod.com.br",
    email: "info@agroprod.com.br",
    phone: "+55 65 99999-0005",
    address: "Rodovia MT-130, Km 20, Cuiabá, MT",
    description: "Produção e exportação de grãos e commodities agrícolas.",
    createdAt: "2024-02-05",
  },
  {
    id: "6",
    name: "EduTech Academy",
    industry: "Educação",
    employeeCount: 54,
    status: "active",
    founded: "2020-08-01",
    website: "https://edutech.academy",
    email: "hello@edutech.academy",
    phone: "+55 51 99999-0006",
    address: "Av. Ipiranga, 800, Porto Alegre, RS",
    description: "Plataforma de educação online com cursos profissionalizantes.",
    createdAt: "2024-02-10",
  },
];

export const mockEmployees: Employee[] = [
  { id: "1", name: "Ana Silva", email: "ana.silva@techvision.com.br", phone: "+55 11 99111-0001", position: "Desenvolvedora Senior", department: "Engenharia", companyId: "1", companyName: "TechVision Brasil", salary: 12500, hireDate: "2020-03-01", status: "active", createdAt: "2024-01-10" },
  { id: "2", name: "Carlos Mendes", email: "carlos.mendes@techvision.com.br", phone: "+55 11 99111-0002", position: "Product Manager", department: "Produto", companyId: "1", companyName: "TechVision Brasil", salary: 15000, hireDate: "2019-06-15", status: "active", createdAt: "2024-01-10" },
  { id: "3", name: "Mariana Costa", email: "mariana.costa@construcoesalfa.com.br", phone: "+55 21 99111-0003", position: "Engenheira Civil", department: "Engenharia", companyId: "2", companyName: "Construções Alfa", salary: 11000, hireDate: "2021-01-10", status: "active", createdAt: "2024-01-15" },
  { id: "4", name: "Roberto Lima", email: "roberto.lima@saudetotal.med.br", phone: "+55 31 99111-0004", position: "Médico Clínico", department: "Clínica", companyId: "3", companyName: "Saúde Total", salary: 22000, hireDate: "2018-09-20", status: "active", createdAt: "2024-01-20" },
  { id: "5", name: "Fernanda Oliveira", email: "fernanda@financehub.com.br", phone: "+55 11 99111-0005", position: "Analista Financeiro", department: "Financeiro", companyId: "4", companyName: "FinanceHub", salary: 9500, hireDate: "2022-04-05", status: "on-leave", createdAt: "2024-02-01" },
  { id: "6", name: "João Santos", email: "joao@agroprod.com.br", phone: "+55 65 99111-0006", position: "Agrônomo", department: "Campo", companyId: "5", companyName: "Agro Produções", salary: 8000, hireDate: "2017-11-30", status: "inactive", createdAt: "2024-02-05" },
  { id: "7", name: "Patrícia Rocha", email: "patricia@edutech.academy", phone: "+55 51 99111-0007", position: "Designer UX", department: "Design", companyId: "6", companyName: "EduTech Academy", salary: 10000, hireDate: "2021-08-15", status: "active", createdAt: "2024-02-10" },
  { id: "8", name: "Marcos Ferreira", email: "marcos@techvision.com.br", phone: "+55 11 99111-0008", position: "DevOps Engineer", department: "Infraestrutura", companyId: "1", companyName: "TechVision Brasil", salary: 14000, hireDate: "2020-11-01", status: "active", createdAt: "2024-01-10" },
  { id: "9", name: "Lúcia Andrade", email: "lucia@saudetotal.med.br", phone: "+55 31 99111-0009", position: "Enfermeira Chefe", department: "UTI", companyId: "3", companyName: "Saúde Total", salary: 13000, hireDate: "2016-03-22", status: "active", createdAt: "2024-01-20" },
  { id: "10", name: "Pedro Nascimento", email: "pedro@construcoesalfa.com.br", phone: "+55 21 99111-0010", position: "Arquiteto", department: "Projetos", companyId: "2", companyName: "Construções Alfa", salary: 12000, hireDate: "2019-07-08", status: "active", createdAt: "2024-01-15" },
  { id: "11", name: "Camila Torres", email: "camila@financehub.com.br", phone: "+55 11 99111-0011", position: "CTO", department: "Tecnologia", companyId: "4", companyName: "FinanceHub", salary: 28000, hireDate: "2019-01-05", status: "active", createdAt: "2024-02-01" },
  { id: "12", name: "Rafael Souza", email: "rafael@edutech.academy", phone: "+55 51 99111-0012", position: "Instrutor Senior", department: "Educação", companyId: "6", companyName: "EduTech Academy", salary: 7500, hireDate: "2022-09-01", status: "active", createdAt: "2024-02-10" },
];

export const mockDepartments: Department[] = [
  { id: "1", name: "Engenharia", companyId: "1", employeeCount: 45 },
  { id: "2", name: "Produto", companyId: "1", employeeCount: 18 },
  { id: "3", name: "Infraestrutura", companyId: "1", employeeCount: 22 },
  { id: "4", name: "Engenharia", companyId: "2", employeeCount: 35 },
  { id: "5", name: "Projetos", companyId: "2", employeeCount: 25 },
  { id: "6", name: "Clínica", companyId: "3", employeeCount: 90 },
  { id: "7", name: "UTI", companyId: "3", employeeCount: 60 },
  { id: "8", name: "Financeiro", companyId: "4", employeeCount: 30 },
  { id: "9", name: "Tecnologia", companyId: "4", employeeCount: 20 },
  { id: "10", name: "Campo", companyId: "5", employeeCount: 120 },
  { id: "11", name: "Design", companyId: "6", employeeCount: 15 },
  { id: "12", name: "Educação", companyId: "6", employeeCount: 25 },
];

export const chartData = {
  employeesByDept: [
    { dept: "Engenharia", count: 80 },
    { dept: "Saúde", count: 150 },
    { dept: "Financeiro", count: 50 },
    { dept: "Design", count: 35 },
    { dept: "Educação", count: 45 },
    { dept: "Campo", count: 120 },
  ],
  monthlyGrowth: [
    { month: "Jan", companies: 4, employees: 320 },
    { month: "Fev", companies: 5, employees: 420 },
    { month: "Mar", companies: 5, employees: 490 },
    { month: "Abr", companies: 6, employees: 580 },
    { month: "Mai", companies: 6, employees: 630 },
    { month: "Jun", companies: 6, employees: 767 },
  ],
};
