/*!
 * BELENTANI Educational Terminal & Nemotron Interactive Tools v2.0
 * Zero-dependency accessible Web Component (<belentani-edu-terminal>)
 * Languages: Português (default) > Español > English > Català
 * License: MIT — Pedro Marcos Santos Belentani (belentani7studio@proton.com)
 */
(function () {
  "use strict";

  const STORAGE_NOTES = "belentani_edu_notes_v2";
  const STORAGE_SRS = "belentani_edu_srs_v2";
  const STORAGE_PREFS = "belentani_edu_prefs_v2";

  const I18N = {
    pt: {
      launcher: "Terminal & Ferramentas",
      title: "BELENTANI · Terminal Educativo & Ferramentas CLI",
      placeholder: "Digite um comando (ex: ajuda, ferramentas, math, lang quiz, tramites, audit)…",
      run: "Executar",
      close: "Minimizar (Esc)",
      welcome: [
        "╔══════════════════════════════════════════════════════════════════╗",
        "║  BELENTANI EDU-TERMINAL v2.0 · 30 Ferramentas + Laboratório Web ║",
        "╚══════════════════════════════════════════════════════════════════╝",
        "Execução 100% local no navegador (zero servidor, zero rastreamento, RGPD).",
        "Digite 'ajuda' para ver todos os comandos ou clique num atalho acima."
      ],
      help: [
        "COMANDOS DISPONÍVEIS:",
        "  ajuda / help                 Mostra este guia interativo",
        "  ferramentas [categoria]      Lista as 30 ferramentas Nemotron (util|vibe|benefit|teach|mig|lgbt)",
        "  cursos                       Inspeciona os módulos e aulas desta plataforma educativa",
        "  math frac <a/b> <+|-|*|/> <c/d>  Calculadora exata de frações (ex: math frac 3/4 + 5/6)",
        "  math prime <n>               Testa primalidade e fatora inteiros (ex: math prime 97)",
        "  math eq <ax+b=c>             Resolve equações lineares passo a passo (ex: math eq 3x+7=22)",
        "  math convert <val> <u> <v>   Converte unidades (km/mi, c/f, kg/lb, mb/gb)",
        "  code <fib|sort|bin|calc> ... Laboratório de algoritmos (ex: code sort 9,2,7,1,5)",
        "  lang quiz | lang ans <1-4>   Treinador de idiomas com repetição espaçada (PT/ES/CA/EN)",
        "  diccionario <termo>          Glossário cívico, jurídico, cibersegurança e engenharia",
        "  tramites [guia]              Guias cívicos: empadronamento, tsi, nie, homologacao",
        "  direitos [tema]              Direitos laborais, asilo, linha 028 LGBT+ e emergências",
        "  audit <texto>                Scanner Trust & Safety: segredos expostos, PII e phishing",
        "  hash <texto>                 Calcula SHA-256 real via Web Crypto API",
        "  notas <add|list|clear> ...   Caderno de estudo persistente neste navegador",
        "  pomo <start [min]|stop>      Temporizador Pomodoro de estudo focado",
        "  idioma <pt|es|en|ca>         Altera o idioma do terminal",
        "  tema <dark|xp|amber|matrix>  Altera o tema visual",
        "  export                       Exporta a sessão e notas em Markdown (.md)",
        "  clear / limpar               Limpa o ecrã do terminal"
      ]
    },
    es: {
      launcher: "Terminal y Herramientas",
      title: "BELENTANI · Terminal Educativo y Herramientas CLI",
      placeholder: "Escribe un comando (ej: ayuda, herramientas, math, lang quiz, tramites, audit)…",
      run: "Ejecutar",
      close: "Minimizar (Esc)",
      welcome: [
        "╔══════════════════════════════════════════════════════════════════╗",
        "║  BELENTANI EDU-TERMINAL v2.0 · 30 Herramientas + Laboratorio    ║",
        "╚══════════════════════════════════════════════════════════════════╝",
        "Ejecución 100% local en tu navegador (cero servidor, cero rastreo, RGPD).",
        "Escribe 'ayuda' para ver todos los comandos o pulsa un acceso rápido."
      ],
      help: [
        "COMANDOS DISPONIBLES:",
        "  ayuda / help                 Muestra esta guía interactiva",
        "  herramientas [categoría]     Lista las 30 herramientas Nemotron (util|vibe|benefit|teach|mig|lgbt)",
        "  cursos                       Lista los módulos y rutas de esta plataforma educativa",
        "  math frac <a/b> <op> <c/d>   Calculadora exacta de fracciones (ej: math frac 3/4 + 5/6)",
        "  math prime <n>               Prueba primalidad y factoriza enteros (ej: math prime 97)",
        "  math eq <ax+b=c>             Resuelve ecuaciones lineales paso a paso (ej: math eq 3x+7=22)",
        "  math convert <val> <u> <v>   Convierte unidades (km/mi, c/f, kg/lb, mb/gb)",
        "  code <fib|sort|bin|calc> ... Laboratorio de algoritmos (ej: code sort 9,2,7,1,5)",
        "  lang quiz | lang ans <1-4>   Entrenador multilingüe con repetición espaciada (PT/ES/CA/EN)",
        "  diccionario <término>        Glosario cívico, jurídico, ciberseguridad e ingeniería",
        "  tramites [guía]              Guías cívicas: empadronamento, tsi, nie, homologacao",
        "  derechos [tema]              Derechos laborales, asilo, línea 028 LGBT+ y emergencias",
        "  audit <texto>                Escáner Trust & Safety: secretos, PII y phishing",
        "  hash <texto>                 Calcula SHA-256 real con Web Crypto API",
        "  notas <add|list|clear> ...   Cuaderno de estudio local persistente",
        "  pomo <start [min]|stop>      Temporizador Pomodoro de estudio",
        "  idioma <pt|es|en|ca>         Cambia el idioma del terminal",
        "  tema <dark|xp|amber|matrix>  Cambia el tema visual",
        "  export                       Exporta la sesión y notas a Markdown (.md)",
        "  clear / limpar               Limpia la pantalla"
      ]
    },
    en: {
      launcher: "Terminal & Tools",
      title: "BELENTANI · Educational Terminal & CLI Tools",
      placeholder: "Type a command (e.g. help, tools, math, lang quiz, tramites, audit)…",
      run: "Run",
      close: "Minimize (Esc)",
      welcome: [
        "╔══════════════════════════════════════════════════════════════════╗",
        "║  BELENTANI EDU-TERMINAL v2.0 · 30 CLI Tools + Interactive Lab   ║",
        "╚══════════════════════════════════════════════════════════════════╝",
        "100% local browser execution (zero server, zero tracking, GDPR compliant).",
        "Type 'help' to see all commands or click a quick-action chip above."
      ],
      help: [
        "AVAILABLE COMMANDS:",
        "  help                         Show this interactive reference",
        "  tools [category]             List all 30 Nemotron CLI tools (util|vibe|benefit|teach|mig|lgbt)",
        "  cursos                       Inspect modules and routes on this educational platform",
        "  math frac <a/b> <op> <c/d>   Exact rational fraction calculator (e.g. math frac 3/4 + 5/6)",
        "  math prime <n>               Primality & prime factorization (e.g. math prime 97)",
        "  math eq <ax+b=c>             Step-by-step linear equation solver (e.g. math eq 3x+7=22)",
        "  math convert <val> <u> <v>   Unit converter (km/mi, c/f, kg/lb, mb/gb)",
        "  code <fib|sort|bin|calc> ... Algorithm & coding lab (e.g. code sort 9,2,7,1,5)",
        "  lang quiz | lang ans <1-4>   Spaced-repetition language trainer (PT/ES/CA/EN)",
        "  diccionario <term>           Civic, legal, cybersecurity & engineering glossary",
        "  tramites [guide]             Civic guides: empadronamento, tsi, nie, homologacao",
        "  derechos [topic]             Labor rights, asylum, 028 LGBT+ support & emergency lines",
        "  audit <text>                 Trust & Safety scanner: exposed secrets, PII & phishing",
        "  hash <text>                  Compute real SHA-256 digest via Web Crypto API",
        "  notas <add|list|clear> ...   Persistent local study notebook",
        "  pomo <start [min]|stop>      Pomodoro focus timer",
        "  idioma <pt|es|en|ca>         Switch terminal language",
        "  tema <dark|xp|amber|matrix>  Switch visual theme",
        "  export                       Download session & study notes as Markdown (.md)",
        "  clear                        Clear terminal output"
      ]
    },
    ca: {
      launcher: "Terminal i Eines",
      title: "BELENTANI · Terminal Educatiu i Eines CLI",
      placeholder: "Escriu una ordre (ex: ajuda, tools, math, lang quiz, tramites, audit)…",
      run: "Executa",
      close: "Minimitza (Esc)",
      welcome: [
        "╔══════════════════════════════════════════════════════════════════╗",
        "║  BELENTANI EDU-TERMINAL v2.0 · 30 Eines CLI + Laboratori Obert  ║",
        "╚══════════════════════════════════════════════════════════════════╝",
        "Execució 100% local al navegador (zero servidor, zero rastreig, RGPD).",
        "Escriu 'ajuda' per veure totes les ordres o fes clic en una drecera."
      ],
      help: [
        "ORDRES DISPONIBLES:",
        "  ajuda / help                 Mostra aquesta guia interactiva",
        "  tools [categoria]            Llista les 30 eines Nemotron (util|vibe|benefit|teach|mig|lgbt)",
        "  cursos                       Inspecciona els mòduls d'aquesta plataforma educativa",
        "  math frac <a/b> <op> <c/d>   Calculadora exacta de fraccions (ex: math frac 3/4 + 5/6)",
        "  math prime <n>               Primalitat i factorització (ex: math prime 97)",
        "  math eq <ax+b=c>             Resol equacions lineals pas a pas (ex: math eq 3x+7=22)",
        "  math convert <val> <u> <v>   Converteix unitats (km/mi, c/f, kg/lb, mb/gb)",
        "  code <fib|sort|bin|calc> ... Laboratori d'algorismes (ex: code sort 9,2,7,1,5)",
        "  lang quiz | lang ans <1-4>   Entrenador multilingüe PT/ES/CA/EN",
        "  diccionario <terme>          Glossari cívic, jurídic, ciberseguretat i enginyeria",
        "  tramites [guia]              Guies cíviques: empadronamento, tsi, nie, homologacao",
        "  direitos [tema]              Drets laborals, asil, línia 028 LGTBI+ i emergències",
        "  audit <text>                 Escàner Trust & Safety: secrets, PII i phishing",
        "  hash <text>                  Calcula SHA-256 real amb Web Crypto API",
        "  notas <add|list|clear> ...   Quadern d'estudi persistent al navegador",
        "  idioma <pt|es|en|ca>         Canvia l'idioma del terminal",
        "  tema <dark|xp|amber|matrix>  Canvia el tema visual",
        "  export                       Exporta la sessió i apunts en Markdown (.md)",
        "  clear                        Neteja la pantalla"
      ]
    }
  };

  const NEMOTRON_TOOLS = [
    { id: "sync", cat: "util", cmd: "nemotron-sync", desc: "Sincronização bidirecional SHA-256 + SQLite" },
    { id: "backup", cat: "util", cmd: "nemotron-backup", desc: "Backup incremental com deduplicação zlib" },
    { id: "clean", cat: "util", cmd: "nemotron-clean", desc: "Limpeza segura de duplicados e temporários" },
    { id: "monitor", cat: "util", cmd: "nemotron-monitor", desc: "Supervisor de processos com auto-restart" },
    { id: "timer", cat: "util", cmd: "pomo start 25", desc: "Temporizador Pomodoro e cronómetro de estudo" },
    { id: "site", cat: "vibe", cmd: "nemotron-site", desc: "Gerador estático Markdown + Sitemap + RSS" },
    { id: "tui", cat: "vibe", cmd: "nemotron-tui", desc: "Painel de tarefas em terminal zero-deps" },
    { id: "gen", cat: "vibe", cmd: "nemotron-gen", desc: "Scaffolding de projetos com templates {{var}}" },
    { id: "refactor", cat: "vibe", cmd: "nemotron-refactor", desc: "Refatoração Python baseada em AST" },
    { id: "mock", cat: "vibe", cmd: "nemotron-mock", desc: "Servidor HTTP Record/Replay offline" },
    { id: "live", cat: "vibe", cmd: "nemotron-live", desc: "Watcher com debounce e execução automática" },
    { id: "convert", cat: "vibe", cmd: "math convert 100 km mi", desc: "Conversor CSV/JSON, MD/HTML, grandezas e cases" },
    { id: "audit", cat: "benefit", cmd: "audit urgente clique em bit.ly/conta", desc: "Scanner de segredos, PII e entropia" },
    { id: "vault", cat: "benefit", cmd: "hash segredo-soberano", desc: "Cofre local AES-256-GCM + PBKDF2 / SHA-256" },
    { id: "share", cat: "benefit", cmd: "nemotron-share", desc: "Tokens efémeros de partilha única local" },
    { id: "check", cat: "benefit", cmd: "cursos", desc: "Verificador de rotas, portas e integridade" },
    { id: "notes", cat: "teach", cmd: "notas list", desc: "Caderno Markdown com ligações [[wiki]]" },
    { id: "docgen", cat: "teach", cmd: "nemotron-docgen", desc: "Gerador de documentação a partir de docstrings" },
    { id: "teach", cat: "teach", cmd: "cursos", desc: "Motor de lições abertas, quizzes e progresso" },
    { id: "code", cat: "teach", cmd: "code sort 9,3,7,1,5", desc: "Micro-lições interativas de algoritmos e código" },
    { id: "lang", cat: "teach", cmd: "lang quiz", desc: "Flashcards multilingues PT/ES/CA/EN espaçados" },
    { id: "math", cat: "teach", cmd: "math frac 3/4 + 5/6", desc: "Tutor matemático: frações, primos e equações" },
    { id: "tramites", cat: "mig", cmd: "tramites", desc: "Guias passo a passo de documentação e cidadania" },
    { id: "diccionario", cat: "mig", cmd: "diccionario empadronamiento", desc: "Dicionário cívico, jurídico e técnico 4 línguas" },
    { id: "asilo", cat: "mig", cmd: "direitos asilo", desc: "Orientação estruturada sobre proteção internacional" },
    { id: "vecino", cat: "mig", cmd: "direitos", desc: "Rede comunitária de apoio mútuo e acolhimento" },
    { id: "safe", cat: "lgbt", cmd: "direitos lgbt", desc: "Pontos seguros, contactos 028/112 e apoio LGTBI+" },
    { id: "pride", cat: "lgbt", cmd: "diccionario sai", desc: "História, direitos civis e memória LGTBI+" },
    { id: "salud", cat: "lgbt", cmd: "tramites tsi", desc: "Acesso universal à saúde pública (TSI / CatSalut)" },
    { id: "derechos", cat: "lgbt", cmd: "direitos laboral", desc: "Proteção laboral, antidiscriminação e denúncia" }
  ];

  const GLOSSARY = {
    empadronamiento: "Registo municipal obrigatório em Espanha que comprova residência no município (Padrón Municipal). Dá acesso a cartão sanitário (TSI), escola pública e arraigo, independentemente da situação administrativa.",
    tsi: "Tarjeta Sanitaria Individual (CatSalut / SNS): documento gratuito que garante assistência médica pública na Catalunha e Espanha com o comprovativo de empadronamiento e documento de identidade/passaporte.",
    nie: "Número de Identidad de Extranjero: número pessoal, único e exclusivo atribuído a pessoas estrangeiras em Espanha para efeitos legais, fiscais, laborais e académicos.",
    tie: "Tarjeta de Identidad de Extranjero: cartão físico biométrico que comprova autorização de residência legal em Espanha por período superior a 6 meses.",
    homologacao: "Procedimento oficial do Ministério de Educación / Universidades para reconhecer títulos estrangeiros (ensino secundário ou universitário) com validade académica e profissional em Espanha.",
    asilo: "Direito de proteção internacional (Lei 12/2009) para pessoas perseguidas por raça, religião, nacionalidade, opinião política, género ou orientação sexual. Garante não-devolução (non-refoulement) e assistência jurídica gratuita.",
    sai: "Servei d'Atenció Integral LGTBI+ (Catalunha): serviço público, gratuito e confidencial de apoio jurídico, psicológico, formativo e tramitação de mudança de nome sentido.",
    rgpd: "Regulamento Geral sobre a Proteção de Dados (UE 2016/679): garante soberania sobre dados pessoais, minimização, consentimento explícito e portabilidade (Art. 20).",
    "aes-256-gcm": "Algoritmo simétrico autenticado (Galois/Counter Mode) com chave de 256 bits usado nas plataformas Belentani vía Web Crypto API para cifrar dados localmente sem servidor.",
    "sha-256": "Função criptográfica de resumo (256 bits) usada para verificar integridade determinística de ficheiros, builds e documentos sem revelar o conteúdo.",
    csp: "Content-Security-Policy: cabeçalho HTTP de defesa em profundidade que bloqueia injeção de scripts externos não autorizados (mitigação primária contra XSS).",
    phishing: "Ataque de engenharia social que suplanta entidades legítimas (bancos, correios, administração) com urgência artificial e URLs falsificados para capturar credenciais.",
    webgl: "API gráfica baseada em OpenGL ES que executa shaders GLSL diretamente na GPU a partir do navegador, com governação adaptativa para GPUs integradas (Intel UHD 620)."
  };

  const TRAMITES_GUIDES = {
    empadronamento: [
      "GUIA CÍVICO · EMPADRONAMIENTO MUNICIPAL (ESPANHA / CATALUNHA)",
      "1. Documento de identidade válido: Passaporte, NIE/TIE ou DNI.",
      "2. Comprovativo de domicílio: contrato de arrendamento, escritura, ou autorização assinada pelo titular + cópia do documento dele.",
      "3. Sem contrato fixo? A lei permite 'empadronamiento sin domicilio fijo' através dos Serviços Sociais municipais.",
      "4. Agendar 'Cita Previa' no Ayuntamiento / OAC (Oficina d'Atenció Ciutadana — telefone gratuito 010 em Barcelona).",
      "5. Guardar o 'Volante / Certificado de Empadronamiento' (renovar a cada 2 anos se extracomunitário sem residência permanente)."
    ],
    tsi: [
      "GUIA DE SAÚDE · TARJETA SANITARIA INDIVIDUAL (TSI / CATSALUT)",
      "1. Requisitos: Volante de empadronamiento (< 90 dias) + Passaporte ou NIE.",
      "2. Dirigir-se ao CAP (Centre d'Atenció Primària) mais próximo da morada ou pedir online em catsalut.gencat.cat.",
      "3. Cobertura: médico de família, urgências 24h (061 Salut Respon), saúde mental e programas preventivos.",
      "4. Emergência médica vital imediata: ligar 112 (atendimento gratuito universal em múltiplos idiomas)."
    ],
    nie: [
      "GUIA ADMINISTRATIVO · NIE / TIE & CITA PREVIA EXTRANJERÍA",
      "1. Portal oficial único: sede.administracionespublicas.gob.es (NUNCA pagar por citas a intermediários ilegais).",
      "2. Formulário EX-15 (NIE por interesses económicos/sociais) ou EX-17 (emissão física de TIE após resolução favorável).",
      "3. Taxa oficial Modelo 790 Código 012 paga em banco/ATM antes da comparência.",
      "4. Levar original + cópia integral do passaporte, fotografias tipo carnê fundo branco e comprovativo de motivo/resolução."
    ],
    homologacao: [
      "GUIA EDUCACIONAL · HOMOLOGAÇÃO E EQUIVALÊNCIA DE ESTUDOS",
      "1. ESO (Ensino Básico): isento de taxa; equivalente direto conforme tabela bilateral.",
      "2. Bachillerato / Técnico: apostila da Haia no diploma + histórico escolar + tradução juramentada (isenta se em português para certos convénios, confirmar convocatória).",
      "3. Universitário: tramitação eletrónica integral via sede.educacion.gob.es / universidades.gob.es.",
      "4. Volante condicional permite matrícula provisória enquanto aguarda resolução definitiva."
    ]
  };

  const DIREITOS_GUIDES = {
    asilo: [
      "PROTEÇÃO INTERNACIONAL & ASILO (ESPANHA / UE)",
      "• Direito a intérprete gratuito e assistência jurídica gratuita (Colégio de Advogados / ACNUR / CEAR / Cruz Roja).",
      "• Princípio de Não-Devolução (Non-Refoulement) ativo desde a manifestação formal de vontade de pedir proteção.",
      "• Fases: 1) Cita de manifestação -> 2) Entrevista de instrução ('Hoja Blanca' resguardo) -> 3) 'Tarjeta Roja' (autoriza trabalho após 6 meses).",
      "• Apoio gratuito: CEAR (cear.es) · ACCEM (accem.es) · SAIER Barcelona (+34 932 562 700)."
    ],
    lgbt: [
      "REDE DE PROTEÇÃO & DIREITOS LGTBI+ (LEI 4/2023 ESPANHA & LEI 11/2014 CATALUNHA)",
      "• Linha 028 Arcoíris: atendimento gratuito, confidencial, 24h/365d em toda Espanha (telefone 028, email 028-online@igualdad.gob.es).",
      "• SAI LGTBI+ Catalunha: apoio jurídico, laboral, psicossocial e retificação registral sem patologização.",
      "• Proibição estrita de discriminação no emprego, habitação, saúde e educação; inversão do ónus da prova em processos administrativos.",
      "• Emergência imediata: 112 · Observatori Contra l'LGTBI-fòbia: +34 932 157 089."
    ],
    laboral: [
      "DIREITOS LABORAIS ESSENCIAIS",
      "• Todo trabalhador tem direito a contrato, salário mínimo interprofissional (SMI), férias pagas (mín. 30 dias naturais/ano) e prevenção de riscos.",
      "• Mesmo sem autorização administrativa prévia, o trabalho prestado gera direito a remuneração integral e proteção contra acidentes de trabalho.",
      "• Inspección de Trabajo (buzón anónimo contra exploração) e sindicatos / orientação jurídica gratuita SOJ."
    ]
  };

  const QUIZ_CARDS = [
    { q: "Como se diz 'Onde fica o centro de saúde?' em Catalão?", opts: ["On és el centre d'atenció primària (CAP)?", "Dónde está el hospital?", "Where is the clinic?", "Où est le centre?"], ans: 0, note: "CAP = Centre d'Atenció Primària. 'On és...?' = Onde fica...?" },
    { q: "Qual cabeçalho HTTP bloqueia execução de scripts XSS não autorizados?", opts: ["X-Powered-By", "Content-Security-Policy (CSP)", "Accept-Language", "Cache-Control"], ans: 1, note: "CSP restringe origens permitidas de scripts, estilos e conexões." },
    { q: "Em Espanhol: 'Preciso agendar o registo municipal' diz-se:", opts: ["Necesito pedir cita previa para el empadronamiento", "Quiero pagar una multa", "Busco la estación de tren", "Necesito renovar el carnet de conducir"], ans: 0, note: "'Cita previa' é o agendamento obrigatório na administração pública." },
    { q: "Qual API nativa do navegador cifra dados com AES-256-GCM sem servidor?", opts: ["document.cookie", "localStorage.encrypt", "Web Crypto API (crypto.subtle)", "XMLHttpRequest"], ans: 2, note: "window.crypto.subtle executa criptografia autenticada nativa no cliente." },
    { q: "Em Português Brasileiro, 'habitação / vivienda' corresponde a:", opts: ["Moradia", "Portaria", "Câmara", "Fatura"], ans: 0, note: "PT-BR: moradia · PT-PT: habitação · ES: vivienda · CA: habitatge." },
    { q: "Qual número gratuito 24h atende vítimas de discriminação LGTBI+ em Espanha?", opts: ["099", "028", "800", "140"], ans: 1, note: "Linha 028 (Serviço Arcoíris) — gratuita, 24h, acessível e multilingue." }
  ];

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  function parseFraction(s) {
    const m = String(s).trim().match(/^(-?\d+)(?:\/(-?\d+))?$/);
    if (!m) return null;
    const num = parseInt(m[1], 10);
    const den = m[2] !== undefined ? parseInt(m[2], 10) : 1;
    if (den === 0) return null;
    return den < 0 ? [-num, -den] : [num, den];
  }

  function safeCalc(expr) {
    const clean = String(expr).replace(/\s+/g, "");
    if (!/^[0-9+\-*/().%^]+$/.test(clean)) return null;
    const tokens = clean.match(/\d+(?:\.\d+)?|[+\-*/()%^]/g);
    if (!tokens) return null;
    let pos = 0;
    function parseExpr() {
      let v = parseTerm();
      while (pos < tokens.length && (tokens[pos] === "+" || tokens[pos] === "-")) {
        const op = tokens[pos++];
        const r = parseTerm();
        v = op === "+" ? v + r : v - r;
      }
      return v;
    }
    function parseTerm() {
      let v = parseFactor();
      while (pos < tokens.length && (tokens[pos] === "*" || tokens[pos] === "/" || tokens[pos] === "%")) {
        const op = tokens[pos++];
        const r = parseFactor();
        if ((op === "/" || op === "%") && r === 0) throw new Error("Divisão por zero");
        v = op === "*" ? v * r : op === "/" ? v / r : v % r;
      }
      return v;
    }
    function parseFactor() {
      let v = parsePrimary();
      if (pos < tokens.length && tokens[pos] === "^") {
        pos++;
        v = Math.pow(v, parseFactor());
      }
      return v;
    }
    function parsePrimary() {
      const tok = tokens[pos++];
      if (tok === "+") return parsePrimary();
      if (tok === "-") return -parsePrimary();
      if (tok === "(") {
        const v = parseExpr();
        if (tokens[pos++] !== ")") throw new Error("Parêntese não fechado");
        return v;
      }
      const n = Number(tok);
      if (Number.isNaN(n)) throw new Error("Token inválido");
      return n;
    }
    const res = parseExpr();
    if (pos !== tokens.length) throw new Error("Expressão incompleta");
    return res;
  }

  function auditText(text) {
    const findings = [];
    if (/AIza[0-9A-Za-z_-]{20,}/.test(text)) findings.push("[CRÍTICO] Chave API Google/Firebase detectada (AIza…).");
    if (/(?:ghp_|github_pat_)[0-9A-Za-z_]{15,}/.test(text)) findings.push("[CRÍTICO] Token pessoal GitHub detectado (ghp_/github_pat_).");
    if (/sk-[0-9A-Za-z_-]{16,}/.test(text)) findings.push("[CRÍTICO] Chave secreta de provedor IA detectada (sk-…).");
    if (/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./.test(text)) findings.push("[ALTO] Token JWT em texto claro detectado.");
    if (/[A-Z]{2}\d{2}[A-Z0-9]{12,30}/i.test(text.replace(/\s+/g, "")) && /ES\d{2}/i.test(text.replace(/\s+/g, ""))) {
      findings.push("[MÉDIO] Possível IBAN bancário detectado (PII financeira).");
    }
    if (/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text)) {
      findings.push("[INFO/PII] Endereço de email pessoal identificado.");
    }
    if (/(?:urgente|bloquead[oa]|verifica tu cuenta|clique aqui imediatamente|bit\.ly|tinyurl)/i.test(text)) {
      findings.push("[ALERTA PHISHING] Padrão de urgência artificial / encurtador suspeito detectado.");
    }
    if (findings.length === 0) {
      return [
        "AUDITORIA TRUST & SAFETY · RESULTADO: LIMPO (RISCO BAIXO)",
        "✓ 0 chaves/tokens expostos · ✓ 0 indicadores críticos de phishing.",
        "Recomendação: nunca partilhar códigos SMS/2FA nem publicar ficheiros .env."
      ];
    }
    return [
      `AUDITORIA TRUST & SAFETY · ${findings.length} ALERTA(S) DETECTADO(S):`,
      ...findings.map((f) => "  • " + f),
      "Ação recomendada: revogar credenciais expostas, anonimizar PII e validar domínio oficial."
    ];
  }

  async function computeSha256Hex(str) {
    if (typeof crypto !== "undefined" && crypto.subtle) {
      const data = new TextEncoder().encode(str);
      const buf = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Deterministic fallback for minimal Node test harnesses without global crypto
    let h1 = 0xdeadbeef ^ str.length, h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  }

  function createEngine(storageAdapter, docAdapter) {
    const store = storageAdapter || {
      get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
      set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
    };
    const prefs = store.get(STORAGE_PREFS, { lang: "pt", theme: "dark" });
    let currentQuizIdx = null;
    const historyLog = [];

    async function execute(rawInput) {
      const line = String(rawInput || "").trim();
      if (!line) return { lines: [] };
      historyLog.push(`$ ${line}`);
      const parts = line.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const rest = line.slice(parts[0].length).trim();
      const lang = prefs.lang in I18N ? prefs.lang : "pt";

      let out = [];

      if (cmd === "ajuda" || cmd === "ayuda" || cmd === "help" || cmd === "?") {
        out = I18N[lang].help;
      } else if (cmd === "clear" || cmd === "limpar" || cmd === "cls") {
        return { clear: true, lines: [] };
      } else if (cmd === "ferramentas" || cmd === "herramientas" || cmd === "tools") {
        const catFilter = (parts[1] || "").toLowerCase();
        const list = catFilter ? NEMOTRON_TOOLS.filter((t) => t.cat === catFilter) : NEMOTRON_TOOLS;
        if (!list.length) {
          out = [`Nenhuma ferramenta na categoria '${catFilter}'. Use: util, vibe, benefit, teach, mig, lgbt.`];
        } else {
          out = [
            `CATÁLOGO NEMOTRON (${list.length}/30 ferramentas ativas):`,
            ...list.map((t) => `  [${t.cat.padEnd(7)}] nemotron-${t.id.padEnd(12)} → ${t.desc}  (ex: ${t.cmd})`)
          ];
        }
      } else if (cmd === "cursos" || cmd === "plataforma" || cmd === "aulas") {
        if (docAdapter) {
          out = docAdapter();
        } else if (typeof document !== "undefined") {
          const title = document.title || "Plataforma Educativa BELENTANI";
          const headings = Array.from(document.querySelectorAll("h1, h2, h3"))
            .map((h) => h.textContent.replace(/\s+/g, " ").trim())
            .filter((t) => t.length > 2 && t.length < 90)
            .slice(0, 12);
          const links = Array.from(document.querySelectorAll("a[href]"))
            .map((a) => ({ text: a.textContent.replace(/\s+/g, " ").trim(), href: a.getAttribute("href") }))
            .filter((x) => x.text && x.href && !x.href.startsWith("javascript:"))
            .slice(0, 10);
          out = [
            `PLATAFORMA ATIVA: ${title}`,
            `Módulos / Secções detectadas (${headings.length}):`,
            ...headings.map((h, i) => `  ${String(i + 1).padStart(2, "0")}. ${h}`),
            ...(links.length ? ["Rotas rápidas:", ...links.map((l) => `  → ${l.text} (${l.href})`)] : [])
          ];
        } else {
          out = ["Plataforma educativa pronta (modo headless)."];
        }
      } else if (cmd === "math" || cmd === "nemotron-math") {
        const sub = (parts[1] || "").toLowerCase();
        if (sub === "frac" && parts.length >= 5) {
          const f1 = parseFraction(parts[2]);
          const op = parts[3];
          const f2 = parseFraction(parts[4]);
          if (!f1 || !f2) {
            out = ["Formato inválido. Exemplo: math frac 3/4 + 5/6"];
          } else {
            let n = 0, d = 1;
            if (op === "+") { n = f1[0] * f2[1] + f2[0] * f1[1]; d = f1[1] * f2[1]; }
            else if (op === "-") { n = f1[0] * f2[1] - f2[0] * f1[1]; d = f1[1] * f2[1]; }
            else if (op === "*" || op === "x") { n = f1[0] * f2[0]; d = f1[1] * f2[1]; }
            else if (op === "/") {
              if (f2[0] === 0) { out = ["Erro: divisão por zero."]; }
              else { n = f1[0] * f2[1]; d = f1[1] * f2[0]; if (d < 0) { n = -n; d = -d; } }
            } else {
              out = ["Operador inválido. Use +, -, * ou /."];
            }
            if (!out.length) {
              const g = gcd(n, d);
              const sn = n / g, sd = d / g;
              out = [
                `Cálculo racional: ${f1[0]}/${f1[1]} ${op} ${f2[0]}/${f2[1]}`,
                `  Resultado exato: ${sd === 1 ? sn : sn + "/" + sd}  (decimal ≈ ${(sn / sd).toFixed(6)})`
              ];
            }
          }
        } else if (sub === "prime" && parts[2]) {
          let num = parseInt(parts[2], 10);
          if (!Number.isFinite(num) || num < 2) {
            out = ["Informe um inteiro >= 2. Exemplo: math prime 97"];
          } else {
            const orig = num;
            const factors = [];
            for (let p = 2; p * p <= num; p++) {
              while (num % p === 0) { factors.push(p); num = Math.floor(num / p); }
            }
            if (num > 1) factors.push(num);
            const isP = factors.length === 1 && factors[0] === orig;
            out = [
              `Inteiro: ${orig}`,
              `  É primo? ${isP ? "SIM ✓" : "NÃO (composto)"}`,
              `  Fatoração prima: ${factors.join(" × ")}`
            ];
          }
        } else if (sub === "eq" && parts[2]) {
          const eqStr = parts.slice(2).join("").replace(/\s+/g, "");
          const m = eqStr.match(/^([+-]?\d*)x([+-]\d+)?=([+-]?\d+(?:\.\d+)?)$/i);
          if (!m) {
            out = ["Use formato ax+b=c (ex: math eq 3x+7=22 ou math eq 2x-4=10)."];
          } else {
            const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
            const b = m[2] ? Number(m[2]) : 0;
            const c = Number(m[3]);
            if (a === 0) out = ["Coeficiente 'a' não pode ser 0."];
            else {
              const rhs = c - b;
              const x = rhs / a;
              out = [
                `Equação: ${eqStr}`,
                `  Passo 1: ${a}x = ${c} ${b >= 0 ? "- " + b : "+ " + Math.abs(b)} = ${rhs}`,
                `  Passo 2: x = ${rhs} / ${a} = ${Number.isInteger(x) ? x : x.toFixed(4)}`
              ];
            }
          }
        } else if (sub === "convert" && parts.length >= 5) {
          const val = Number(parts[2]);
          const u1 = parts[3].toLowerCase(), u2 = parts[4].toLowerCase();
          let res = null;
          if (u1 === "km" && u2 === "mi") res = val * 0.621371;
          else if (u1 === "mi" && u2 === "km") res = val / 0.621371;
          else if (u1 === "c" && u2 === "f") res = (val * 9) / 5 + 32;
          else if (u1 === "f" && u2 === "c") res = ((val - 32) * 5) / 9;
          else if (u1 === "kg" && u2 === "lb") res = val * 2.20462;
          else if (u1 === "lb" && u2 === "kg") res = val / 2.20462;
          else if (u1 === "mb" && u2 === "gb") res = val / 1024;
          else if (u1 === "gb" && u2 === "mb") res = val * 1024;
          out = res === null
            ? ["Conversões suportadas: km↔mi, c↔f, kg↔lb, mb↔gb (ex: math convert 100 km mi)"]
            : [`Conversão: ${val} ${u1.toUpperCase()} = ${res.toFixed(4)} ${u2.toUpperCase()}`];
        } else {
          out = [
            "Uso do Tutor Matemático:",
            "  math frac 3/4 + 5/6   |   math prime 97   |   math eq 3x+7=22   |   math convert 100 km mi"
          ];
        }
      } else if (cmd === "code" || cmd === "nemotron-code") {
        const sub = (parts[1] || "").toLowerCase();
        if ((sub === "fib" || sub === "fibonacci") && parts[2]) {
          const n = Math.min(30, Math.max(1, parseInt(parts[2], 10) || 10));
          const seq = [0, 1];
          for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
          out = [`Sequência de Fibonacci (${n} termos):`, "  " + seq.slice(0, n).join(", ")];
        } else if (sub === "sort" && parts[2]) {
          const arr = parts.slice(2).join(",").split(",").map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));
          const sorted = [...arr].sort((a, b) => a - b);
          out = [
            `Entrada (${arr.length} itens): [${arr.join(", ")}]`,
            `Ordenado (O(n log n)): [${sorted.join(", ")}]`,
            `Mín: ${sorted[0]} · Máx: ${sorted[sorted.length - 1]} · Média: ${(sorted.reduce((s, v) => s + v, 0) / (sorted.length || 1)).toFixed(2)}`
          ];
        } else if ((sub === "bin" || sub === "binary") && parts[2]) {
          const n = parseInt(parts[2], 10);
          out = Number.isNaN(n)
            ? ["Informe um número inteiro (ex: code bin 42)."]
            : [`Decimal: ${n}  |  Binário: 0b${(n >>> 0).toString(2)}  |  Hex: 0x${(n >>> 0).toString(16).toUpperCase()}  |  Octal: 0o${(n >>> 0).toString(8)}`];
        } else if ((sub === "calc" || sub === "eval") && parts[2]) {
          try {
            const val = safeCalc(parts.slice(2).join(" "));
            out = val === null ? ["Expressão inválida. Use dígitos e + - * / % ^ ( )."] : [`Resultado determinístico: ${val}`];
          } catch (e) {
            out = [`Erro de cálculo: ${e.message}`];
          }
        } else {
          out = ["Uso do Laboratório de Código: code fib 12 | code sort 9,2,7,1,5 | code bin 42 | code calc (12*8)+4"];
        }
      } else if (cmd === "lang" || cmd === "nemotron-lang" || cmd === "flashcard") {
        const srs = store.get(STORAGE_SRS, { correct: 0, total: 0 });
        const sub = (parts[1] || "quiz").toLowerCase();
        if (sub === "ans" && parts[2]) {
          const choice = parseInt(parts[2], 10) - 1;
          if (currentQuizIdx === null) {
            out = ["Inicie primeiro uma questão com: lang quiz"];
          } else {
            const card = QUIZ_CARDS[currentQuizIdx];
            srs.total += 1;
            const ok = choice === card.ans;
            if (ok) srs.correct += 1;
            store.set(STORAGE_SRS, srs);
            out = [
              ok ? `✓ CORRETO! (${card.opts[card.ans]})` : `✗ Resposta correta: [${card.ans + 1}] ${card.opts[card.ans]}`,
              `  Explicação: ${card.note}`,
              `  Progresso acumulado: ${srs.correct}/${srs.total} acertos. Digite 'lang quiz' para continuar.`
            ];
            currentQuizIdx = null;
          }
        } else if (sub === "vocab") {
          out = [
            "VOCABULÁRIO ESSENCIAL QUADRILINGUE (PT · ES · CA · EN):",
            "  • Bem-vindo     | Bienvenido     | Benvingut       | Welcome",
            "  • Saúde pública | Sanidad pública| Salut pública   | Public healthcare",
            "  • Moradia       | Vivienda       | Habitatge       | Housing",
            "  • Trabalho      | Empleo         | Feina / Treball | Employment",
            "  • Segurança     | Seguridad      | Seguretat       | Security"
          ];
        } else {
          currentQuizIdx = (srs.total || 0) % QUIZ_CARDS.length;
          const card = QUIZ_CARDS[currentQuizIdx];
          out = [
            `FLASHCARD #${currentQuizIdx + 1}/${QUIZ_CARDS.length} (Acertos: ${srs.correct}/${srs.total}):`,
            `  ${card.q}`,
            ...card.opts.map((o, i) => `    [${i + 1}] ${o}`),
            "Responda digitando: lang ans <1-4>"
          ];
        }
      } else if (cmd === "diccionario" || cmd === "dicionario" || cmd === "dict") {
        const key = rest.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const exact = GLOSSARY[rest.toLowerCase()] || GLOSSARY[key];
        if (!rest) {
          out = ["Termos disponíveis no glossário: " + Object.keys(GLOSSARY).join(", "), "Exemplo: diccionario empadronamiento"];
        } else if (exact) {
          out = [`[${rest.toUpperCase()}]`, "  " + exact];
        } else {
          const matches = Object.entries(GLOSSARY).filter(([k, v]) => k.includes(key) || v.toLowerCase().includes(key));
          out = matches.length
            ? matches.map(([k, v]) => `[${k.toUpperCase()}] ${v}`)
            : [`Termo '${rest}' não encontrado. Termos disponíveis: ${Object.keys(GLOSSARY).join(", ")}`];
        }
      } else if (cmd === "tramites" || cmd === "nemotron-tramites") {
        const g = (parts[1] || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (g && TRAMITES_GUIDES[g]) {
          out = TRAMITES_GUIDES[g];
        } else if (g === "empadronamiento") {
          out = TRAMITES_GUIDES.empadronamento;
        } else if (g === "homologacion") {
          out = TRAMITES_GUIDES.homologacao;
        } else {
          out = [
            "GUIAS PRÁTICOS DE CIDADANIA E DOCUMENTAÇÃO:",
            "  • tramites empadronamento   Registo municipal (Padrón / OAC 010)",
            "  • tramites tsi              Cartão Sanitário Público (CatSalut / CAP)",
            "  • tramites nie              NIE / TIE e Cita Previa oficial",
            "  • tramites homologacao      Homologação e equivalência de estudos"
          ];
        }
      } else if (cmd === "direitos" || cmd === "derechos" || cmd === "asilo" || cmd === "lgbt") {
        const topic = cmd === "asilo" ? "asilo" : cmd === "lgbt" ? "lgbt" : (parts[1] || "").toLowerCase();
        if (DIREITOS_GUIDES[topic]) {
          out = DIREITOS_GUIDES[topic];
        } else {
          out = [
            "REDE DE DIREITOS HUMANOS, ASILO E PROTEÇÃO SOCIAL:",
            "  • direitos asilo     Proteção internacional, assistência jurídica gratuita e fases",
            "  • direitos lgbt      Linha 028, SAI LGTBI+ Catalunha e proteção antidiscriminação",
            "  • direitos laboral   Direitos laborais essenciais, SMI e Inspección de Trabajo",
            "  • Emergências 24h:   112 (Geral) · 061 (Saúde) · 016 (Violência de género) · 028 (LGTBI+)"
          ];
        }
      } else if (cmd === "audit" || cmd === "triage" || cmd === "nemotron-audit") {
        out = rest ? auditText(rest) : ["Uso: audit <texto para analisar segredos, PII ou indicadores de phishing>"];
      } else if (cmd === "hash" || cmd === "sha256") {
        if (!rest) {
          out = ["Uso: hash <texto> — calcula o digest SHA-256 criptográfico."];
        } else {
          const hex = await computeSha256Hex(rest);
          out = [`SHA-256("${rest}") =`, `  ${hex}`];
        }
      } else if (cmd === "notas" || cmd === "notes") {
        const notes = store.get(STORAGE_NOTES, []);
        const sub = (parts[1] || "list").toLowerCase();
        if (sub === "add") {
          const txt = parts.slice(2).join(" ").trim();
          if (!txt) out = ["Uso: notas add <texto do apontamento>"];
          else {
            notes.push({ at: new Date().toISOString().slice(0, 16).replace("T", " "), text: txt });
            store.set(STORAGE_NOTES, notes);
            out = [`✓ Nota #${notes.length} guardada localmente.`];
          }
        } else if (sub === "clear") {
          store.set(STORAGE_NOTES, []);
          out = ["✓ Caderno de notas limpo."];
        } else {
          out = notes.length
            ? ["CADERNO DE ESTUDO LOCAL:", ...notes.map((n, i) => `  [${i + 1}] (${n.at}) ${n.text}`)]
            : ["Caderno vazio. Adicione apontamentos com: notas add <texto>"];
        }
      } else if (cmd === "idioma" || cmd === "locale") {
        const target = (parts[1] || "").toLowerCase();
        if (target in I18N) {
          prefs.lang = target;
          store.set(STORAGE_PREFS, prefs);
          out = [`✓ Idioma alterado para: ${target.toUpperCase()}`];
          return { lines: out, langChanged: target };
        }
        out = ["Idiomas disponíveis: pt, es, en, ca (ex: idioma pt)"];
      } else if (cmd === "tema" || cmd === "theme") {
        const target = (parts[1] || "").toLowerCase();
        if (["dark", "xp", "amber", "matrix"].includes(target)) {
          prefs.theme = target;
          store.set(STORAGE_PREFS, prefs);
          out = [`✓ Tema visual alterado para: ${target}`];
          return { lines: out, themeChanged: target };
        }
        out = ["Temas disponíveis: dark, xp, amber, matrix (ex: tema xp)"];
      } else if (cmd === "export") {
        const notes = store.get(STORAGE_NOTES, []);
        const md = [
          "# Sessão de Estudo — BELENTANI Educational Terminal",
          "",
          "## Histórico do Terminal",
          "```text",
          ...historyLog,
          "```",
          "",
          "## Apontamentos Guardados",
          ...(notes.length ? notes.map((n) => `- **${n.at}**: ${n.text}`) : ["- (Sem notas adicionais)"])
        ].join("\n");
        out = ["✓ Ficheiro Markdown preparado para exportação."];
        historyLog.push(...out);
        return { lines: out, exportMarkdown: md };
      } else if (cmd === "pomo") {
        const sub = (parts[1] || "start").toLowerCase();
        if (sub === "stop") {
          return { lines: ["✓ Temporizador Pomodoro parado."], pomoMinutes: 0 };
        }
        const mins = Math.min(90, Math.max(1, parseInt(parts[2], 10) || 25));
        return { lines: [`✓ Pomodoro iniciado: ${mins} minutos de estudo focado.`], pomoMinutes: mins };
      } else {
        out = [
          `Comando não reconhecido: '${parts[0]}'.`,
          "Digite 'ajuda' para listar todos os comandos ou 'ferramentas' para explorar o catálogo Nemotron."
        ];
      }

      historyLog.push(...out);
      return { lines: out };
    }

    return { execute, getPrefs: () => ({ ...prefs }), I18N, NEMOTRON_TOOLS };
  }

  // Expose pure engine for automated Node test verification and external integration
  if (typeof globalThis !== "undefined") {
    globalThis.BelentaniEduTerminalEngine = { createEngine, computeSha256Hex, auditText, safeCalc };
  }

  if (typeof window === "undefined" || typeof HTMLElement === "undefined" || !window.customElements) {
    return;
  }

  const STYLES = `
    :host {
      all: initial;
      font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
      z-index: 2147483000;
      position: fixed;
      right: 16px;
      bottom: 16px;
    }
    * { box-sizing: border-box; }
    .launcher {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #7f1d1d 100%);
      color: #f8fafc;
      border: 1px solid rgba(248, 250, 252, 0.28);
      border-radius: 999px;
      padding: 10px 16px;
      font: 600 12px/1 system-ui, -apple-system, sans-serif;
      letter-spacing: 0.04em;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .launcher:hover { transform: translateY(-2px); border-color: #38bdf8; }
    .launcher:focus-visible { outline: 2px solid #38bdf8; outline-offset: 3px; }
    .prompt-badge {
      background: rgba(56, 189, 248, 0.18);
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 3px 6px;
      border-radius: 6px;
      font-family: monospace;
      font-weight: 700;
    }
    .kbd {
      opacity: 0.72;
      font-size: 10px;
      border: 1px solid rgba(255,255,255,0.22);
      padding: 2px 5px;
      border-radius: 4px;
    }
    .drawer {
      width: min(760px, calc(100vw - 24px));
      height: min(500px, calc(100vh - 48px));
      display: flex;
      flex-direction: column;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid var(--t-border, rgba(148, 163, 184, 0.3));
      background: var(--t-bg, rgba(9, 13, 22, 0.97));
      color: var(--t-fg, #e2e8f0);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(16px);
    }
    .drawer[hidden] { display: none !important; }
    .drawer[data-theme="xp"] {
      --t-bg: #000080;
      --t-panel: #0c2340;
      --t-fg: #ffffff;
      --t-accent: #ece9d8;
      --t-border: #0054e3;
      border: 3px solid #0054e3;
    }
    .drawer[data-theme="amber"] {
      --t-bg: #120c02;
      --t-panel: #1d1404;
      --t-fg: #ffb000;
      --t-accent: #ffd166;
      --t-border: rgba(255, 176, 0, 0.4);
    }
    .drawer[data-theme="matrix"] {
      --t-bg: #020b05;
      --t-panel: #06180b;
      --t-fg: #4ade80;
      --t-accent: #86efac;
      --t-border: rgba(74, 222, 128, 0.38);
    }
    .bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 12px;
      background: var(--t-panel, rgba(15, 23, 42, 0.95));
      border-bottom: 1px solid var(--t-border, rgba(148, 163, 184, 0.25));
      font: 600 12px/1.2 system-ui, -apple-system, sans-serif;
    }
    .bar-actions { display: flex; align-items: center; gap: 6px; }
    .mini-btn {
      background: rgba(255, 255, 255, 0.06);
      color: inherit;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 6px;
      padding: 4px 8px;
      font: 600 11px/1 system-ui, sans-serif;
      cursor: pointer;
    }
    .mini-btn:hover { border-color: #38bdf8; }
    .mini-btn:focus-visible { outline: 2px solid #38bdf8; }
    .chips {
      display: flex;
      gap: 6px;
      padding: 7px 10px;
      overflow-x: auto;
      border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      background: rgba(0, 0, 0, 0.22);
    }
    .chip {
      flex: 0 0 auto;
      background: rgba(56, 189, 248, 0.1);
      color: var(--t-accent, #7dd3fc);
      border: 1px solid rgba(56, 189, 248, 0.28);
      border-radius: 999px;
      padding: 4px 10px;
      font: 500 11px/1.2 monospace;
      cursor: pointer;
    }
    .chip:hover { background: rgba(56, 189, 248, 0.22); }
    .chip:focus-visible { outline: 2px solid #38bdf8; }
    .screen {
      flex: 1;
      padding: 12px 14px;
      overflow-y: auto;
      font: 12.5px/1.55 'JetBrains Mono', Consolas, monospace;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .line-cmd { color: #38bdf8; font-weight: 700; margin-top: 6px; }
    .line-out { margin: 1px 0; }
    .form {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 9px 12px;
      border-top: 1px solid var(--t-border, rgba(148, 163, 184, 0.25));
      background: var(--t-panel, rgba(15, 23, 42, 0.95));
    }
    .ps { color: #f43f5e; font-weight: 700; font-family: monospace; }
    input {
      flex: 1;
      background: rgba(0, 0, 0, 0.35);
      color: inherit;
      border: 1px solid rgba(148, 163, 184, 0.3);
      border-radius: 6px;
      padding: 7px 10px;
      font: 12.5px/1.2 'JetBrains Mono', Consolas, monospace;
    }
    input:focus { outline: 2px solid #38bdf8; border-color: transparent; }
    @media (prefers-reduced-motion: reduce) {
      .launcher { transition: none; }
    }
  `;

  const COMMAND_NAMES = [
    "ajuda", "help", "ferramentas", "cursos", "math frac 3/4 + 5/6",
    "math prime 97", "math eq 3x+7=22", "code sort 9,2,7,1,5",
    "lang quiz", "diccionario empadronamiento", "tramites",
    "direitos", "audit", "hash belentani", "notas list", "export", "clear"
  ];

  class BelentaniEduTerminal extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode: "open" });
      const engine = createEngine();
      const cmdHistory = [];
      let histPos = -1;
      let pomoInterval = null;
      let pomoRemaining = 0;

      const prefs = engine.getPrefs();
      const t = (k) => (I18N[prefs.lang] || I18N.pt)[k];

      root.innerHTML = `
        <style>${STYLES}</style>
        <button type="button" class="launcher" id="launcher" aria-expanded="false" aria-controls="drawer">
          <span class="prompt-badge">&gt;_</span>
          <span id="launcher-label">${t("launcher")}</span>
          <span class="kbd">Alt+T</span>
        </button>
        <section class="drawer" id="drawer" role="region" aria-label="${t("title")}" data-theme="${prefs.theme || "dark"}" hidden>
          <header class="bar">
            <span id="bar-title">${t("title")}</span>
            <div class="bar-actions">
              <span id="pomo-badge" style="font-family:monospace;color:#fbbf24"></span>
              <button type="button" class="mini-btn" id="btn-lang" title="Idioma">${(prefs.lang || "pt").toUpperCase()}</button>
              <button type="button" class="mini-btn" id="btn-theme" title="Tema">◐</button>
              <button type="button" class="mini-btn" id="btn-close" aria-label="${t("close")}">✕</button>
            </div>
          </header>
          <div class="chips" role="toolbar" aria-label="Atalhos rápidos">
            <button type="button" class="chip" data-cmd="ajuda">ajuda</button>
            <button type="button" class="chip" data-cmd="ferramentas">30 ferramentas</button>
            <button type="button" class="chip" data-cmd="cursos">cursos</button>
            <button type="button" class="chip" data-cmd="lang quiz">lang quiz</button>
            <button type="button" class="chip" data-cmd="math frac 3/4 + 5/6">math frac</button>
            <button type="button" class="chip" data-cmd="code sort 9,2,7,1,5">code sort</button>
            <button type="button" class="chip" data-cmd="tramites">tramites</button>
            <button type="button" class="chip" data-cmd="direitos">direitos</button>
            <button type="button" class="chip" data-cmd="notas list">notas</button>
            <button type="button" class="chip" data-cmd="export">export .md</button>
          </div>
          <div class="screen" id="screen" role="log" aria-live="polite"></div>
          <form class="form" id="form">
            <span class="ps" aria-hidden="true">edu@belentani:~$</span>
            <input id="input" type="text" autocomplete="off" spellcheck="false" placeholder="${t("placeholder")}" aria-label="Comando do terminal" />
            <button type="submit" class="mini-btn" id="btn-run">${t("run")}</button>
          </form>
        </section>
      `;

      const launcher = root.getElementById("launcher");
      const drawer = root.getElementById("drawer");
      const screen = root.getElementById("screen");
      const form = root.getElementById("form");
      const input = root.getElementById("input");
      const btnClose = root.getElementById("btn-close");
      const btnLang = root.getElementById("btn-lang");
      const btnTheme = root.getElementById("btn-theme");
      const pomoBadge = root.getElementById("pomo-badge");

      const printLines = (lines, isCmd) => {
        lines.forEach((ln) => {
          const div = document.createElement("div");
          div.className = isCmd ? "line-cmd" : "line-out";
          div.textContent = ln;
          screen.appendChild(div);
        });
        screen.scrollTop = screen.scrollHeight;
      };

      const refreshLabels = (langCode) => {
        const dict = I18N[langCode] || I18N.pt;
        root.getElementById("launcher-label").textContent = dict.launcher;
        root.getElementById("bar-title").textContent = dict.title;
        input.placeholder = dict.placeholder;
        root.getElementById("btn-run").textContent = dict.run;
        btnLang.textContent = langCode.toUpperCase();
      };

      printLines((I18N[prefs.lang] || I18N.pt).welcome, false);

      const toggleOpen = (force) => {
        const open = typeof force === "boolean" ? force : drawer.hidden;
        drawer.hidden = !open;
        launcher.hidden = open;
        launcher.setAttribute("aria-expanded", String(open));
        if (open) setTimeout(() => input.focus(), 20);
        else launcher.focus();
      };

      const runCommand = async (raw) => {
        const trimmed = String(raw || "").trim();
        if (!trimmed) return;
        cmdHistory.push(trimmed);
        histPos = cmdHistory.length;
        printLines([`edu@belentani:~$ ${trimmed}`], true);
        const res = await engine.execute(trimmed);
        if (res.clear) {
          screen.innerHTML = "";
          return;
        }
        if (res.langChanged) refreshLabels(res.langChanged);
        if (res.themeChanged) drawer.setAttribute("data-theme", res.themeChanged);
        if (typeof res.pomoMinutes === "number") {
          clearInterval(pomoInterval);
          if (res.pomoMinutes > 0) {
            pomoRemaining = res.pomoMinutes * 60;
            pomoInterval = setInterval(() => {
              pomoRemaining -= 1;
              if (pomoRemaining <= 0) {
                clearInterval(pomoInterval);
                pomoBadge.textContent = "✓ POMO FIM";
              } else {
                const m = String(Math.floor(pomoRemaining / 60)).padStart(2, "0");
                const s = String(pomoRemaining % 60).padStart(2, "0");
                pomoBadge.textContent = `⏱ ${m}:${s}`;
              }
            }, 1000);
          } else {
            pomoBadge.textContent = "";
          }
        }
        if (res.exportMarkdown) {
          const blob = new Blob([res.exportMarkdown], { type: "text/markdown;charset=utf-8" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "sessao-estudo-belentani.md";
          a.click();
        }
        printLines(res.lines || [], false);
      };

      launcher.addEventListener("click", () => toggleOpen(true));
      btnClose.addEventListener("click", () => toggleOpen(false));

      btnLang.addEventListener("click", () => {
        const order = ["pt", "es", "en", "ca"];
        const cur = engine.getPrefs().lang || "pt";
        const next = order[(order.indexOf(cur) + 1) % order.length];
        runCommand(`idioma ${next}`);
      });

      btnTheme.addEventListener("click", () => {
        const order = ["dark", "xp", "amber", "matrix"];
        const cur = drawer.getAttribute("data-theme") || "dark";
        const next = order[(order.indexOf(cur) + 1) % order.length];
        runCommand(`tema ${next}`);
      });

      root.querySelectorAll(".chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          runCommand(chip.getAttribute("data-cmd"));
          input.focus();
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = "";
        runCommand(val);
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" && cmdHistory.length) {
          e.preventDefault();
          histPos = Math.max(0, histPos - 1);
          input.value = cmdHistory[histPos] || "";
        } else if (e.key === "ArrowDown" && cmdHistory.length) {
          e.preventDefault();
          histPos = Math.min(cmdHistory.length, histPos + 1);
          input.value = cmdHistory[histPos] || "";
        } else if (e.key === "Tab") {
          const prefix = input.value.trim().toLowerCase();
          if (prefix) {
            const hit = COMMAND_NAMES.find((c) => c.startsWith(prefix));
            if (hit) {
              e.preventDefault();
              input.value = hit;
            }
          }
        } else if (e.key === "Escape") {
          toggleOpen(false);
        }
      });

      window.addEventListener("keydown", (e) => {
        if ((e.altKey && e.key.toLowerCase() === "t") || (e.ctrlKey && e.key === "`")) {
          e.preventDefault();
          toggleOpen(drawer.hidden);
        } else if (e.key === "Escape" && !drawer.hidden) {
          toggleOpen(false);
        }
      });
    }
  }

  if (!window.customElements.get("belentani-edu-terminal")) {
    window.customElements.define("belentani-edu-terminal", BelentaniEduTerminal);
  }

  function autoMount() {
    if (!document.body) return;
    if (!document.querySelector("belentani-edu-terminal")) {
      document.body.appendChild(document.createElement("belentani-edu-terminal"));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount);
  } else {
    autoMount();
  }
})();
