import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      nav: {
        home: "Home",
        about: "Sobre",
        contact: "Contacto",
        services: "Serviços",
        language: "Português"
      },
      hero: {
        phrases: [
          "Soluções completas para o seu negócio",
          "Todas as soluções num só lugar",
          "Respostas ajustadas ao seu perfil",
          "Abrangência territorial crescente",
          "Sensibilidade às suas necessidades"
        ],
        subtitle: "Apoiamos o crescimento e a sustentabilidade da sua empresa, proporcionando eficiência e tranquilidade.",
        cta: "Nossos Serviços"
      },
      services: {
        title: "Nossos Serviços",        desc: "Oferecemos soluções completas e personalizadas para atender às necessidades das empresas de diferentes setores. Nosso portfólio de serviços é projetado para apoiar o crescimento e a sustentabilidade dos negócios, proporcionando eficiência e tranquilidade.",
        moreDetails: "Mais detalhes",
        items: {
          rh: {
            title: "Recursos Humanos",
            desc: "Contratação de nacionais e estrangeiros e gestão de pessoal.",
            details: {
              intro: "Tomamos a complexidade da contratação de nacionais e estrangeiros, gestão e demissão de seus funcionários, fornecendo soluções flexíveis, fáceis de usar e rentáveis para todas suas necessidades de recursos humanos, com um interesse especial nas relações no local de trabalho.",
              team: "Nossa equipe de RH irá fornecer-lhe um serviço personalizado com todos benefícios de um profissional dedicado interno de RH.",
              overviewTitle: "Visão Geral",
              overview: "Promovemos um ambiente de trabalho e aprendizagem positivo, produtivo através do fornecimento de programas e serviços especializados de consultoria em recursos humanos. Facilitamos uma cultura de engajamento, incentivamos a melhoria contínua e fomentamos relacionamentos colaborativos."
            }
          },
          traducao: {
            title: "Interpretação e Tradução",
            desc: "Serviço de tradução e interpretação oficial.",
            details: {
              intro: "Considerando a multiplicidade de proveniência dos investidores dispomos, igualmente, de serviço de tradução e interpretação oficial, por meio de profissionais ajuramentados.",
              interpretationTitle: "Serviço de interpretação",
              interpretation: "Trabalhamos apenas com interpretadores profissionais e certificamos com histórico comprovado, já que a interpretação linguística requer um linguista com boa dicção e a capacidade de articular rapidamente a mesma palavra ou frase em uma língua diferente. Nós fornecemos dois tipos diferentes de serviços de interpretação que pode escolher que melhor se adapte às suas necessidades de interpretação consecutiva e interpretação simultânea. Podemos fornecer serviços de interpretação para qualquer tipo de situação que possa surgir.",
              translationTitle: "Serviço de Tradução",
              translation: "Nós fornecemos traduções linguisticamente precisas e culturalmente apropriadas em qualquer disciplina, de qualquer idiomas e de qualquer língua para o inglês. Todas nossas traduções escritas são completadas por tradutores e editores profissionais e certificados, e passam por nosso Processo de Controlo de Qualidade completo e em várias etapas.",
              examples: "Exemplos de temas que tratamos com mais frequência são: Jurídico, mineração, documentos de identificação, negócios/finanças, publicidade, divulgação pública e educação, e muito mais"
            }
          },
          contabilidade: {
            title: "Contabilidade e finanças",
            desc: "Controle de suas obrigações contábeis e auditoria financeira.",
            details: {
              intro: "Registrada pela Ordem do contabilistas de Moçambique sob o numero 107/SCC/OCAM/2016, e composta do contabilista com larga experiencia, a pro-service procura transformar os numeros e informações para a tomada de decisões, através de demonstrações contábeis elaborados para a compreensão a todos os níveis. Procura igualmente prestar uma assistência customizada as características de cada empresa ou gestão garantindo assessoramento para a redução de custos, controlo interno, definição de procedimentos e outras necessidades.",
              listTitle: "Os serviços contabilísticos incluem, igualmente:",
              list: [
                "Preparacao de relatorios financeiros",
                "Auditorias internas",
                "Processamentos de Impostos diversos.",
                "Elaboracao de Manuais de Procedimentos financeiros e Administraticos.",
                "Reconciliacoes",
                "Assessoria diversa"
              ]
            }
          },
          criacao: {
            title: "Criação e gestão de empresas",
            desc: "Garantir a viabilidade do projecto pretendido e constituição legal.",
            details: {
              intro: "Desde o início do projecto até seu lançamento, a equipa de gerenciamento de protecjos auxilia aos clientes em cada etapa do processo, identificando oportunidade antevendo as fraquezas e ameaças com vista a garantir a viabilidade do projecto pretendido.",
              areasTitle: "Nossos serviços de gerenciamento de projectos abrangem todas as áreas de negócios, incluindo:",
              areas: [
                "Comercial e Industrial;",
                "Turismo;",
                "Agropecuária;",
                "Transportes;",
                "Energias e Mineração;",
                "Comunicação e Tecnologia;",
                "Engenharia e Infraestrutura."
              ],
              list: [
                "Elaboração de estatutos e obtenção de Certidões Comerciais",
                "Publicações no Boletim da República",
                "Tramitação de processos para a obtenção de propriedades (DUAT, Compra de empresas dentre outros)",
                "Obtenção de Licenças Comerciais Diversas",
                "Inícios de actividades e Obtenção de documentos obrigatórios",
                "Auditorias internas regulares e periódicas;",
                "Elaboração de projetos de investimento para aprovação no APPIEX",
                "Registos de investidores no Banco Central",
                "Aplicações para a obtenção de isenções e Benefícios fiscais",
                "Treinamento e Mentoria de Gestores no cumprimento dos imperativos legais"
              ]
            }
          },
          imoveis: {
            title: "Seguros e Gestão de Imóveis",
            desc: "Soluções de seguro e gestão imobiliária.",
            details: {
              intro: "Compreendendo que o seu negócio está sujeito a riscos variados incrementamos o Pacote de Seguros em parceria com a Moçambique Companhia de Seguros (MCS), dispondo soluções de:",
              insuranceList: [
                "Seguros contra acidentes de trabalhos",
                "Seguros Automóvel de responsabilidade civil e contra todos os riscos",
                "Seguro de Saúde",
                "Seguro de empreendimento e o respectivo recheio"
              ],
              propertyTitle: "Soluções de Propriedade",
              propertyIntro: "Igualmente nos concentramos em oferecer soluções de propriedade que suportam os objetivos de negócios de nossos clientes de um único site até um portfólio inteiro de imóveis. Possuímos metodologias centralizadas de administração e gestão imobiliária, que foram aplicadas com sucesso em diversas carteiras.",
              propertyList: [
                "Intermediação do processo de compra e Venda de Imóveis;",
                "Angariação de Clientes;",
                "Registo predial de imóveis;",
                "Avaliação de imóveis;"
              ]
            }
          },
          ambiental: {
            title: "Consultoria Ambiental",
            desc: "Realizamos estudos de Impacto Ambiental e licenciamento.",
            details: {
              intro: "Realizamos estudos de Impacto Ambiental para todas a categorias requeridas e Planos de Gestão Ambiental para a actualização das licenças ambientais. Assessoramos ao cliente, de acordo com as leis vigentes, sobre a gestão dos resíduos produzidos pela actividade e sobre as práticas amigas do ambiente.",
              regulationsTitle: "Regulamentos Ambientais",
              regulationsIntro: "Fornecemos soluções para ajudá-lo a navegar pelo labirinto de regulamentações ambientais e a conformidade normativa, necessários para obter seu projecto desde o planeamento até finalização do projecto em tempo.",
              list: [
                "Elaboração de Estudos de Pre-Avaliacao Ambiental;",
                "Direção e Coordenação de Consultas Públicas",
                "Elaboração de Estudos ambientais e Respetivos planos de Gestão Ambiental",
                "Elaboração de Relatórios de Monitoria, Desempenho e Manuais de Procedimentos de Boas Práticas",
                "Educação Ambiental",
                "Elaboração e Gestão de projetos ambientais.",
                "Coordenação de Processos de reassentament"
              ]
            }
          }
        }
      },
      whyChooseUs: {
        title: "Porquê escolher-nos?",
        desc: "Os nossos serviços profissionais baseiam-se em mais de 20 anos de experiência no fornecimento de serviços e consultoria de gestão de clientes. Oferecemos a experiência encontrada nas principais organizações de consultoria de gestão do mundo e a equilibramos com um serviço pessoal excepcional, projetado para resolver os seus desafios de negócios na era moderna.",
        items: {
          experience: "Experiência Comprovada",
          assistance: "Assistência profissional",
          results: "Ênfase nos resultados",
          management: "Gestão transparente"
        }
      },
      about: {
        title: "Sobre a empresa",
        desc: "Pro-Service é uma empresa de consultoria de Moçambique com sede na cidade de Inhambane e com abrangência nacional. Oferecemos uma ampla gama de serviços de consultoria de negócios para qualquer tipo de empresa, indivíduos, empresários, gerentes de negócios, a fim de facilitar e simplificar os procedimentos burocráticos e maximizar o relacionamento com nossos clientes em todos os níveis.",
        mission: {
          title: "Missão",
          desc: "Simplificar os esforços da classe empresarial nos processos burocráticos ligados com a sua operação e garantir a antevisão das mutações de toda envolvente corporativa por meio do assesaramento continuo."
        },
        vision: {
          title: "Visão",
          desc: "Tornar-se referência nos serviços de consultoria no país posicionando-se entre os principais players do sector."
        },
        values: {
          title: "Valores",
          desc: "Cada serviço prestado é concebida por uma equipe de pessoas experientes e treinados, capazes de resolver as necessidades dos nossos clientes.",
          items: {
            integrity: "Integridade: Comprometemo-nos com nossos acordos;",
            honesty: "Honestidade: Escusamo-nos de qualquer envolvimento com esquemas de suborno;",
            efficiency: "Eficiência: Primamos pela execução atempada das actividades;",
            quality: "Qualidade: Buscamos oferecer qualidade nos serviços requeridos;",
            creativity: "Criatividade: Desafiamo-nos a inovar o nosso relacionamento."
          }
        }
      },
      history: {
        title: "Nossa historia",
        subtitle: "Quer saber mais sobre a Pro-Service?",
        desc: "Ha mais de 9 anos, trabalhamos com paixão para trazer os melhores serviços aos nossos clientes. Nossa única disciplina é colocar as necessidades do cliente no centro de tudo o que fazemos.",
        items: {
          y2015: "Propusemo-nos a expandir, próximos dos nossos clientes e iniciamos o processo de posicionamento on-line.",
          y2016: "Propusemo-nos a expandir, próximos dos nossos clientes e iniciamos o processo de posicionamento on-line.",
          y2017: "Actualizamos a nossa visão e missão, ampliamos o nosso objecto e equipa, introduzimos nova imagem e nos firmamos com denominação Pro-Service.",
          y2018: "Nos tornamos conhecidos por nossa capacidade, fazendo com que os nossos clientes se sentissem confiantes e estáveis.",
          y2019: "Nos tornamos conhecidos por nossa capacidade, podendo responder e assessorar aos nossos clientes em todas preocupações do empresariado."
        }
      },
      partners: {
        title: "Nossos Parceiros",
        viewAll: "Ver todos os parceiros",
        allPartnersTitle: "Todos os Parceiros"
      },
      contact: {
        title: "Nossos contactos",
        branches: "Sucursais",
        headquarters: "Sede",
        social: "Redes sociais",
        formTitle: "Faca sua marcação",
        form: {
          name: "Seu nome",
          email: "Seu e-mail",
          phone: "Telefone",
          service: "Selecione o serviço",
          servicePlaceholder: "—Escolha uma opção—",
          details: "Deixe mais detalhes",
          submit: "Enviar Mensagem"
        }
      },
      footer: {
        desc: "Soluções completas e personalizadas para atender às necessidades das empresas de diferentes setores.",
        quickLinks: "Links Rápidos",
        address: "Endereço e contactos",
        rights: "©2026. ProService. Todos os direitos reservados.",
        devBy: "Desenvolvido por",
        workingHours: "Segunda – Sexta : 7:30 – 16:00"
      },
      common: {
        back: "Voltar para a página inicial",
        serviceDetails: "Detalhes do Serviço"
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        contact: "Contact",
        services: "Services",
        language: "English"
      },
      hero: {
        phrases: [
          "Complete solutions for your business",
          "All solutions in one place",
          "Answers tailored to your profile",
          "Growing territorial coverage",
          "Sensitivity to your needs"
        ],
        subtitle: "We support the growth and sustainability of your company, providing efficiency and peace of mind.",
        cta: "Our Services"
      },
      services: {
        title: "Services",
        desc: "We offer complete and customized solutions to meet the needs of companies in different sectors. Our service portfolio is designed to support business growth and sustainability, providing efficiency and peace of mind.",
        moreDetails: "More details",
        items: {
          rh: {
            title: "Human Resources",
            desc: "Hiring of nationals and foreigners and personnel management.",
            details: {
              intro: "We take on the complexity of hiring nationals and foreigners, managing and dismissing your employees, providing flexible, easy-to-use, and cost-effective solutions for all your human resources needs, with a special interest in workplace relations.",
              team: "Our HR team will provide you with a personalized service with all the benefits of a dedicated internal HR professional.",
              overviewTitle: "Overview",
              overview: "We promote a positive, productive work and learning environment by providing specialized human resources consulting programs and services. We facilitate a culture of engagement, encourage continuous improvement, and foster collaborative relationships."
            }
          },
          traducao: {
            title: "Interpretation and Translation",
            desc: "Official translation and interpretation service.",
            details: {
              intro: "Considering the multiplicity of origins of investors, we also have an official translation and interpretation service, through sworn professionals.",
              interpretationTitle: "Interpretation Service",
              interpretation: "We only work with professional interpreters and certify with a proven track record, as linguistic interpretation requires a linguist with good diction and the ability to quickly articulate the same word or phrase in a different language. We provide two different types of interpretation services that you can choose from that best suit your needs for consecutive interpretation and simultaneous interpretation. We can provide interpretation services for any type of situation that may arise.",
              translationTitle: "Translation Service",
              translation: "We provide linguistically accurate and culturally appropriate translations in any discipline, from any language and from any language to English. All our written translations are completed by professional and certified translators and editors, and go through our complete, multi-step Quality Control Process.",
              examples: "Examples of topics we deal with most frequently are: Legal, mining, identification documents, business/finance, advertising, public outreach and education, and much more."
            }
          },
          contabilidade: {
            title: "Accounting and Finance",
            desc: "Control of your accounting obligations and financial auditing.",
            details: {
              intro: "Registered by the Order of Accountants of Mozambique under number 107/SCC/OCAM/2016, and composed of an accountant with extensive experience, pro-service seeks to transform numbers and information for decision making, through financial statements prepared for understanding at all levels. It also seeks to provide customized assistance to the characteristics of each company or management, ensuring advice for cost reduction, internal control, definition of procedures and other needs.",
              listTitle: "Accounting services also include:",
              list: [
                "Preparation of financial reports",
                "Internal audits",
                "Processing of various taxes",
                "Preparation of Financial and Administrative Procedures Manuals",
                "Reconciliations",
                "Miscellaneous advice"
              ]
            }
          },
          criacao: {
            title: "Company Creation and Management",
            desc: "Ensure the viability of the intended project and legal constitution.",
            details: {
              intro: "From the beginning of the project to its launch, the project management team assists clients at each stage of the process, identifying opportunities, foreseeing weaknesses and threats in order to ensure the viability of the intended project.",
              areasTitle: "Our project management services cover all business areas, including:",
              areas: [
                "Commercial and Industrial;",
                "Tourism;",
                "Agriculture and Livestock;",
                "Transport;",
                "Energy and Mining;",
                "Communication and Technology;",
                "Engineering and Infrastructure."
              ],
              list: [
                "Drafting of statutes and obtaining Commercial Certificates",
                "Publications in the Republic Bulletin",
                "Processing of processes for obtaining properties (DUAT, Purchase of companies, among others)",
                "Obtaining Various Commercial Licenses",
                "Start of activities and Obtaining mandatory documents",
                "Regular and periodic internal audits;",
                "Preparation of investment projects for approval at APPIEX",
                "Registration of investors at the Central Bank",
                "Applications for obtaining tax exemptions and benefits",
                "Training and Mentoring of Managers in compliance with legal imperatives"
              ]
            }
          },
          imoveis: {
            title: "Insurance and Real Estate Management",
            desc: "Insurance and real estate management solutions.",
            details: {
              intro: "Understanding that your business is subject to varied risks, we have increased the Insurance Package in partnership with Moçambique Companhia de Seguros (MCS), providing solutions for:",
              insuranceList: [
                "Workers' compensation insurance",
                "Automobile liability and all-risk insurance",
                "Health Insurance",
                "Enterprise insurance and respective contents"
              ],
              propertyTitle: "Property Solutions",
              propertyIntro: "We also focus on offering property solutions that support our clients' business objectives from a single site to an entire real estate portfolio. We have centralized property administration and management methodologies, which have been successfully applied to several portfolios.",
              propertyList: [
                "Intermediation of the process of buying and selling Real Estate;",
                "Client Acquisition;",
                "Real estate registration;",
                "Real estate valuation;"
              ]
            }
          },
          ambiental: {
            title: "Environmental Consulting",
            desc: "We carry out Environmental Impact studies and licensing.",
            details: {
              intro: "We carry out Environmental Impact studies for all required categories and Environmental Management Plans for updating environmental licenses. We advise the client, in accordance with current laws, on the management of waste produced by the activity and on environmentally friendly practices.",
              regulationsTitle: "Environmental Regulations",
              regulationsIntro: "We provide solutions to help you navigate the maze of environmental regulations and regulatory compliance needed to get your project from planning to project completion on time.",
              list: [
                "Preparation of Environmental Pre-Assessment Studies;",
                "Direction and Coordination of Public Consultations",
                "Preparation of Environmental Studies and respective Environmental Management plans",
                "Preparation of Monitoring, Performance Reports and Good Practice Procedures Manuals",
                "Environmental Education",
                "Preparation and Management of environmental projects.",
                "Coordination of Resettlement Processes"
              ]
            }
          }
        }
      },
      whyChooseUs: {
        title: "Why choose us?",
        desc: "Our professional services are based on over 20 years of experience providing client management consulting and services. We offer the expertise found in the world's leading management consulting organizations and balance it with exceptional personal service designed to solve your business challenges in the modern era.",
        items: {
          experience: "Proven Experience",
          assistance: "Professional Assistance",
          results: "Emphasis on Results",
          management: "Transparent Management"
        }
      },
      about: {
        title: "About the company",
        desc: "Pro-Service is a consulting company in Mozambique headquartered in the city of Inhambane with national coverage. We offer a wide range of business consulting services for any type of company, individuals, entrepreneurs, business managers, in order to facilitate and simplify bureaucratic procedures and maximize relationships with our clients at all levels.",
        mission: {
          title: "Mission",
          desc: "Simplify the efforts of the business class in bureaucratic processes linked to their operation and ensure the anticipation of changes in the entire corporate environment through continuous advice."
        },
        vision: {
          title: "Vision",
          desc: "Become a reference in consulting services in the country, positioning itself among the main players in the sector;"
        },
        values: {
          title: "Values",
          desc: "Each service provided is designed by a team of experienced and trained people, capable of solving our clients' needs.",
          items: {
            integrity: "Integrity: We commit to our agreements;",
            honesty: "Honesty: We excuse ourselves from any involvement with bribery schemes;",
            efficiency: "Efficiency: We strive for the timely execution of activities;",
            quality: "Quality: We seek to offer quality in the required services;",
            creativity: "Creativity: We challenge ourselves to innovate our relationship."
          }
        }
      },
      history: {
        title: "Our history",
        subtitle: "Want to know more about Pro-Service?",
        desc: "For over 9 years, we have worked with passion to bring the best services to our clients. Our only discipline is to put the client's needs at the center of everything we do.",
        items: {
          y2015: "We set out to expand, close to our clients and started the online positioning process.",
          y2016: "We set out to expand, close to our clients and started the online positioning process.",
          y2017: "We updated our vision and mission, expanded our object and team, introduced a new image and established ourselves with the name Pro-Service.",
          y2018: "We became known for our capability, making our clients feel confident and stable.",
          y2019: "We became known for our capability, being able to respond and advise our clients on all business concerns."
        }
      },
      partners: {
        title: "Our Partners",
        viewAll: "View all partners",
        allPartnersTitle: "All Partners"
      },
      contact: {
        title: "Our contacts",
        branches: "Branches",
        headquarters: "Headquarters",
        social: "Social Networks",
        formTitle: "Make your appointment",
        form: {
          name: "Your name",
          email: "Your e-mail",
          phone: "Phone",
          service: "Select the service",
          servicePlaceholder: "—Choose an option—",
          details: "Leave more details",
          submit: "Send Message"
        }
      },
      footer: {
        desc: "Complete and customized solutions to meet the needs of companies in different sectors.",
        quickLinks: "Quick Links",
        address: "Address and contacts",
        rights: "©2026. ProService. All Rights Reserved.",
        devBy: "Developed by",
        workingHours: "Monday – Friday : 7:30 – 16:00"
      },
      common: {
        back: "Back to home page",
        serviceDetails: "Service Details"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt", // default language
    fallbackLng: "pt",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
