"use strict";
// =====================================================================
// BARCELONA SPORTING CLUB - CONTRACT LIFECYCLE MANAGEMENT (CLM)
// Plataforma Legal y Gestión de Contratos - Inspirado en Ironclad
// Colores Oficiales: Amarillo Canario (#FFCE00), Negro (#0A0D14), Rojo (#DC2626)
// =====================================================================
const { useState, useEffect, useMemo, useRef } = React;
// -------------------------------------------------------------
// DEFINICIÓN DE LOS 7 MÓDULOS DE CONTRATOS
// -------------------------------------------------------------
const CONTRACT_MODULES = {
    jugadores: {
        id: 'jugadores',
        name: 'Jugadores & Plantel',
        shortName: 'Jugadores',
        description: 'Contratos profesionales deportivos, préstamos, derechos federativos, primas y cláusulas de rescisión.',
        icon: 'user-check',
        color: 'from-amber-500 to-yellow-400',
        borderCol: 'border-yellow-400',
        badgeBg: 'bg-yellow-400/10 text-yellow-300 border-yellow-400/30',
        accentColor: '#FFCE00',
        keywords: [
            'derechos federativos', 'derechos deportivos', 'futbolista', 'jugador', 'plantel profesional',
            'cláusula de rescisión', 'fef', 'fifa tms', 'ligapro', 'prima de fichaje', 'buy-out',
            'cesión temporal', 'transferencia definitiva', 'conmebol', 'partidos jugados', 'goles'
        ]
    },
    auspicios: {
        id: 'auspicios',
        name: 'Auspicios & Patrocinios',
        shortName: 'Auspicios',
        description: 'Patrocinios comerciales, indumentaria, vallas LED Estadio Monumental, naming rights y exclusividad.',
        icon: 'megaphone',
        color: 'from-emerald-500 to-teal-400',
        borderCol: 'border-emerald-400',
        badgeBg: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
        accentColor: '#10B981',
        keywords: [
            'auspicio', 'patrocinio', 'patrocinador', 'auspiciante', 'naming rights', 'valla publicitaria',
            'valla led', 'pecho principal', 'camiseta oficial', 'visibilidad de marca', 'backing',
            'noche amarilla', 'exclusividad de categoría', 'publicidad'
        ]
    },
    administrativos: {
        id: 'administrativos',
        name: 'Administrativos & Personal',
        shortName: 'Administrativos',
        description: 'Contratos laborales de cuerpo técnico, gerencia deportiva, médicos, analistas y personal de oficinas.',
        icon: 'briefcase',
        color: 'from-blue-500 to-indigo-400',
        borderCol: 'border-blue-400',
        badgeBg: 'bg-blue-400/10 text-blue-300 border-blue-400/30',
        accentColor: '#3B82F6',
        keywords: [
            'código del trabajo', 'director técnico', 'cuerpo técnico', 'contrato individual de trabajo',
            'remuneración unificada', 'iess', 'afiliación', 'deber de confidencialidad', 'fidelidad',
            'personal administrativo', 'preparador físico', 'estratega', 'médico'
        ]
    },
    creditos: {
        id: 'creditos',
        name: 'Créditos & Financiamiento',
        shortName: 'Créditos',
        description: 'Operaciones de crédito bancario, mutuos dinerarios, fideicomisos de garantía y estructuración de deuda.',
        icon: 'landmark',
        color: 'from-cyan-500 to-blue-400',
        borderCol: 'border-cyan-400',
        badgeBg: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/30',
        accentColor: '#06B6D4',
        keywords: [
            'mutuo', 'crédito', 'línea de crédito', 'fideicomiso', 'fideicomiso mercantil', 'garantía fiduciaria',
            'pagaré', 'pagaré a la orden', 'tasa de interés', 'amortización', 'banco', 'superintendencia de bancos',
            'cesión de flujos', 'taquilla', 'derechos de transmisión'
        ]
    },
    licencias: {
        id: 'licencias',
        name: 'Licencias & Merchandising',
        shortName: 'Licencias',
        description: 'Licencias de marca comercial Barcelona SC, explotación de escudo, regalías y tiendas BSC Store.',
        icon: 'tag',
        color: 'from-purple-500 to-pink-400',
        borderCol: 'border-purple-400',
        badgeBg: 'bg-purple-400/10 text-purple-300 border-purple-400/30',
        accentColor: '#A855F7',
        keywords: [
            'licencia de marca', 'merchandising', 'senadi', 'signo distintivo', 'escudo oficial',
            'regalías', 'royalties', 'mínimo garantizado', 'bsc store', 'holograma', 'propiedad intelectual',
            'licenciatario', 'productos oficiales', 'piratería'
        ]
    },
    acuerdos_pago: {
        id: 'acuerdos_pago',
        name: 'Acuerdos de Pago & Pasivos',
        shortName: 'Acuerdos Pago',
        description: 'Convenios transaccionales con exjugadores, deudas homologadas FEF, FIFA DRC, IESS y planes de cuotas.',
        icon: 'scale',
        color: 'from-rose-500 to-red-400',
        borderCol: 'border-rose-400',
        badgeBg: 'bg-rose-400/10 text-rose-300 border-rose-400/30',
        accentColor: '#F43F5E',
        keywords: [
            'acuerdo de pago', 'convenio transaccional', 'reconocimiento de deuda', 'plan de pagos',
            'comisión disciplinaria', 'fef', 'fifa drc', 'tribunal arbitral', 'cuotas consecutivas',
            'aceleración de mora', 'suspensión de derechos', 'finiquito', 'mediación'
        ]
    },
    proveedores: {
        id: 'proveedores',
        name: 'Proveedores & Servicios',
        shortName: 'Proveedores',
        description: 'Contratos operativos del Estadio Monumental: seguridad privada, césped, ambulancias, chárter y catering.',
        icon: 'truck',
        color: 'from-orange-500 to-amber-400',
        borderCol: 'border-orange-400',
        badgeBg: 'bg-orange-400/10 text-orange-300 border-orange-400/30',
        accentColor: '#F97316',
        keywords: [
            'prestación de servicios', 'seguridad privada', 'proveedor', 'orden de servicio',
            'mantenimiento', 'estadio monumental', 'guardias', 'póliza de responsabilidad civil',
            'facturación', 'torniquetes', 'logística', 'chárter', 'catering'
        ]
    }
};
// -------------------------------------------------------------
// ETAPAS DEL CICLO DE VIDA (IRONCLAD WORKFLOW)
// -------------------------------------------------------------
const STAGES = {
    borrador: { label: 'Borrador / Solicitud', step: 1, color: 'bg-slate-700 text-slate-300' },
    revision: { label: 'Revisión Legal', step: 2, color: 'bg-indigo-900/60 text-indigo-300 border border-indigo-500/30' },
    aprobacion: { label: 'Aprobación & Firma', step: 3, color: 'bg-amber-900/60 text-amber-300 border border-amber-500/30' },
    activo: { label: 'Activo / Vigente', step: 4, color: 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/30' },
    por_vencer: { label: 'Por Vencer (< 60 d)', step: 5, color: 'bg-rose-900/60 text-rose-300 border border-rose-500/30' },
    archivado: { label: 'Liquidado / Archivado', step: 6, color: 'bg-slate-800 text-slate-400' }
};
// -------------------------------------------------------------
// CONTRATOS PRE-CARGADOS DE BARCELONA SPORTING CLUB
// -------------------------------------------------------------
const INITIAL_CONTRACTS = [
    {
        id: 'BSC-2024-JUG-001',
        moduleId: 'jugadores',
        title: 'Contrato Profesional y Derechos Deportivos - Aníbal Chalá',
        counterparty: 'Aníbal Hernán Chalá Ayoví',
        amountUSD: 900000,
        startDate: '2024-01-01',
        endDate: '2026-12-31',
        stage: 'activo',
        riskLevel: 'Medio',
        description: 'Vínculo deportivo profesional para LigaPro y Copa CONMEBOL Libertadores. Cláusula de rescisión fijada en USD 3.5M.',
        keyClauses: [
            'Remuneración mensual unificada: USD $25,000.',
            'Cláusula de rescisión (Buy-out): USD $3,500,000 exterior / USD $5,000,000 mercado local.',
            'Bono por clasificación a fase de grupos Conmebol Libertadores: USD $50,000.',
            'Inscripción formal validada en FIFA TMS y Federación Ecuatoriana de Fútbol (FEF).'
        ],
        installments: [
            { id: 1, concept: 'Prima inicial de fichaje', amount: 150000, dueDate: '2024-01-15', status: 'Pagado' },
            { id: 2, concept: 'Sueldo mensualizado 2024', amount: 300000, dueDate: '2024-12-31', status: 'Pagado' },
            { id: 3, concept: 'Sueldo mensualizado 2025', amount: 300000, dueDate: '2025-12-31', status: 'Pagado' },
            { id: 4, concept: 'Sueldo mensualizado 2026', amount: 150000, dueDate: '2026-12-31', status: 'Pendiente' }
        ],
        approvals: [
            { role: 'Abogado Redactor Legal', name: 'Ab. Carlos Mendoza', status: 'Aprobado', date: '2023-12-28' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2023-12-29' },
            { role: 'Gerencia Financiera', name: 'Ing. M. Gómez', status: 'Aprobado', date: '2023-12-30' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2023-12-31' }
        ],
        activityLog: [
            { action: 'Contrato ejecutado y registrado en FIFA TMS', user: 'Comisión de Fútbol', date: '2024-01-02 10:15' },
            { action: 'Aprobación final de presidencia', user: 'Presidencia BSC', date: '2023-12-31 16:40' }
        ]
    },
    {
        id: 'BSC-2024-AUS-002',
        moduleId: 'auspicios',
        title: 'Patrocinio Principal Frontal de Camiseta & Naming Rights - Banco Pichincha',
        counterparty: 'Banco Pichincha C.A.',
        amountUSD: 11200000,
        startDate: '2024-01-01',
        endDate: '2027-12-31',
        stage: 'activo',
        riskLevel: 'Bajo',
        description: 'Patrocinador principal de la indumentaria oficial (pecho) y mantenimiento de Naming Rights del Estadio Monumental Banco Pichincha.',
        keyClauses: [
            'Exclusividad absoluta en categoría de banca y servicios financieros.',
            'Presencia estelar en pecho de camiseta titular, alterna 1, alterna 2 y ropa de entrenamiento.',
            '120 metros lineales de vallas LED en cancha principal y backing oficial en ruedas de prensa.',
            'Pago anual de USD $2,800,000 en 4 cuotas trimestrales de USD $700,000.'
        ],
        installments: [
            { id: 1, concept: 'Cuota Q1 2024', amount: 700000, dueDate: '2024-01-10', status: 'Pagado' },
            { id: 2, concept: 'Cuota Q2 2024', amount: 700000, dueDate: '2024-04-10', status: 'Pagado' },
            { id: 3, concept: 'Cuota Q3 2024', amount: 700000, dueDate: '2024-07-10', status: 'Pagado' },
            { id: 4, concept: 'Cuota Q4 2024', amount: 700000, dueDate: '2024-10-10', status: 'Pagado' }
        ],
        approvals: [
            { role: 'Abogado Redactor Legal', name: 'Ab. María Belén Mora', status: 'Aprobado', date: '2023-12-15' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2023-12-18' },
            { role: 'Gerencia de Marketing', name: 'Lic. David Palma', status: 'Aprobado', date: '2023-12-20' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2023-12-22' }
        ],
        activityLog: [
            { action: 'Renovación de contrato de patrocinio protocolizada ante Notaría', user: 'Dirección Jurídica', date: '2023-12-22 11:30' }
        ]
    },
    {
        id: 'BSC-2024-ADM-003',
        moduleId: 'administrativos',
        title: 'Contrato Laboral Cuerpo Técnico - Segundo Alejandro Castillo (DT)',
        counterparty: 'Segundo Alejandro Castillo Nazareno',
        amountUSD: 444000,
        startDate: '2024-01-01',
        endDate: '2025-12-31',
        stage: 'activo',
        riskLevel: 'Bajo',
        description: 'Contrato de trabajo a plazo fijo para la conducción técnica del Primer Plantel Masculino de Fútbol de Barcelona SC.',
        keyClauses: [
            'Remuneración mensual unificada de USD $18,500 sujeta a aportación IESS.',
            'Dedicación exclusiva y adaptabilidad de jornada a torneos de LigaPro y CONMEBOL.',
            'Estricta cláusula de reserva, confidencialidad táctica e informes de scouting.',
            'Bono extraordinario por obtención del título de Campeón Nacional LigaPro: USD $100,000.'
        ],
        installments: [
            { id: 1, concept: 'Nómina mensual Enero a Diciembre 2024', amount: 222000, dueDate: '2024-12-31', status: 'Pagado' },
            { id: 2, concept: 'Nómina mensual Enero a Diciembre 2025', amount: 222000, dueDate: '2025-12-31', status: 'Pagado' }
        ],
        approvals: [
            { role: 'Asesor Laboral BSC', name: 'Ab. Fernando Ortiz', status: 'Aprobado', date: '2023-12-26' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2023-12-27' },
            { role: 'Comisión de Fútbol', name: 'Directorio Deportivo', status: 'Aprobado', date: '2023-12-28' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2023-12-29' }
        ],
        activityLog: [
            { action: 'Afiliación patronal IESS validada', user: 'Recursos Humanos', date: '2024-01-03 09:00' }
        ]
    },
    {
        id: 'BSC-2024-CRE-004',
        moduleId: 'creditos',
        title: 'Mutuo Dinerario y Fideicomiso en Garantía Flujos LigaPro - Banco Bolivariano',
        counterparty: 'Banco Bolivariano C.A.',
        amountUSD: 4500000,
        startDate: '2024-02-01',
        endDate: '2029-01-31',
        stage: 'activo',
        riskLevel: 'Alto',
        description: 'Línea de crédito para refinanciación de pasivos institucionales garantizada con cesión del 40% de ingresos de derechos de TV de LigaPro.',
        keyClauses: [
            'Monto del capital: USD $4,500,000 a plazo de 60 meses.',
            'Tasa de interés nominal: 9.85% anual ajustable a tasa activa referencial BCE.',
            'Garantía: Encargo fiduciario irrevocable en el Fideicomiso Flujos BSC (taquillas + GolTV/LigaPro).',
            'Pagaré a la orden suscrito con cláusula de aceleración en caso de mora superior a 60 días.'
        ],
        installments: [
            { id: 1, concept: 'Amortización Año 1 (Capital + Intereses)', amount: 1120000, dueDate: '2025-01-31', status: 'Pagado' },
            { id: 2, concept: 'Amortización Año 2 (Capital + Intereses)', amount: 1120000, dueDate: '2026-01-31', status: 'Pendiente' },
            { id: 3, concept: 'Amortización Año 3 (Capital + Intereses)', amount: 1120000, dueDate: '2027-01-31', status: 'Pendiente' },
            { id: 4, concept: 'Amortización Años 4 y 5', amount: 2240000, dueDate: '2029-01-31', status: 'Pendiente' }
        ],
        approvals: [
            { role: 'Abogado Financiero BSC', name: 'Ab. Lorena Castro', status: 'Aprobado', date: '2024-01-20' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2024-01-22' },
            { role: 'Auditoría Externa', name: 'Ernst & Young Ec', status: 'Aprobado', date: '2024-01-25' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2024-01-28' }
        ],
        activityLog: [
            { action: 'Inscripción del Fideicomiso en el Registro Mercantil de Guayaquil', user: 'Departamento Legal', date: '2024-02-05 14:00' }
        ]
    },
    {
        id: 'BSC-2024-LIC-005',
        moduleId: 'licencias',
        title: 'Concesión Exclusiva de Licencia de Marca e Indumentaria - Marathon Sports',
        counterparty: 'Equiposport S.A. (Marathon Sports)',
        amountUSD: 7200000,
        startDate: '2023-01-01',
        endDate: '2028-12-31',
        stage: 'activo',
        riskLevel: 'Bajo',
        description: 'Licencia exclusiva para fabricación de camisetas oficiales, balones, accesorios y venta retail con regalías del 12.5% y mínimo garantizado.',
        keyClauses: [
            'Mínimo anual garantizado de regalías no reembolsable: USD $1,200,000.',
            'Royalty del 12.5% sobre ventas netas de toda la colección oficial BSC.',
            'Dotación sin costo de 4,500 prendas técnicas anuales para primer plantel y formativas.',
            'Control antipiratería conjunto y observancia de marca ante el SENADI.'
        ],
        installments: [
            { id: 1, concept: 'Garantizado Anual 2023', amount: 1200000, dueDate: '2023-12-31', status: 'Pagado' },
            { id: 2, concept: 'Garantizado Anual 2024', amount: 1200000, dueDate: '2024-12-31', status: 'Pagado' },
            { id: 3, concept: 'Garantizado Anual 2025', amount: 1200000, dueDate: '2025-12-31', status: 'Pagado' },
            { id: 4, concept: 'Garantizado Anual 2026', amount: 1200000, dueDate: '2026-12-31', status: 'Pendiente' }
        ],
        approvals: [
            { role: 'Especialista Propiedad Intelectual', name: 'Ab. Valeria Núñez', status: 'Aprobado', date: '2022-12-10' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2022-12-14' },
            { role: 'Comisión Comercial', name: 'Ing. Xavier Santos', status: 'Aprobado', date: '2022-12-18' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2022-12-20' }
        ],
        activityLog: [
            { action: 'Registro de contrato de licencia de uso de signos distintivos ante SENADI', user: 'Área PI Legal', date: '2023-01-15 11:20' }
        ]
    },
    {
        id: 'BSC-2024-ACU-006',
        moduleId: 'acuerdos_pago',
        title: 'Convenio Transaccional y Plan de Pagos Homologado FEF - Matías Damián Oyola',
        counterparty: 'Matías Damián Oyola (Excapitán Histórico)',
        amountUSD: 640000,
        startDate: '2024-02-01',
        endDate: '2025-08-31',
        stage: 'por_vencer',
        riskLevel: 'Alto',
        description: 'Acuerdo de reconocimiento de deuda laboral histórica homologado ante la Cámara de Disputas de la FEF para evitar sanciones deportivas.',
        keyClauses: [
            'Deuda neta reconocida: USD $640,000 por finiquitos deportivos pendientes.',
            'Cuota inicial: USD $100,000 cancelada a la firma.',
            'Saldo de USD $540,000 en 18 cuotas mensuales fijas de USD $30,000.',
            'Homologación ante la Comisión de Disciplina de la FEF para suspensión de requerimientos de puntos.'
        ],
        installments: [
            { id: 1, concept: 'Cuota Inicial de Pago', amount: 100000, dueDate: '2024-02-05', status: 'Pagado' },
            { id: 2, concept: 'Cuotas 1 a 10 (Mensuales)', amount: 300000, dueDate: '2024-12-05', status: 'Pagado' },
            { id: 3, concept: 'Cuotas 11 a 15 (Mensuales)', amount: 150000, dueDate: '2025-05-05', status: 'Pagado' },
            { id: 4, concept: 'Cuotas 16 a 18 (Finales)', amount: 90000, dueDate: '2025-08-05', status: 'Pendiente' }
        ],
        approvals: [
            { role: 'Abogado Litigante FEF', name: 'Ab. Esteban Pazmiño', status: 'Aprobado', date: '2024-01-25' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2024-01-28' },
            { role: 'Gerencia Financiera', name: 'Ing. M. Gómez', status: 'Aprobado', date: '2024-01-30' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2024-02-01' }
        ],
        activityLog: [
            { action: 'Notificación de pago de cuota 15 presentada a la Comisión Disciplinaria de la FEF', user: 'Secretaría Legal', date: '2025-05-06 08:30' }
        ]
    },
    {
        id: 'BSC-2024-PRO-007',
        moduleId: 'proveedores',
        title: 'Servicio de Seguridad Integral y Control de Accesos - Viprocia S.A.',
        counterparty: 'Vigilancia y Seguridad Integral Viprocia S.A.',
        amountUSD: 420000,
        startDate: '2024-01-15',
        endDate: '2025-01-14',
        stage: 'por_vencer',
        riskLevel: 'Medio',
        description: 'Servicio de vigilancia para 45,000 espectadores en el Estadio Monumental Banco Pichincha y canchas alternas.',
        keyClauses: [
            'Despliegue mínimo de 250 guardias privados certificados para partidos de LigaPro y Libertadores.',
            'Control en torniquetes electrónicos, túnel de acceso a camerinos y suites presidenciales.',
            'Póliza de Responsabilidad Civil de USD $500,000 por siniestros y daños a terceros.',
            'Tarifa fija por partido: USD $16,800 LigaPro / USD $22,500 Copa CONMEBOL.'
        ],
        installments: [
            { id: 1, concept: 'Servicios Primer Semestre 2024', amount: 210000, dueDate: '2024-06-30', status: 'Pagado' },
            { id: 2, concept: 'Servicios Segundo Semestre 2024', amount: 210000, dueDate: '2024-12-31', status: 'Pendiente' }
        ],
        approvals: [
            { role: 'Coordinador de Seguridad del Estadio', name: 'Cnel. (SP) Galo Vega', status: 'Aprobado', date: '2024-01-10' },
            { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Aprobado', date: '2024-01-12' },
            { role: 'Gerencia General BSC', name: 'Econ. Jaime Estrada', status: 'Aprobado', date: '2024-01-14' },
            { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Firmado Digitalmente', date: '2024-01-15' }
        ],
        activityLog: [
            { action: 'Inspección de contingente y simulacro de evacuación con Intendencia', user: 'Comisión de Seguridad', date: '2024-01-20 16:00' }
        ]
    }
];
// -------------------------------------------------------------
// TEXTOS DE EJEMPLO PARA TEST DE CLASIFICADOR
// -------------------------------------------------------------
const SAMPLE_CONTRACT_TEXTS = {
    jugadores: `CONTRATO DE TRABAJO DEPORTIVO PROFESIONAL Y CESIÓN DE DERECHOS FEDERATIVOS
COMPARECIENTES: BARCELONA SPORTING CLUB ("EL CLUB") y ANÍBAL HERNÁN CHALÁ AYOVÍ ("EL JUGADOR").
OBJETO: Servicios deportivos exclusivos para el primer plantel en LigaPro y Copa Conmebol Libertadores.
VIGENCIA: 3 años calendario.
REMUNERACIÓN: USD $25,000 mensuales más aportes al IESS y retenciones SRI.
CLÁUSULA DE RESCISIÓN UNILATERAL (BUY-OUT): Se pacta en USD $3,500,000 para el exterior y USD $5,000,000 nacional.
INSCRIPCIÓN: Registro obligatorio en FIFA TMS y Federación Ecuatoriana de Fútbol (FEF).`,
    auspicios: `CONTRATO DE AUSPICIO PUBLICITARIO, PATROCINIO OFICIAL Y VISIBILIDAD DE MARCA
COMPARECIENTES: BARCELONA SPORTING CLUB y BANCO PICHINCHA C.A. ("EL AUSPICIANTE").
OBJETO: Concesión exclusiva de la categoría de Patrocinador Principal Oficial de Barcelona Sporting Club.
UBICACIÓN DE MARCA: Pecho central exclusivo de la camiseta oficial del primer equipo, ropa de entrenamiento y Naming Rights "Estadio Monumental Banco Pichincha". 120 metros de vallas LED perimetrales.
CONTRAPRESTACIÓN: USD $2,800,000 anuales pagaderos en 4 cuotas trimestrales de USD $700,000 cada una.
VIGENCIA: 4 años calendario hasta el 31 de diciembre de 2027.`,
    administrativos: `CONTRATO INDIVIDUAL DE TRABAJO A PLAZO FIJO - DIRECCIÓN TÉCNICA
COMPARECIENTES: BARCELONA SPORTING CLUB y SEGUNDO ALEJANDRO CASTILLO NAZARENO ("EL TRABAJADOR").
CARGO: Director Técnico del Primer Plantel Masculino de Fútbol.
JORNADA Y LUGAR: Instalaciones del Estadio Monumental Banco Pichincha, adaptado al Código del Trabajo y calendario deportivo.
REMUNERACIÓN UNIFICADA: USD $18,500 mensuales con afiliación obligatoria al IESS y beneficios sociales de ley.
CONFIDENCIALIDAD: Deber de reserva absoluta sobre estrategias tácticas, plantilla y scouting.`,
    creditos: `CONTRATO DE MUTUO DINERARIO, OPERACIÓN DE CRÉDITO Y FIDEICOMISO MERCANTIL EN GARANTÍA
COMPARECIENTES: BANCO BOLIVARIANO C.A. ("EL ACREEDOR") y BARCELONA SPORTING CLUB ("EL DEUDOR").
MONTO PRINCIPAL: USD $4,500,000 otorgados en mutuo a 60 meses de plazo.
TASA DE INTERÉS: 9.85% nominal anual supervisada por la Superintendencia de Bancos.
GARANTÍA: Cesión irrevocable en Fideicomiso Mercantil de Garantía de los flujos de taquilla y cesión de derechos de televisión de LigaPro.
PAGARÉ: Pagaré a la orden suscrito con cláusula de aceleración en caso de mora en dos cuotas consecutivas.`,
    licencias: `CONTRATO DE LICENCIA DE MARCA COMERCIAL, ESCUDO OFICIAL Y MERCHANDISING
COMPARECIENTES: BARCELONA SPORTING CLUB (Titular exclusivo ante el SENADI) y MARATHON SPORTS EQUIPOSPORT S.A.
OBJETO: Licencia exclusiva para uso y estampado del escudo oficial BSC en indumentaria deportiva técnica y accesorios.
REGALÍAS (ROYALTIES): 12.5% sobre ventas netas en tiendas BSC Store y retail con un Mínimo Anual Garantizado de USD $1,200,000.
CONTROL DE CALIDAD: Hologramas oficiales inviolables y combate a la piratería de marca.`,
    acuerdos_pago: `CONVENIO TRANSACCIONAL, RECONOCIMIENTO EXPRESO DE DEUDA Y ACUERDO DE PAGO ANTE LA FEF
COMPARECIENTES: BARCELONA SPORTING CLUB y MATÍAS DAMIÁN OYOLA ("EL ACREEDOR").
MONTO RECONOCIDO: Deuda histórica consolidada por USD $640,000 ante el Centro de Mediación.
PLAN DE AMORTIZACIÓN: Cuota inicial de USD $100,000 y 18 cuotas mensuales consecutivas de USD $30,000 cada una.
HOMOLOGACIÓN: Presentación formal ante la Cámara de Disputas y Comisión Disciplinaria de la FEF para levantar requerimientos y evitar pérdida de puntos en LigaPro.`,
    proveedores: `CONTRATO MERCANTIL DE PRESTACIÓN DE SERVICIOS DE SEGURIDAD PRIVADA Y VIGILANCIA
COMPARECIENTES: BARCELONA SPORTING CLUB y VIGILANCIA INTEGRAL VIPROCIA S.A.
OBJETO: Seguridad física, control de accesos en torniquetes y orden público en el Estadio Monumental Banco Pichincha con 250 guardias uniformados por partido.
HONORARIOS Y FORMA DE PAGO: USD $16,800 por fecha de LigaPro y USD $22,500 por partidos de Conmebol Libertadores, pago a 30 días contra factura comercial.
PÓLIZA: Seguro de responsabilidad civil por USD $500,000 vigente.`
};
// -------------------------------------------------------------
// MOTOR DE CLASIFICACIÓN INTELIGENTE (NLP & HEURÍSTICA LEGAL)
// -------------------------------------------------------------
function analyzeContractDocument(text) {
    if (!text || text.trim().length === 0) {
        return null;
    }
    const cleanText = text.toLowerCase();
    // 1. Evaluación por puntuación y coincidencias
    const results = {};
    let totalScore = 0;
    Object.values(CONTRACT_MODULES).forEach(mod => {
        let score = 0;
        const matches = [];
        mod.keywords.forEach(kw => {
            // Buscar ocurrencias de la palabra clave
            const regex = new RegExp('\\b' + kw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'gi');
            const count = (cleanText.match(regex) || []).length;
            if (count > 0) {
                score += count * 2;
                matches.push({ keyword: kw, count });
            }
        });
        // Ponderaciones de alta certeza por combinaciones exactas
        if (mod.id === 'jugadores') {
            if (cleanText.includes('fifa tms') || cleanText.includes('cláusula de rescisión') || cleanText.includes('derechos federativos'))
                score += 15;
            if (cleanText.includes('futbolista') || cleanText.includes('prima de fichaje'))
                score += 10;
        }
        if (mod.id === 'auspicios') {
            if (cleanText.includes('naming rights') || cleanText.includes('vallas led') || cleanText.includes('pecho principal'))
                score += 15;
            if (cleanText.includes('patrocinador oficial') || cleanText.includes('auspiciante'))
                score += 10;
        }
        if (mod.id === 'administrativos') {
            if (cleanText.includes('código del trabajo') || cleanText.includes('remuneración unificada') || cleanText.includes('cuerpo técnico'))
                score += 15;
            if (cleanText.includes('iess') && cleanText.includes('trabajador'))
                score += 10;
        }
        if (mod.id === 'creditos') {
            if (cleanText.includes('mutuo dinerario') || cleanText.includes('fideicomiso') || cleanText.includes('pagaré a la orden'))
                score += 15;
            if (cleanText.includes('tasa de interés') || cleanText.includes('superintendencia de bancos'))
                score += 10;
        }
        if (mod.id === 'licencias') {
            if (cleanText.includes('senadi') || cleanText.includes('licencia de marca') || cleanText.includes('mínimo garantizado'))
                score += 15;
            if (cleanText.includes('merchandising') || cleanText.includes('bsc store') || cleanText.includes('royalties'))
                score += 10;
        }
        if (mod.id === 'acuerdos_pago') {
            if (cleanText.includes('comisión disciplinaria') || cleanText.includes('reconocimiento de deuda') || cleanText.includes('convenio transaccional'))
                score += 15;
            if (cleanText.includes('fifa drc') || cleanText.includes('plan de pagos') || cleanText.includes('pérdida de puntos'))
                score += 15;
        }
        if (mod.id === 'proveedores') {
            if (cleanText.includes('prestación de servicios') && (cleanText.includes('seguridad') || cleanText.includes('mantenimiento') || cleanText.includes('proveedor')))
                score += 15;
            if (cleanText.includes('póliza de responsabilidad civil') || cleanText.includes('factura comercial'))
                score += 10;
        }
        results[mod.id] = {
            moduleId: mod.id,
            moduleName: mod.name,
            score,
            matches
        };
        totalScore += score;
    });
    // Si no hay coincidencias claras
    if (totalScore === 0) {
        totalScore = 1;
        results['proveedores'].score = 1;
    }
    // Ordenar de mayor a menor y calcular porcentajes
    const sorted = Object.values(results).sort((a, b) => b.score - a.score);
    const highest = sorted[0];
    // Calcular confianza normalizada
    const confidencePercentages = sorted.map(item => ({
        ...item,
        percentage: Math.min(99, Math.max(5, Math.round((item.score / Math.max(1, totalScore)) * 100)))
    }));
    // Extraer metadata del texto mediante expresiones regulares
    let detectedTitle = 'Contrato Barcelona Sporting Club';
    const firstLine = text.split('\n').map(l => l.trim()).filter(l => l.length > 5)[0];
    if (firstLine && firstLine.length < 90) {
        detectedTitle = firstLine.replace(/^(contrato de|convenio de|acuerdo de)\s*/i, (m) => m.toUpperCase());
    }
    // Extraer contraparte
    let detectedCounterparty = 'Contraparte por confirmar';
    const partyMatch = text.match(/(?:comparecientes?:?|entre|de otra parte,?)\s*([^,\n.]{4,60})/i);
    if (partyMatch && partyMatch[1]) {
        detectedCounterparty = partyMatch[1].replace(/^(el|la|los|las|y)\s+/i, '').trim();
    }
    // Extraer monto en USD
    let detectedAmount = 0;
    const amountMatch = text.match(/(?:usd|dólares|suma de)\s*\$?\s*([0-9]{1,3}(?:[.,][0-9]{3})*(?:\.[0-9]{2})?)/i);
    if (amountMatch && amountMatch[1]) {
        const rawNum = amountMatch[1].replace(/,/g, '');
        detectedAmount = parseFloat(rawNum) || 0;
    }
    // Extraer fechas
    const yearMatch = text.match(/\b(202[4-9]|203[0-5])\b/g);
    let detectedStart = '2024-01-01';
    let detectedEnd = '2026-12-31';
    if (yearMatch && yearMatch.length >= 2) {
        detectedStart = `${yearMatch[0]}-01-01`;
        detectedEnd = `${yearMatch[yearMatch.length - 1]}-12-31`;
    }
    // Nivel de riesgo sugerido
    let detectedRisk = 'Bajo';
    if (cleanText.includes('disciplinaria') || cleanText.includes('aceleración') || cleanText.includes('ejecución') || cleanText.includes('penal') || cleanText.includes('tas') || cleanText.includes('drc')) {
        detectedRisk = 'Alto';
    }
    else if (cleanText.includes('rescisión') || cleanText.includes('interés') || cleanText.includes('fideicomiso') || cleanText.includes('exclusividad')) {
        detectedRisk = 'Medio';
    }
    return {
        primaryModule: highest.moduleId,
        confidence: confidencePercentages[0].percentage,
        ranking: confidencePercentages,
        extractedData: {
            title: detectedTitle,
            counterparty: detectedCounterparty,
            amountUSD: detectedAmount,
            startDate: detectedStart,
            endDate: detectedEnd,
            riskLevel: detectedRisk,
            description: text.substring(0, 320) + '...'
        },
        matchedKeywords: highest.matches
    };
}
// -------------------------------------------------------------
// COMPONENTE DE ICONOS SVG VECTORIALES DE ALTA PRECISIÓN
// -------------------------------------------------------------
function Icon({ name, className = 'w-5 h-5', style = {} }) {
    const icons = {
        'shield': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }))),
        'user-check': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
            React.createElement("circle", { cx: "8.5", cy: "7", r: "4" }),
            React.createElement("polyline", { points: "17 11 19 13 23 9" }))),
        'megaphone': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "m3 11 18-5v12L3 14v-3z" }),
            React.createElement("path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6" }))),
        'briefcase': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("rect", { x: "2", y: "7", width: "20", height: "14", rx: "2", ry: "2" }),
            React.createElement("path", { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }))),
        'landmark': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("line", { x1: "3", y1: "22", x2: "21", y2: "22" }),
            React.createElement("line", { x1: "6", y1: "18", x2: "6", y2: "11" }),
            React.createElement("line", { x1: "10", y1: "18", x2: "10", y2: "11" }),
            React.createElement("line", { x1: "14", y1: "18", x2: "14", y2: "11" }),
            React.createElement("line", { x1: "18", y1: "18", x2: "18", y2: "11" }),
            React.createElement("polygon", { points: "12 2 20 7 4 7" }))),
        'tag': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" }),
            React.createElement("circle", { cx: "7", cy: "7", r: ".5", fill: "currentColor" }))),
        'scale': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }),
            React.createElement("path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }),
            React.createElement("path", { d: "M7 21h10" }),
            React.createElement("path", { d: "M12 3v18" }),
            React.createElement("path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" }))),
        'truck': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("rect", { x: "1", y: "3", width: "15", height: "13" }),
            React.createElement("polygon", { points: "16 8 20 8 23 11 23 16 16 16 16 8" }),
            React.createElement("circle", { cx: "5.5", cy: "18.5", r: "2.5" }),
            React.createElement("circle", { cx: "18.5", cy: "18.5", r: "2.5" }))),
        'sparkles': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z" }))),
        'search': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("circle", { cx: "11", cy: "11", r: "8" }),
            React.createElement("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" }))),
        'plus': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
            React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" }))),
        'upload': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
            React.createElement("polyline", { points: "17 8 12 3 7 8" }),
            React.createElement("line", { x1: "12", y1: "3", x2: "12", y2: "15" }))),
        'check': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("polyline", { points: "20 6 9 17 4 12" }))),
        'alert-triangle': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
            React.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
            React.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" }))),
        'clock': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
            React.createElement("polyline", { points: "12 6 12 12 16 14" }))),
        'calendar': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
            React.createElement("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
            React.createElement("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
            React.createElement("line", { x1: "3", y1: "10", x2: "21", y2: "10" }))),
        'file-text': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
            React.createElement("polyline", { points: "14 2 14 8 20 8" }),
            React.createElement("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
            React.createElement("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
            React.createElement("polyline", { points: "10 9 9 9 8 9" }))),
        'chevron-right': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("polyline", { points: "9 18 15 12 9 6" }))),
        'x': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
            React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }))),
        'filter': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" }))),
        'dollar-sign': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("line", { x1: "12", y1: "1", x2: "12", y2: "23" }),
            React.createElement("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }))),
        'kanban': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("rect", { x: "3", y: "3", width: "5", height: "18", rx: "1" }),
            React.createElement("rect", { x: "10", y: "3", width: "5", height: "11", rx: "1" }),
            React.createElement("rect", { x: "17", y: "3", width: "5", height: "15", rx: "1" }))),
        'table': (React.createElement("svg", { className: className, style: style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
            React.createElement("path", { d: "M3 9h18" }),
            React.createElement("path", { d: "M3 15h18" }),
            React.createElement("path", { d: "M9 3v18" })))
    };
    return icons[name] || icons['file-text'];
}
// -------------------------------------------------------------
// ESCUDO OFICIAL VECTORIAL DE BARCELONA SPORTING CLUB
// -------------------------------------------------------------
function BSCCrest({ className = 'w-10 h-10' }) {
    return (React.createElement("svg", { className: className, viewBox: "0 0 100 100", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
        React.createElement("defs", null,
            React.createElement("linearGradient", { id: "bscGoldGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
                React.createElement("stop", { offset: "0%", stopColor: "#FFDE59" }),
                React.createElement("stop", { offset: "60%", stopColor: "#FFCE00" }),
                React.createElement("stop", { offset: "100%", stopColor: "#D97706" }))),
        React.createElement("path", { d: "M50 4 C20 4 12 16 10 30 C8 58 24 88 50 96 C76 88 92 58 90 30 C88 16 80 4 50 4 Z", fill: "url(#bscGoldGrad)", stroke: "#0A0D14", strokeWidth: "4" }),
        React.createElement("path", { d: "M12 28 C12 20 20 12 35 9 L50 9 L50 44 L12 44 Z", fill: "#FFFFFF" }),
        React.createElement("rect", { x: "27", y: "9", width: "8", height: "35", fill: "#DC2626" }),
        React.createElement("rect", { x: "12", y: "22", width: "38", height: "8", fill: "#DC2626" }),
        React.createElement("path", { d: "M50 9 L65 9 C80 12 88 20 88 28 L88 44 L50 44 Z", fill: "#FFCE00" }),
        React.createElement("rect", { x: "58", y: "9", width: "6", height: "35", fill: "#DC2626" }),
        React.createElement("rect", { x: "72", y: "11", width: "6", height: "33", fill: "#DC2626" }),
        React.createElement("rect", { x: "85", y: "18", width: "3", height: "26", fill: "#DC2626" }),
        React.createElement("rect", { x: "9", y: "44", width: "82", height: "13", fill: "#0A0D14" }),
        React.createElement("text", { x: "50", y: "54", fill: "#FFCE00", fontSize: "9.5", fontWeight: "900", fontFamily: "sans-serif", textAnchor: "middle", letterSpacing: "2" }, "B. S. C."),
        React.createElement("path", { d: "M11 57 C13 75 30 89 50 94 C70 89 87 75 89 57 Z", fill: "#FFCE00" }),
        React.createElement("path", { d: "M26 57 L26 84 C32 87 40 91 50 93 C60 91 68 87 74 84 L74 57 Z", fill: "#DC2626" }),
        React.createElement("path", { d: "M38 57 L38 88 C42 90 46 91 50 92 C54 91 58 90 62 88 L62 57 Z", fill: "#FFCE00" }),
        React.createElement("circle", { cx: "50", cy: "72", r: "9", fill: "#FFFFFF", stroke: "#0A0D14", strokeWidth: "1.5" }),
        React.createElement("circle", { cx: "50", cy: "72", r: "3.5", fill: "#0A0D14" })));
}
// -------------------------------------------------------------
// COMPONENTE PRINCIPAL: BARCELONA SC CLM APP
// -------------------------------------------------------------
function App() {
    // Estado de Contratos con persistencia en LocalStorage
    const [contracts, setContracts] = useState(() => {
        try {
            const saved = localStorage.getItem('bsc_clm_contracts');
            return saved ? JSON.parse(saved) : INITIAL_CONTRACTS;
        }
        catch (e) {
            return INITIAL_CONTRACTS;
        }
    });
    // Pestaña activa ('dashboard', 'repositorio', 'clasificador', 'generador', o ID del módulo)
    const [activeTab, setActiveTab] = useState('dashboard');
    // Vista del repositorio: 'tabla' o 'kanban'
    const [repoViewMode, setRepoViewMode] = useState('tabla');
    // Filtros de búsqueda
    const [searchQuery, setSearchQuery] = useState('');
    const [filterModule, setFilterModule] = useState('all');
    const [filterStage, setFilterStage] = useState('all');
    const [filterRisk, setFilterRisk] = useState('all');
    // Modal de Detalle de Contrato
    const [selectedContract, setSelectedContract] = useState(null);
    const [activeDetailTab, setActiveDetailTab] = useState('resumen'); // 'resumen', 'clausulas', 'pagos', 'aprobaciones', 'bitacora'
    // Estado del Clasificador Inteligente
    const [classifierInput, setClassifierInput] = useState('');
    const [classifierResult, setClassifierResult] = useState(null);
    const [isClassifying, setIsClassifying] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const [uploadSuccessAlert, setUploadSuccessAlert] = useState(null);
    // Formulario del Generador Asistido
    const [generatorForm, setGeneratorForm] = useState({
        moduleId: 'jugadores',
        title: '',
        counterparty: '',
        amountUSD: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '2026-12-31',
        riskLevel: 'Medio',
        specialNotes: ''
    });
    // Guardar en LocalStorage al cambiar
    useEffect(() => {
        localStorage.setItem('bsc_clm_contracts', JSON.stringify(contracts));
    }, [contracts]);
    // Cálculos de KPIs del Dashboard
    const stats = useMemo(() => {
        const total = contracts.length;
        const totalValue = contracts.reduce((acc, c) => acc + (c.amountUSD || 0), 0);
        const activeCount = contracts.filter(c => c.stage === 'activo').length;
        const expiringCount = contracts.filter(c => c.stage === 'por_vencer').length;
        const highRiskCount = contracts.filter(c => c.riskLevel === 'Alto').length;
        // Contratos por módulo
        const byModule = {};
        Object.keys(CONTRACT_MODULES).forEach(id => {
            byModule[id] = contracts.filter(c => c.moduleId === id).length;
        });
        return { total, totalValue, activeCount, expiringCount, highRiskCount, byModule };
    }, [contracts]);
    // Contratos filtrados para la vista de Repositorio o Módulo
    const filteredContracts = useMemo(() => {
        return contracts.filter(c => {
            // Si la pestaña activa es un módulo específico
            if (CONTRACT_MODULES[activeTab] && c.moduleId !== activeTab) {
                return false;
            }
            // Filtro manual de módulo en el repositorio general
            if (filterModule !== 'all' && c.moduleId !== filterModule) {
                return false;
            }
            // Filtro por etapa
            if (filterStage !== 'all' && c.stage !== filterStage) {
                return false;
            }
            // Filtro por riesgo
            if (filterRisk !== 'all' && c.riskLevel !== filterRisk) {
                return false;
            }
            // Búsqueda de texto
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const matchTitle = c.title.toLowerCase().includes(q);
                const matchParty = c.counterparty.toLowerCase().includes(q);
                const matchId = c.id.toLowerCase().includes(q);
                const matchDesc = (c.description || '').toLowerCase().includes(q);
                return matchTitle || matchParty || matchId || matchDesc;
            }
            return true;
        });
    }, [contracts, activeTab, filterModule, filterStage, filterRisk, searchQuery]);
    // Ejecutar Clasificación Inteligente
    const handleRunClassification = (textToAnalyze) => {
        const text = textToAnalyze || classifierInput;
        if (!text || text.trim().length < 15) {
            alert('Por favor ingrese o cargue un contrato o fragmento de cláusulas con al menos 15 caracteres.');
            return;
        }
        setIsClassifying(true);
        setTimeout(() => {
            const result = analyzeContractDocument(text);
            setClassifierResult(result);
            setIsClassifying(false);
        }, 400); // Pequeño efecto visual fluido
    };
    // Cargar ejemplo predeterminado en el clasificador
    const handleLoadSample = (modKey) => {
        const sample = SAMPLE_CONTRACT_TEXTS[modKey];
        setClassifierInput(sample);
        handleRunClassification(sample);
    };
    // Manejador de Arrastrar y Soltar Archivos
    const handleDropFile = (e) => {
        e.preventDefault();
        setDragOver(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            readFileForClassification(files[0]);
        }
    };
    const handleFileInput = (e) => {
        if (e.target.files.length > 0) {
            readFileForClassification(e.target.files[0]);
        }
    };
    const readFileForClassification = (file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            setClassifierInput(content);
            handleRunClassification(content);
        };
        reader.readAsText(file);
    };
    // Confirmar y almacenar el contrato detectado en su módulo
    const handleSaveDetectedContract = () => {
        if (!classifierResult)
            return;
        const data = classifierResult.extractedData;
        const mod = CONTRACT_MODULES[classifierResult.primaryModule];
        const newId = `BSC-${new Date().getFullYear()}-${mod.shortName.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
        const newContract = {
            id: newId,
            moduleId: classifierResult.primaryModule,
            title: data.title,
            counterparty: data.counterparty,
            amountUSD: data.amountUSD || 50000,
            startDate: data.startDate,
            endDate: data.endDate,
            stage: 'borrador',
            riskLevel: data.riskLevel,
            description: data.description,
            keyClauses: [
                `Clasificado automáticamente por el motor IA de Barcelona SC (${classifierResult.confidence}% de certeza).`,
                `Términos clave detectados: ${classifierResult.matchedKeywords.map(m => m.keyword).join(', ')}.`,
                'Sometido a revisión por el Departamento Legal de Barcelona Sporting Club.'
            ],
            installments: [
                { id: 1, concept: 'Compromiso Inicial', amount: (data.amountUSD || 50000) * 0.5, dueDate: data.startDate, status: 'Pendiente' },
                { id: 2, concept: 'Saldo Final', amount: (data.amountUSD || 50000) * 0.5, dueDate: data.endDate, status: 'Pendiente' }
            ],
            approvals: [
                { role: 'Abogado Analista Legal', name: 'Ab. Depto Jurídico BSC', status: 'En Revisión', date: new Date().toISOString().split('T')[0] },
                { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'Pendiente', date: '-' },
                { role: 'Gerencia Financiera', name: 'Ing. M. Gómez', status: 'Pendiente', date: '-' },
                { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Pendiente', date: '-' }
            ],
            activityLog: [
                { action: `Documento cargado y clasificado en el módulo "${mod.name}" con confianza de ${classifierResult.confidence}%`, user: 'Sistema CLM IA', date: new Date().toLocaleString() }
            ]
        };
        setContracts([newContract, ...contracts]);
        setUploadSuccessAlert({
            id: newId,
            moduleName: mod.name,
            title: data.title
        });
        setClassifierResult(null);
        setClassifierInput('');
        // Limpiar alerta después de 5 segundos
        setTimeout(() => setUploadSuccessAlert(null), 5000);
    };
    // Crear contrato desde el generador asistido
    const handleCreateFromGenerator = (e) => {
        e.preventDefault();
        const mod = CONTRACT_MODULES[generatorForm.moduleId];
        const newId = `BSC-${new Date().getFullYear()}-${mod.shortName.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
        const newContract = {
            id: newId,
            moduleId: generatorForm.moduleId,
            title: generatorForm.title || `Contrato Oficial de ${mod.name} - ${generatorForm.counterparty}`,
            counterparty: generatorForm.counterparty,
            amountUSD: parseFloat(generatorForm.amountUSD) || 0,
            startDate: generatorForm.startDate,
            endDate: generatorForm.endDate,
            stage: 'borrador',
            riskLevel: generatorForm.riskLevel,
            description: `Contrato institucional formalizado bajo la normativa legal de Barcelona Sporting Club y regulaciones de ${mod.name}.`,
            keyClauses: [
                `Objeto: Regulación de términos y condiciones para ${generatorForm.counterparty}.`,
                `Vigencia pactada desde ${generatorForm.startDate} hasta ${generatorForm.endDate}.`,
                generatorForm.specialNotes || 'Cláusula de confidencialidad, jurisdicción de Guayaquil y observancia reglamentaria.'
            ],
            installments: [
                { id: 1, concept: 'Cuota de Inicio', amount: (parseFloat(generatorForm.amountUSD) || 0) * 0.5, dueDate: generatorForm.startDate, status: 'Pendiente' },
                { id: 2, concept: 'Cuota de Cierre', amount: (parseFloat(generatorForm.amountUSD) || 0) * 0.5, dueDate: generatorForm.endDate, status: 'Pendiente' }
            ],
            approvals: [
                { role: 'Abogado Redactor Legal', name: 'Ab. Depto Jurídico BSC', status: 'Aprobado', date: new Date().toISOString().split('T')[0] },
                { role: 'Director Jurídico BSC', name: 'Ab. Roberto Silva', status: 'En Revisión', date: '-' },
                { role: 'Gerencia Financiera', name: 'Ing. M. Gómez', status: 'Pendiente', date: '-' },
                { role: 'Presidencia de Barcelona SC', name: 'Presidencia Estatutaria', status: 'Pendiente', date: '-' }
            ],
            activityLog: [
                { action: 'Borrador generado con plantilla oficial BSC', user: 'Abogado Usuario', date: new Date().toLocaleString() }
            ]
        };
        setContracts([newContract, ...contracts]);
        setActiveTab(generatorForm.moduleId);
        setSelectedContract(newContract);
    };
    // Avanzar de etapa en el flujo de ciclo de vida (Ironclad Stage Transition)
    const handleAdvanceStage = (contractId, nextStage) => {
        setContracts(contracts.map(c => {
            if (c.id === contractId) {
                const updatedLog = [
                    { action: `Etapa actualizada a: ${STAGES[nextStage].label}`, user: 'Equipo Legal BSC', date: new Date().toLocaleString() },
                    ...c.activityLog
                ];
                return { ...c, stage: nextStage, activityLog: updatedLog };
            }
            return c;
        }));
        if (selectedContract && selectedContract.id === contractId) {
            setSelectedContract({
                ...selectedContract,
                stage: nextStage,
                activityLog: [
                    { action: `Etapa actualizada a: ${STAGES[nextStage].label}`, user: 'Equipo Legal BSC', date: new Date().toLocaleString() },
                    ...selectedContract.activityLog
                ]
            });
        }
    };
    // Marcar cuota como pagada
    const handleToggleInstallment = (contractId, instId) => {
        const updateContract = (c) => {
            const updatedInst = c.installments.map(i => {
                if (i.id === instId) {
                    const newStatus = i.status === 'Pagado' ? 'Pendiente' : 'Pagado';
                    return { ...i, status: newStatus };
                }
                return i;
            });
            return { ...c, installments: updatedInst };
        };
        setContracts(contracts.map(c => c.id === contractId ? updateContract(c) : c));
        if (selectedContract && selectedContract.id === contractId) {
            setSelectedContract(updateContract(selectedContract));
        }
    };
    // Restaurar datos predeterminados de Barcelona SC
    const handleResetData = () => {
        if (confirm('¿Desea restaurar los contratos oficiales predeterminados de Barcelona Sporting Club?')) {
            setContracts(INITIAL_CONTRACTS);
            localStorage.setItem('bsc_clm_contracts', JSON.stringify(INITIAL_CONTRACTS));
            setSelectedContract(null);
        }
    };
    return (React.createElement("div", { className: "flex h-screen bg-bsc-black overflow-hidden font-sans" },
        React.createElement("aside", { className: "w-72 bg-bsc-surface border-r border-bsc-border flex flex-col justify-between z-20 flex-shrink-0" },
            React.createElement("div", null,
                React.createElement("div", { className: "p-5 border-b border-bsc-border flex items-center gap-3" },
                    React.createElement(BSCCrest, { className: "w-12 h-12 flex-shrink-0 drop-shadow-[0_0_12px_rgba(255,206,0,0.35)]" }),
                    React.createElement("div", null,
                        React.createElement("div", { className: "flex items-center gap-1.5" },
                            React.createElement("span", { className: "text-sm font-black tracking-wider text-bsc-yellow uppercase" }, "BARCELONA S.C."),
                            React.createElement("span", { className: "text-[10px] font-bold bg-bsc-red px-1.5 py-0.5 rounded text-white" }, "CLM")),
                        React.createElement("p", { className: "text-xs text-slate-400 font-medium" }, "Departamento Legal"),
                        React.createElement("p", { className: "text-[10px] text-bsc-yellow/80 font-mono" }, "El \u00CDdolo del Ecuador"))),
                React.createElement("div", { className: "px-3 py-4 space-y-1" },
                    React.createElement("button", { onClick: () => setActiveTab('dashboard'), className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'dashboard'
                            ? 'bg-bsc-yellow text-bsc-black shadow-lg shadow-bsc-yellow/20 font-bold'
                            : 'text-slate-300 hover:bg-bsc-card hover:text-white'}` },
                        React.createElement("div", { className: "flex items-center gap-3" },
                            React.createElement(Icon, { name: "shield", className: "w-4 h-4" }),
                            React.createElement("span", null, "Dashboard General")),
                        React.createElement("span", { className: `text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === 'dashboard' ? 'bg-black/20 text-bsc-black' : 'bg-bsc-card text-slate-400'}` }, stats.total)),
                    React.createElement("button", { onClick: () => setActiveTab('clasificador'), className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'clasificador'
                            ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-bsc-black font-bold shadow-lg shadow-amber-500/25'
                            : 'text-bsc-yellow hover:bg-bsc-yellow/10 border border-bsc-yellow/30'}` },
                        React.createElement("div", { className: "flex items-center gap-3" },
                            React.createElement(Icon, { name: "sparkles", className: "w-4 h-4 animate-pulse" }),
                            React.createElement("span", null, "Clasificador IA & Carga")),
                        React.createElement("span", { className: "text-[10px] bg-bsc-red text-white px-1.5 py-0.5 rounded font-black uppercase tracking-wider" }, "AUTO")),
                    React.createElement("button", { onClick: () => setActiveTab('repositorio'), className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'repositorio'
                            ? 'bg-bsc-card text-bsc-yellow border border-bsc-yellow/40'
                            : 'text-slate-300 hover:bg-bsc-card hover:text-white'}` },
                        React.createElement("div", { className: "flex items-center gap-3" },
                            React.createElement(Icon, { name: "file-text", className: "w-4 h-4" }),
                            React.createElement("span", null, "Todos los Contratos")),
                        React.createElement("span", { className: "text-xs text-slate-400 bg-bsc-surface px-2 py-0.5 rounded" }, "Repo"))),
                React.createElement("div", { className: "px-4 pt-3 pb-2 flex items-center justify-between" },
                    React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-400" },
                        "M\u00F3dulos de Contratos (",
                        Object.keys(CONTRACT_MODULES).length,
                        ")")),
                React.createElement("nav", { className: "px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-420px)]" }, Object.values(CONTRACT_MODULES).map((mod, idx) => {
                    const count = stats.byModule[mod.id] || 0;
                    const isActive = activeTab === mod.id;
                    return (React.createElement("button", { key: mod.id, onClick: () => setActiveTab(mod.id), className: `w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${isActive
                            ? 'bg-bsc-card text-bsc-yellow border-l-4 border-bsc-yellow font-bold shadow-md'
                            : 'text-slate-300 hover:bg-bsc-card/60 hover:text-white'}` },
                        React.createElement("div", { className: "flex items-center gap-2.5 truncate" },
                            React.createElement("span", { className: "text-slate-500 font-mono text-[10px] w-4" },
                                idx + 1,
                                "."),
                            React.createElement(Icon, { name: mod.icon, className: `w-4 h-4 ${isActive ? 'text-bsc-yellow' : 'text-slate-400 group-hover:text-slate-200'}` }),
                            React.createElement("span", { className: "truncate" }, mod.name)),
                        React.createElement("span", { className: `text-[10px] px-1.5 py-0.5 rounded font-bold ${count > 0 ? mod.badgeBg : 'text-slate-500 bg-slate-800'}` }, count)));
                }))),
            React.createElement("div", { className: "p-3 border-t border-bsc-border bg-bsc-black/40 space-y-2" },
                React.createElement("button", { onClick: () => setActiveTab('generador'), className: "w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black transition-all shadow-md" },
                    React.createElement(Icon, { name: "plus", className: "w-4 h-4" }),
                    React.createElement("span", null, "Crear / Redactar Contrato")),
                React.createElement("div", { className: "pt-2 flex items-center justify-between text-xs text-slate-400 px-1" },
                    React.createElement("div", { className: "flex items-center gap-2" },
                        React.createElement("div", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
                        React.createElement("span", { className: "text-[11px] truncate" }, "Legal Local Node v24")),
                    React.createElement("button", { onClick: handleResetData, title: "Restaurar contratos iniciales de Barcelona SC", className: "text-[10px] text-slate-500 hover:text-bsc-yellow transition-colors underline" }, "Reiniciar Datos")))),
        React.createElement("main", { className: "flex-1 flex flex-col h-screen overflow-hidden bg-bsc-black" },
            React.createElement("header", { className: "h-16 bg-bsc-surface/80 backdrop-blur-md border-b border-bsc-border px-6 flex items-center justify-between z-10" },
                React.createElement("div", { className: "flex items-center gap-4 flex-1 max-w-xl" },
                    React.createElement("div", { className: "relative w-full" },
                        React.createElement(Icon, { name: "search", className: "w-4 h-4 absolute left-3 top-3 text-slate-400" }),
                        React.createElement("input", { type: "text", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), placeholder: "Buscar contrato, jugador, auspiciante, cl\u00E1usula o ID (ej. An\u00EDbal Chal\u00E1, Banco Pichincha)...", className: "w-full bg-bsc-card border border-bsc-border rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-bsc-yellow transition-all" }),
                        searchQuery && (React.createElement("button", { onClick: () => setSearchQuery(''), className: "absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs" }, "\u2715")))),
                React.createElement("div", { className: "flex items-center gap-3" },
                    React.createElement("button", { onClick: () => setActiveTab('clasificador'), className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bsc-card border border-bsc-yellow/40 hover:border-bsc-yellow text-xs font-semibold text-bsc-yellow transition-all" },
                        React.createElement(Icon, { name: "upload", className: "w-3.5 h-3.5" }),
                        React.createElement("span", null, "Subir Contrato para Clasificar")),
                    React.createElement("div", { className: "relative" },
                        React.createElement("button", { onClick: () => {
                                setFilterStage('por_vencer');
                                setActiveTab('repositorio');
                            }, className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold hover:bg-rose-500/20 transition-all", title: "Contratos que requieren atenci\u00F3n urgente" },
                            React.createElement(Icon, { name: "alert-triangle", className: "w-3.5 h-3.5 text-rose-400" }),
                            React.createElement("span", null,
                                stats.expiringCount,
                                " Por Vencer"))),
                    React.createElement("div", { className: "flex items-center gap-2.5 pl-3 border-l border-bsc-border" },
                        React.createElement("div", { className: "w-8 h-8 rounded-full bg-gradient-to-tr from-bsc-yellow to-amber-600 flex items-center justify-center text-bsc-black font-black text-xs" }, "BSC"),
                        React.createElement("div", { className: "hidden lg:block text-left" },
                            React.createElement("p", { className: "text-xs font-bold text-white leading-tight" }, "Comisi\u00F3n Jur\u00EDdica BSC"),
                            React.createElement("p", { className: "text-[10px] text-slate-400" }, "Guayaquil, Ecuador"))))),
            uploadSuccessAlert && (React.createElement("div", { className: "bg-emerald-950/80 border-b border-emerald-500/50 px-6 py-2.5 flex items-center justify-between text-xs text-emerald-200" },
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement(Icon, { name: "check", className: "w-4 h-4 text-emerald-400 font-bold" }),
                    React.createElement("span", null,
                        React.createElement("strong", null, "\u00A1Contrato asignado con \u00E9xito!"),
                        " El documento ",
                        React.createElement("strong", null, uploadSuccessAlert.title),
                        " ha sido clasificado y almacenado en el m\u00F3dulo ",
                        React.createElement("strong", null, uploadSuccessAlert.moduleName),
                        " (",
                        uploadSuccessAlert.id,
                        ").")),
                React.createElement("button", { onClick: () => setUploadSuccessAlert(null), className: "text-emerald-400 hover:text-white font-bold ml-4" }, "\u2715"))),
            React.createElement("div", { className: "flex-1 overflow-y-auto p-6 space-y-6" },
                activeTab === 'dashboard' && (React.createElement("div", { className: "space-y-6" },
                    React.createElement("div", { className: "relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#141824] via-[#1B2233] to-[#0A0D14] border border-bsc-border p-6 shadow-xl" },
                        React.createElement("div", { className: "absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-10 pointer-events-none" },
                            React.createElement(BSCCrest, { className: "w-72 h-72" })),
                        React.createElement("div", { className: "relative z-10 max-w-2xl" },
                            React.createElement("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bsc-yellow/10 border border-bsc-yellow/30 text-bsc-yellow text-xs font-bold mb-3" },
                                React.createElement(Icon, { name: "sparkles", className: "w-3.5 h-3.5" }),
                                React.createElement("span", null, "Contract Lifecycle Management (CLM) Oficial")),
                            React.createElement("h1", { className: "text-2xl font-black text-white tracking-tight" }, "Plataforma Legal y Gesti\u00F3n Integral de Contratos"),
                            React.createElement("p", { className: "text-sm text-slate-300 mt-2 leading-relaxed" }, "Sistema centralizado para clasificar, redactar, validar y monitorear el ciclo de vida de los contratos de Barcelona Sporting Club en sus 7 m\u00F3dulos estrat\u00E9gicos."),
                            React.createElement("div", { className: "flex flex-wrap items-center gap-3 mt-4" },
                                React.createElement("button", { onClick: () => setActiveTab('clasificador'), className: "px-4 py-2 rounded-lg bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black font-bold text-xs flex items-center gap-2 shadow-lg shadow-bsc-yellow/20 transition-all" },
                                    React.createElement(Icon, { name: "sparkles", className: "w-4 h-4" }),
                                    React.createElement("span", null, "Clasificar Nuevo Documento (IA)")),
                                React.createElement("button", { onClick: () => setActiveTab('repositorio'), className: "px-4 py-2 rounded-lg bg-bsc-card hover:bg-bsc-border text-white font-semibold text-xs border border-bsc-border flex items-center gap-2 transition-all" },
                                    React.createElement(Icon, { name: "table", className: "w-4 h-4 text-bsc-yellow" }),
                                    React.createElement("span", null, "Explorar Repositorio Unificado"))))),
                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" },
                        React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-4 shadow-sm hover:border-bsc-yellow/40 transition-all" },
                            React.createElement("div", { className: "flex items-center justify-between" },
                                React.createElement("span", { className: "text-xs text-slate-400 font-semibold" }, "Total Contratos"),
                                React.createElement("div", { className: "p-2 rounded-lg bg-yellow-400/10 text-yellow-400" },
                                    React.createElement(Icon, { name: "file-text", className: "w-5 h-5" }))),
                            React.createElement("p", { className: "text-2xl font-black text-white mt-2" }, stats.total),
                            React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "Distribuido en los 7 modelos del club")),
                        React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-4 shadow-sm hover:border-emerald-500/40 transition-all" },
                            React.createElement("div", { className: "flex items-center justify-between" },
                                React.createElement("span", { className: "text-xs text-slate-400 font-semibold" }, "Valor Total Cartera"),
                                React.createElement("div", { className: "p-2 rounded-lg bg-emerald-400/10 text-emerald-400" },
                                    React.createElement(Icon, { name: "dollar-sign", className: "w-5 h-5" }))),
                            React.createElement("p", { className: "text-2xl font-black text-emerald-400 mt-2" },
                                "$",
                                (stats.totalValue).toLocaleString('en-US', { maximumFractionDigits: 0 }),
                                " USD"),
                            React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "Patrocinios, pases, mutuos y acuerdos")),
                        React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-4 shadow-sm hover:border-amber-500/40 transition-all" },
                            React.createElement("div", { className: "flex items-center justify-between" },
                                React.createElement("span", { className: "text-xs text-slate-400 font-semibold" }, "Vigentes y Operativos"),
                                React.createElement("div", { className: "p-2 rounded-lg bg-blue-400/10 text-blue-400" },
                                    React.createElement(Icon, { name: "check", className: "w-5 h-5" }))),
                            React.createElement("p", { className: "text-2xl font-black text-white mt-2" }, stats.activeCount),
                            React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "Ejecutados y en cumplimiento activo")),
                        React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-4 shadow-sm hover:border-rose-500/40 transition-all" },
                            React.createElement("div", { className: "flex items-center justify-between" },
                                React.createElement("span", { className: "text-xs text-slate-400 font-semibold" }, "Alertas de Vencimiento"),
                                React.createElement("div", { className: "p-2 rounded-lg bg-rose-400/10 text-rose-400" },
                                    React.createElement(Icon, { name: "alert-triangle", className: "w-5 h-5" }))),
                            React.createElement("p", { className: "text-2xl font-black text-rose-400 mt-2" }, stats.expiringCount),
                            React.createElement("p", { className: "text-[11px] text-slate-400 mt-1" }, "Requieren pr\u00F3rroga o liquidaci\u00F3n"))),
                    React.createElement("div", null,
                        React.createElement("div", { className: "flex items-center justify-between mb-4" },
                            React.createElement("h2", { className: "text-base font-bold text-white flex items-center gap-2" },
                                React.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-bsc-yellow" }),
                                React.createElement("span", null, "M\u00F3dulos de Contratos Institucionales")),
                            React.createElement("span", { className: "text-xs text-slate-400" }, "Seleccione un m\u00F3dulo para ver su repositorio")),
                        React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" }, Object.values(CONTRACT_MODULES).map((mod, index) => {
                            const count = stats.byModule[mod.id] || 0;
                            const moduleContracts = contracts.filter(c => c.moduleId === mod.id);
                            const moduleValue = moduleContracts.reduce((acc, c) => acc + (c.amountUSD || 0), 0);
                            return (React.createElement("div", { key: mod.id, onClick: () => setActiveTab(mod.id), className: "bg-bsc-surface border border-bsc-border hover:border-bsc-yellow/60 rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-1 group relative overflow-hidden flex flex-col justify-between" },
                                React.createElement("div", { className: "flex items-start justify-between" },
                                    React.createElement("div", { className: `p-2.5 rounded-lg bg-gradient-to-br ${mod.color} text-bsc-black shadow-md` },
                                        React.createElement(Icon, { name: mod.icon, className: "w-5 h-5" })),
                                    React.createElement("span", { className: "text-xs font-bold font-mono text-slate-400 group-hover:text-bsc-yellow" },
                                        "0",
                                        index + 1)),
                                React.createElement("div", { className: "mt-4" },
                                    React.createElement("h3", { className: "font-bold text-sm text-white group-hover:text-bsc-yellow transition-colors" }, mod.name),
                                    React.createElement("p", { className: "text-[11px] text-slate-400 mt-1 line-clamp-2" }, mod.description)),
                                React.createElement("div", { className: "mt-4 pt-3 border-t border-bsc-border/60 flex items-center justify-between" },
                                    React.createElement("div", null,
                                        React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Registrados"),
                                        React.createElement("span", { className: "text-sm font-black text-white" },
                                            count,
                                            " contratos")),
                                    React.createElement("div", { className: "text-right" },
                                        React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Monto Total"),
                                        React.createElement("span", { className: "text-xs font-bold text-emerald-400 font-mono" },
                                            "$",
                                            (moduleValue / 1000).toFixed(0),
                                            "k USD")))));
                        }))),
                    React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" },
                        React.createElement("div", { className: "lg:col-span-2 bg-bsc-surface border border-bsc-border rounded-xl p-5" },
                            React.createElement("div", { className: "flex items-center justify-between mb-4" },
                                React.createElement("h3", { className: "font-bold text-sm text-white flex items-center gap-2" },
                                    React.createElement(Icon, { name: "clock", className: "w-4 h-4 text-bsc-yellow" }),
                                    React.createElement("span", null, "Contratos Activos y Prioritarios")),
                                React.createElement("button", { onClick: () => setActiveTab('repositorio'), className: "text-xs text-bsc-yellow hover:underline flex items-center gap-1 font-semibold" },
                                    React.createElement("span", null, "Ver todos"),
                                    React.createElement(Icon, { name: "chevron-right", className: "w-3.5 h-3.5" }))),
                            React.createElement("div", { className: "space-y-2" }, contracts.slice(0, 5).map(c => {
                                const mod = CONTRACT_MODULES[c.moduleId];
                                const stageInfo = STAGES[c.stage] || STAGES['borrador'];
                                return (React.createElement("div", { key: c.id, onClick: () => setSelectedContract(c), className: "p-3 bg-bsc-card/60 hover:bg-bsc-card border border-bsc-border/70 hover:border-bsc-yellow/40 rounded-lg cursor-pointer transition-all flex items-center justify-between gap-3" },
                                    React.createElement("div", { className: "flex items-center gap-3 min-w-0" },
                                        React.createElement("div", { className: "p-2 rounded bg-bsc-surface border border-bsc-border text-bsc-yellow flex-shrink-0" },
                                            React.createElement(Icon, { name: mod.icon, className: "w-4 h-4" })),
                                        React.createElement("div", { className: "min-w-0" },
                                            React.createElement("p", { className: "text-xs font-bold text-white truncate" }, c.title),
                                            React.createElement("div", { className: "flex items-center gap-2 mt-0.5 text-[10px] text-slate-400" },
                                                React.createElement("span", { className: "font-mono text-slate-300" }, c.id),
                                                React.createElement("span", null, "\u2022"),
                                                React.createElement("span", { className: "text-bsc-yellow/90 truncate" }, c.counterparty)))),
                                    React.createElement("div", { className: "flex items-center gap-3 flex-shrink-0" },
                                        React.createElement("div", { className: "text-right hidden sm:block" },
                                            React.createElement("span", { className: "text-xs font-bold text-emerald-400 font-mono" },
                                                "$",
                                                (c.amountUSD).toLocaleString(),
                                                " USD"),
                                            React.createElement("span", { className: "text-[10px] text-slate-400 block" }, c.endDate)),
                                        React.createElement("span", { className: `text-[10px] px-2 py-0.5 rounded font-bold ${stageInfo.color}` }, stageInfo.label))));
                            }))),
                        React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-5 flex flex-col justify-between" },
                            React.createElement("div", null,
                                React.createElement("h3", { className: "font-bold text-sm text-white flex items-center gap-2 mb-3" },
                                    React.createElement(Icon, { name: "scale", className: "w-4 h-4 text-bsc-red" }),
                                    React.createElement("span", null, "Gobernanza y Cumplimiento Legal")),
                                React.createElement("p", { className: "text-xs text-slate-300 leading-relaxed" }, "El sistema CLM monitorea en tiempo real los hitos legales de Barcelona SC ante:"),
                                React.createElement("div", { className: "mt-4 space-y-3" },
                                    React.createElement("div", { className: "p-3 rounded-lg bg-bsc-card border border-bsc-border flex items-start gap-3" },
                                        React.createElement("div", { className: "w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" }),
                                        React.createElement("div", null,
                                            React.createElement("p", { className: "text-xs font-bold text-white" }, "Federaci\u00F3n Ecuatoriana (FEF)"),
                                            React.createElement("p", { className: "text-[10px] text-slate-400 mt-0.5" }, "Homologaci\u00F3n de acuerdos transaccionales y habilitaci\u00F3n deportiva en LigaPro."))),
                                    React.createElement("div", { className: "p-3 rounded-lg bg-bsc-card border border-bsc-border flex items-start gap-3" },
                                        React.createElement("div", { className: "w-2 h-2 rounded-full bg-bsc-yellow mt-1.5 flex-shrink-0" }),
                                        React.createElement("div", null,
                                            React.createElement("p", { className: "text-xs font-bold text-white" }, "FIFA Transfer Matching System (TMS)"),
                                            React.createElement("p", { className: "text-[10px] text-slate-400 mt-0.5" }, "Control de transferencias internacionales, contratos federativos y buy-out clauses."))),
                                    React.createElement("div", { className: "p-3 rounded-lg bg-bsc-card border border-bsc-border flex items-start gap-3" },
                                        React.createElement("div", { className: "w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" }),
                                        React.createElement("div", null,
                                            React.createElement("p", { className: "text-xs font-bold text-white" }, "SENADI (Propiedad Intelectual)"),
                                            React.createElement("p", { className: "text-[10px] text-slate-400 mt-0.5" }, "Protecci\u00F3n del escudo y marcas registradas de Barcelona Sporting Club."))))),
                            React.createElement("div", { className: "pt-4 mt-4 border-t border-bsc-border" },
                                React.createElement("button", { onClick: () => setActiveTab('clasificador'), className: "w-full py-2 bg-bsc-yellow/10 hover:bg-bsc-yellow/20 text-bsc-yellow border border-bsc-yellow/30 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2" },
                                    React.createElement(Icon, { name: "upload", className: "w-4 h-4" }),
                                    React.createElement("span", null, "Ingestar Contrato al CLM"))))))),
                activeTab === 'clasificador' && (React.createElement("div", { className: "max-w-5xl mx-auto space-y-6" },
                    React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-6" },
                        React.createElement("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" },
                            React.createElement("div", null,
                                React.createElement("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bsc-yellow/10 border border-bsc-yellow/30 text-bsc-yellow text-xs font-bold mb-2" },
                                    React.createElement(Icon, { name: "sparkles", className: "w-3.5 h-3.5" }),
                                    React.createElement("span", null, "Motor de Detecci\u00F3n Autom\u00E1tica de Contratos")),
                                React.createElement("h2", { className: "text-xl font-black text-white tracking-tight" }, "Clasificador Inteligente de Contratos Barcelona SC"),
                                React.createElement("p", { className: "text-xs text-slate-300 mt-1 max-w-2xl" },
                                    "Suba un documento o pegue el texto de un contrato. El sistema analizar\u00E1 el lenguaje jur\u00EDdico, t\u00E9rminos federativos y cl\u00E1usulas para ",
                                    React.createElement("strong", null, "determinar autom\u00E1ticamente a cu\u00E1l de los 7 m\u00F3dulos pertenece"),
                                    " y extraer sus metadatos clave.")),
                            React.createElement("div", { className: "text-right" },
                                React.createElement("span", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-wider block" }, "M\u00F3dulos Soportados"),
                                React.createElement("span", { className: "text-xs font-bold text-bsc-yellow" }, "7 Tipos Institucionales"))),
                        React.createElement("div", { className: "mt-5 pt-4 border-t border-bsc-border" },
                            React.createElement("p", { className: "text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2" }, "Probar con muestras oficiales de Barcelona SC:"),
                            React.createElement("div", { className: "flex flex-wrap gap-2" }, Object.values(CONTRACT_MODULES).map(mod => (React.createElement("button", { key: mod.id, onClick: () => handleLoadSample(mod.id), className: "px-2.5 py-1.5 rounded-lg bg-bsc-card hover:bg-bsc-border border border-bsc-border text-[11px] font-medium text-slate-200 hover:text-bsc-yellow transition-all flex items-center gap-1.5" },
                                React.createElement(Icon, { name: mod.icon, className: "w-3 h-3 text-bsc-yellow" }),
                                React.createElement("span", null,
                                    "Ejemplo: ",
                                    mod.shortName))))))),
                    React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" },
                        React.createElement("div", { className: "space-y-4" },
                            React.createElement("div", { onDragOver: (e) => { e.preventDefault(); setDragOver(true); }, onDragLeave: () => setDragOver(false), onDrop: handleDropFile, className: `border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${dragOver
                                    ? 'border-bsc-yellow bg-bsc-yellow/10'
                                    : 'border-bsc-border hover:border-bsc-yellow/50 bg-bsc-surface'}`, onClick: () => document.getElementById('contractFileInput').click() },
                                React.createElement("input", { id: "contractFileInput", type: "file", accept: ".txt,.pdf,.docx,.doc,.rtf", onChange: handleFileInput, className: "hidden" }),
                                React.createElement("div", { className: "w-12 h-12 mx-auto rounded-full bg-bsc-card border border-bsc-border flex items-center justify-center text-bsc-yellow mb-3" },
                                    React.createElement(Icon, { name: "upload", className: "w-6 h-6" })),
                                React.createElement("p", { className: "text-xs font-bold text-white" }, "Haga clic o arrastre aqu\u00ED el contrato"),
                                React.createElement("p", { className: "text-[10px] text-slate-400 mt-1" }, "Archivos soportados: TXT, PDF, Word DOCX")),
                            React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-4" },
                                React.createElement("div", { className: "flex items-center justify-between mb-2" },
                                    React.createElement("label", { className: "text-xs font-bold text-slate-300" }, "O pegue aqu\u00ED el texto o cl\u00E1usulas del contrato:"),
                                    classifierInput && (React.createElement("button", { onClick: () => { setClassifierInput(''); setClassifierResult(null); }, className: "text-[10px] text-slate-400 hover:text-rose-400" }, "Limpiar texto"))),
                                React.createElement("textarea", { value: classifierInput, onChange: (e) => setClassifierInput(e.target.value), rows: "9", placeholder: "Pegue aqu\u00ED el encabezado, comparecientes, cl\u00E1usulas de remuneraci\u00F3n, patrocinio, mutuo, deuda o servicios...", className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-3 text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-bsc-yellow transition-all" }),
                                React.createElement("button", { onClick: () => handleRunClassification(), disabled: isClassifying || !classifierInput.trim(), className: `w-full mt-3 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${isClassifying || !classifierInput.trim()
                                        ? 'bg-bsc-card text-slate-500 cursor-not-allowed border border-bsc-border'
                                        : 'bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black shadow-lg shadow-bsc-yellow/20 font-bold'}` }, isClassifying ? (React.createElement(React.Fragment, null,
                                    React.createElement("div", { className: "w-4 h-4 border-2 border-bsc-black border-t-transparent rounded-full animate-spin" }),
                                    React.createElement("span", null, "Analizando Terminolog\u00EDa Legal BSC..."))) : (React.createElement(React.Fragment, null,
                                    React.createElement(Icon, { name: "sparkles", className: "w-4 h-4" }),
                                    React.createElement("span", null, "Determinar Tipo de Contrato (Clasificar)")))))),
                        React.createElement("div", null, classifierResult ? (React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-5 space-y-4 shadow-xl" },
                            React.createElement("div", { className: "p-4 rounded-xl bg-gradient-to-r from-bsc-card to-bsc-surface border border-bsc-yellow/40" },
                                React.createElement("span", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-wider block" }, "Clasificaci\u00F3n Determinada por el Sistema:"),
                                React.createElement("div", { className: "flex items-center justify-between mt-2" },
                                    React.createElement("div", { className: "flex items-center gap-3" },
                                        React.createElement("div", { className: "p-2.5 rounded-lg bg-bsc-yellow text-bsc-black" },
                                            React.createElement(Icon, { name: CONTRACT_MODULES[classifierResult.primaryModule].icon, className: "w-6 h-6" })),
                                        React.createElement("div", null,
                                            React.createElement("h3", { className: "text-base font-black text-white" },
                                                "M\u00F3dulo: ",
                                                CONTRACT_MODULES[classifierResult.primaryModule].name),
                                            React.createElement("p", { className: "text-xs text-bsc-yellow font-semibold" },
                                                classifierResult.confidence,
                                                "% de Nivel de Certeza"))),
                                    React.createElement("div", { className: "text-right" },
                                        React.createElement("span", { className: "text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded font-bold" }, "Listo para Asignar")))),
                            React.createElement("div", null,
                                React.createElement("span", { className: "text-xs font-bold text-slate-300 block mb-2" }, "Palabras Clave y Factores Determinantes:"),
                                React.createElement("div", { className: "flex flex-wrap gap-1.5" }, classifierResult.matchedKeywords.length > 0 ? (classifierResult.matchedKeywords.map((m, i) => (React.createElement("span", { key: i, className: "px-2 py-0.5 rounded bg-bsc-card border border-bsc-yellow/30 text-bsc-yellow text-[11px] font-mono flex items-center gap-1" },
                                    React.createElement("span", null, m.keyword),
                                    React.createElement("span", { className: "text-[9px] bg-bsc-yellow/20 text-white px-1 rounded" },
                                        "\u00D7",
                                        m.count))))) : (React.createElement("span", { className: "text-xs text-slate-400" }, "Patrones sem\u00E1nticos identificados en el texto.")))),
                            React.createElement("div", { className: "bg-bsc-card/60 rounded-xl p-3 border border-bsc-border space-y-2" },
                                React.createElement("span", { className: "text-[11px] font-bold text-slate-400 uppercase tracking-wider block" }, "Desglose de Coincidencia (7 Modelos de Contratos):"),
                                classifierResult.ranking.map(item => {
                                    const modInfo = CONTRACT_MODULES[item.moduleId];
                                    const isTop = item.moduleId === classifierResult.primaryModule;
                                    return (React.createElement("div", { key: item.moduleId, className: "space-y-1" },
                                        React.createElement("div", { className: "flex justify-between text-xs" },
                                            React.createElement("span", { className: `font-semibold ${isTop ? 'text-bsc-yellow' : 'text-slate-400'}` }, modInfo.name),
                                            React.createElement("span", { className: "font-mono text-slate-300" },
                                                item.percentage,
                                                "%")),
                                        React.createElement("div", { className: "w-full h-1.5 bg-bsc-black rounded-full overflow-hidden" },
                                            React.createElement("div", { className: `h-full rounded-full transition-all duration-500 ${isTop ? 'bg-bsc-yellow' : 'bg-slate-600'}`, style: { width: `${item.percentage}%` } }))));
                                })),
                            React.createElement("div", { className: "bg-bsc-card rounded-xl p-3 border border-bsc-border space-y-2 text-xs" },
                                React.createElement("span", { className: "text-[11px] font-bold text-slate-400 uppercase tracking-wider block" }, "Metadatos Jur\u00EDdicos Extra\u00EDdos:"),
                                React.createElement("div", { className: "grid grid-cols-2 gap-2 text-slate-300" },
                                    React.createElement("div", null,
                                        React.createElement("span", { className: "text-[10px] text-slate-500 block" }, "Contraparte sugerida:"),
                                        React.createElement("span", { className: "font-bold text-white truncate block" }, classifierResult.extractedData.counterparty)),
                                    React.createElement("div", null,
                                        React.createElement("span", { className: "text-[10px] text-slate-500 block" }, "Monto detectado:"),
                                        React.createElement("span", { className: "font-bold text-emerald-400 font-mono" },
                                            "$",
                                            (classifierResult.extractedData.amountUSD).toLocaleString(),
                                            " USD")),
                                    React.createElement("div", null,
                                        React.createElement("span", { className: "text-[10px] text-slate-500 block" }, "Vigencia estimada:"),
                                        React.createElement("span", { className: "font-medium" },
                                            classifierResult.extractedData.startDate,
                                            " a ",
                                            classifierResult.extractedData.endDate)),
                                    React.createElement("div", null,
                                        React.createElement("span", { className: "text-[10px] text-slate-500 block" }, "Riesgo preliminar:"),
                                        React.createElement("span", { className: `font-bold ${classifierResult.extractedData.riskLevel === 'Alto' ? 'text-rose-400' : 'text-slate-200'}` }, classifierResult.extractedData.riskLevel)))),
                            React.createElement("div", { className: "pt-2" },
                                React.createElement("button", { onClick: handleSaveDetectedContract, className: "w-full py-3 rounded-lg bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-bsc-yellow/25 transition-all" },
                                    React.createElement(Icon, { name: "check", className: "w-4 h-4 font-bold" }),
                                    React.createElement("span", null,
                                        "Almacenar en M\u00F3dulo: ",
                                        CONTRACT_MODULES[classifierResult.primaryModule].shortName))))) : (React.createElement("div", { className: "h-full min-h-[380px] bg-bsc-surface/50 border border-dashed border-bsc-border rounded-xl p-8 flex flex-col items-center justify-center text-center" },
                            React.createElement("div", { className: "w-16 h-16 rounded-full bg-bsc-card border border-bsc-border flex items-center justify-center text-slate-500 mb-3" },
                                React.createElement(Icon, { name: "sparkles", className: "w-8 h-8" })),
                            React.createElement("h4", { className: "text-sm font-bold text-slate-300" }, "Esperando documento para an\u00E1lisis"),
                            React.createElement("p", { className: "text-xs text-slate-400 mt-1 max-w-sm" }, "Cargue un archivo o seleccione uno de los ejemplos de Barcelona SC para observar la clasificaci\u00F3n en tiempo real."))))))),
                (activeTab === 'repositorio' || CONTRACT_MODULES[activeTab]) && (React.createElement("div", { className: "space-y-5" },
                    React.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-bsc-border" },
                        React.createElement("div", null,
                            React.createElement("h2", { className: "text-xl font-black text-white flex items-center gap-2.5" }, CONTRACT_MODULES[activeTab] ? (React.createElement(React.Fragment, null,
                                React.createElement("div", { className: `p-2 rounded-lg bg-gradient-to-br ${CONTRACT_MODULES[activeTab].color} text-bsc-black` },
                                    React.createElement(Icon, { name: CONTRACT_MODULES[activeTab].icon, className: "w-5 h-5" })),
                                React.createElement("span", null,
                                    "M\u00F3dulo: ",
                                    CONTRACT_MODULES[activeTab].name))) : (React.createElement(React.Fragment, null,
                                React.createElement(Icon, { name: "table", className: "w-6 h-6 text-bsc-yellow" }),
                                React.createElement("span", null, "Repositorio General de Contratos (Todos los Modelos)")))),
                            React.createElement("p", { className: "text-xs text-slate-400 mt-1" }, CONTRACT_MODULES[activeTab]
                                ? CONTRACT_MODULES[activeTab].description
                                : 'Gestión unificada del ciclo de vida contractual con filtros y estados.')),
                        React.createElement("div", { className: "flex items-center gap-2" },
                            React.createElement("div", { className: "bg-bsc-card border border-bsc-border rounded-lg p-1 flex items-center gap-1" },
                                React.createElement("button", { onClick: () => setRepoViewMode('tabla'), className: `px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all ${repoViewMode === 'tabla'
                                        ? 'bg-bsc-yellow text-bsc-black font-bold'
                                        : 'text-slate-400 hover:text-white'}` },
                                    React.createElement(Icon, { name: "table", className: "w-3.5 h-3.5" }),
                                    React.createElement("span", null, "Tabla")),
                                React.createElement("button", { onClick: () => setRepoViewMode('kanban'), className: `px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all ${repoViewMode === 'kanban'
                                        ? 'bg-bsc-yellow text-bsc-black font-bold'
                                        : 'text-slate-400 hover:text-white'}` },
                                    React.createElement(Icon, { name: "kanban", className: "w-3.5 h-3.5" }),
                                    React.createElement("span", null, "Flujo (Kanban)"))),
                            React.createElement("button", { onClick: () => setActiveTab('clasificador'), className: "px-3 py-1.5 bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all" },
                                React.createElement(Icon, { name: "plus", className: "w-3.5 h-3.5" }),
                                React.createElement("span", null, "Subir / Clasificar")))),
                    React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs" },
                        React.createElement("div", { className: "flex flex-wrap items-center gap-2 flex-1" },
                            !CONTRACT_MODULES[activeTab] && (React.createElement("select", { value: filterModule, onChange: (e) => setFilterModule(e.target.value), className: "bg-bsc-card border border-bsc-border rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-bsc-yellow" },
                                React.createElement("option", { value: "all" }, "Todos los 7 M\u00F3dulos"),
                                Object.values(CONTRACT_MODULES).map(m => (React.createElement("option", { key: m.id, value: m.id }, m.name))))),
                            React.createElement("select", { value: filterStage, onChange: (e) => setFilterStage(e.target.value), className: "bg-bsc-card border border-bsc-border rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-bsc-yellow" },
                                React.createElement("option", { value: "all" }, "Todas las Etapas"),
                                Object.entries(STAGES).map(([k, v]) => (React.createElement("option", { key: k, value: k }, v.label)))),
                            React.createElement("select", { value: filterRisk, onChange: (e) => setFilterRisk(e.target.value), className: "bg-bsc-card border border-bsc-border rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-bsc-yellow" },
                                React.createElement("option", { value: "all" }, "Todos los Riesgos"),
                                React.createElement("option", { value: "Bajo" }, "Riesgo Bajo"),
                                React.createElement("option", { value: "Medio" }, "Riesgo Medio"),
                                React.createElement("option", { value: "Alto" }, "Riesgo Alto")),
                            (filterModule !== 'all' || filterStage !== 'all' || filterRisk !== 'all' || searchQuery) && (React.createElement("button", { onClick: () => {
                                    setFilterModule('all');
                                    setFilterStage('all');
                                    setFilterRisk('all');
                                    setSearchQuery('');
                                }, className: "text-bsc-yellow hover:underline text-[11px] font-semibold" }, "Limpiar Filtros"))),
                        React.createElement("div", { className: "text-slate-400 font-mono text-[11px]" },
                            "Mostrando: ",
                            React.createElement("strong", { className: "text-white" }, filteredContracts.length),
                            " contratos")),
                    repoViewMode === 'tabla' ? (React.createElement("div", { className: "bg-bsc-surface border border-bsc-border rounded-xl overflow-hidden shadow-md" },
                        React.createElement("div", { className: "overflow-x-auto" },
                            React.createElement("table", { className: "w-full text-left text-xs" },
                                React.createElement("thead", { className: "bg-bsc-card/80 border-b border-bsc-border text-[11px] font-bold text-slate-400 uppercase tracking-wider" },
                                    React.createElement("tr", null,
                                        React.createElement("th", { className: "py-3 px-4" }, "Contrato & ID"),
                                        React.createElement("th", { className: "py-3 px-4" }, "M\u00F3dulo"),
                                        React.createElement("th", { className: "py-3 px-4" }, "Contraparte"),
                                        React.createElement("th", { className: "py-3 px-4" }, "Monto (USD)"),
                                        React.createElement("th", { className: "py-3 px-4" }, "Vigencia"),
                                        React.createElement("th", { className: "py-3 px-4" }, "Etapa CLM"),
                                        React.createElement("th", { className: "py-3 px-4" }, "Riesgo"),
                                        React.createElement("th", { className: "py-3 px-4 text-right" }, "Acci\u00F3n"))),
                                React.createElement("tbody", { className: "divide-y divide-bsc-border/60" }, filteredContracts.length > 0 ? (filteredContracts.map(c => {
                                    const mod = CONTRACT_MODULES[c.moduleId];
                                    const stageInfo = STAGES[c.stage] || STAGES['borrador'];
                                    return (React.createElement("tr", { key: c.id, onClick: () => setSelectedContract(c), className: "hover:bg-bsc-card/60 cursor-pointer transition-colors group" },
                                        React.createElement("td", { className: "py-3.5 px-4" },
                                            React.createElement("p", { className: "font-bold text-white group-hover:text-bsc-yellow transition-colors line-clamp-1" }, c.title),
                                            React.createElement("span", { className: "font-mono text-[10px] text-slate-400" }, c.id)),
                                        React.createElement("td", { className: "py-3.5 px-4 whitespace-nowrap" },
                                            React.createElement("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${mod.badgeBg}` },
                                                React.createElement(Icon, { name: mod.icon, className: "w-3 h-3" }),
                                                React.createElement("span", null, mod.shortName))),
                                        React.createElement("td", { className: "py-3.5 px-4 font-medium text-slate-200" }, c.counterparty),
                                        React.createElement("td", { className: "py-3.5 px-4 font-mono font-bold text-emerald-400 whitespace-nowrap" },
                                            "$",
                                            (c.amountUSD).toLocaleString(),
                                            " USD"),
                                        React.createElement("td", { className: "py-3.5 px-4 whitespace-nowrap text-slate-300 text-[11px]" },
                                            c.startDate,
                                            " al ",
                                            c.endDate),
                                        React.createElement("td", { className: "py-3.5 px-4 whitespace-nowrap" },
                                            React.createElement("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${stageInfo.color}` }, stageInfo.label)),
                                        React.createElement("td", { className: "py-3.5 px-4 whitespace-nowrap" },
                                            React.createElement("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${c.riskLevel === 'Alto'
                                                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                                    : c.riskLevel === 'Medio'
                                                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                                        : 'bg-slate-700 text-slate-300'}` }, c.riskLevel)),
                                        React.createElement("td", { className: "py-3.5 px-4 text-right whitespace-nowrap" },
                                            React.createElement("button", { onClick: (e) => { e.stopPropagation(); setSelectedContract(c); }, className: "px-2.5 py-1 rounded bg-bsc-card hover:bg-bsc-yellow hover:text-bsc-black text-slate-300 font-semibold text-[11px] border border-bsc-border transition-all" }, "Ver Detalle"))));
                                })) : (React.createElement("tr", null,
                                    React.createElement("td", { colSpan: "8", className: "py-12 text-center text-slate-400" },
                                        React.createElement(Icon, { name: "search", className: "w-8 h-8 mx-auto text-slate-600 mb-2" }),
                                        React.createElement("p", { className: "text-sm font-semibold" }, "No se encontraron contratos con los filtros seleccionados."),
                                        React.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Pruebe limpiando la b\u00FAsqueda o suba un nuevo contrato."))))))))) : (React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 overflow-x-auto pb-4" }, Object.entries(STAGES).map(([stageKey, stageInfo]) => {
                        const contractsInStage = filteredContracts.filter(c => c.stage === stageKey);
                        return (React.createElement("div", { key: stageKey, className: "bg-bsc-surface/80 border border-bsc-border rounded-xl p-3 flex flex-col h-[600px]" },
                            React.createElement("div", { className: "flex items-center justify-between pb-2 border-b border-bsc-border mb-3" },
                                React.createElement("div", { className: "flex items-center gap-1.5 truncate" },
                                    React.createElement("span", { className: "w-2 h-2 rounded-full bg-bsc-yellow" }),
                                    React.createElement("span", { className: "text-xs font-bold text-white truncate" }, stageInfo.label)),
                                React.createElement("span", { className: "text-[10px] bg-bsc-card text-slate-300 px-1.5 py-0.5 rounded font-mono font-bold" }, contractsInStage.length)),
                            React.createElement("div", { className: "flex-1 overflow-y-auto space-y-2.5 pr-1" },
                                contractsInStage.map(c => {
                                    const mod = CONTRACT_MODULES[c.moduleId];
                                    return (React.createElement("div", { key: c.id, onClick: () => setSelectedContract(c), className: "p-3 bg-bsc-card border border-bsc-border/80 hover:border-bsc-yellow/50 rounded-lg cursor-pointer transition-all hover:-translate-y-0.5 shadow-sm space-y-2" },
                                        React.createElement("div", { className: "flex items-center justify-between" },
                                            React.createElement("span", { className: `text-[9px] px-1.5 py-0.5 rounded font-bold ${mod.badgeBg}` }, mod.shortName),
                                            React.createElement("span", { className: "font-mono text-[9px] text-slate-500" }, c.id)),
                                        React.createElement("h4", { className: "text-xs font-bold text-white line-clamp-2 leading-tight" }, c.title),
                                        React.createElement("p", { className: "text-[11px] text-bsc-yellow/90 truncate font-medium" }, c.counterparty),
                                        React.createElement("div", { className: "pt-2 border-t border-bsc-border/60 flex items-center justify-between text-[10px]" },
                                            React.createElement("span", { className: "font-mono font-bold text-emerald-400" },
                                                "$",
                                                (c.amountUSD / 1000).toFixed(0),
                                                "k"),
                                            React.createElement("span", { className: "text-slate-400" }, c.endDate))));
                                }),
                                contractsInStage.length === 0 && (React.createElement("div", { className: "h-24 border border-dashed border-bsc-border/40 rounded-lg flex items-center justify-center text-[10px] text-slate-500" }, "Sin contratos")))));
                    }))))),
                activeTab === 'generador' && (React.createElement("div", { className: "max-w-3xl mx-auto bg-bsc-surface border border-bsc-border rounded-xl p-6 shadow-xl space-y-6" },
                    React.createElement("div", { className: "border-b border-bsc-border pb-4" },
                        React.createElement("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bsc-yellow/10 border border-bsc-yellow/30 text-bsc-yellow text-xs font-bold mb-2" },
                            React.createElement(Icon, { name: "file-text", className: "w-3.5 h-3.5" }),
                            React.createElement("span", null, "Redactor Asistido Institucional")),
                        React.createElement("h2", { className: "text-xl font-black text-white" }, "Generar Nuevo Contrato para Barcelona Sporting Club"),
                        React.createElement("p", { className: "text-xs text-slate-300 mt-1" }, "Complete los campos esenciales. El sistema crear\u00E1 el borrador estructurado con las cl\u00E1usulas est\u00E1ndar y lo asignar\u00E1 al m\u00F3dulo correspondiente.")),
                    React.createElement("form", { onSubmit: handleCreateFromGenerator, className: "space-y-4" },
                        React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs" },
                            React.createElement("div", { className: "md:col-span-2" },
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1.5" }, "1. Seleccione el M\u00F3dulo de Contrato:*"),
                                React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2" }, Object.values(CONTRACT_MODULES).map(m => (React.createElement("button", { key: m.id, type: "button", onClick: () => setGeneratorForm({ ...generatorForm, moduleId: m.id }), className: `p-2.5 rounded-lg border text-left transition-all flex items-center gap-2 ${generatorForm.moduleId === m.id
                                        ? 'bg-bsc-card border-bsc-yellow text-bsc-yellow font-bold shadow-md'
                                        : 'bg-bsc-surface border-bsc-border text-slate-400 hover:text-white'}` },
                                    React.createElement(Icon, { name: m.icon, className: "w-4 h-4 flex-shrink-0" }),
                                    React.createElement("span", { className: "text-[11px] truncate" }, m.shortName)))))),
                            React.createElement("div", { className: "md:col-span-2" },
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "2. T\u00EDtulo o Asunto del Contrato:*"),
                                React.createElement("input", { type: "text", required: true, value: generatorForm.title, onChange: (e) => setGeneratorForm({ ...generatorForm, title: e.target.value }), placeholder: "Ej. Contrato de Derechos Deportivos, Auspicio en Camiseta, Mantenimiento...", className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow" })),
                            React.createElement("div", null,
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "3. Contraparte (Jugador, Empresa o Entidad):*"),
                                React.createElement("input", { type: "text", required: true, value: generatorForm.counterparty, onChange: (e) => setGeneratorForm({ ...generatorForm, counterparty: e.target.value }), placeholder: "Nombre de la persona o instituci\u00F3n", className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow" })),
                            React.createElement("div", null,
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "4. Monto Total en USD:*"),
                                React.createElement("input", { type: "number", required: true, min: "0", value: generatorForm.amountUSD, onChange: (e) => setGeneratorForm({ ...generatorForm, amountUSD: e.target.value }), placeholder: "Monto en d\u00F3lares americanos", className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow font-mono" })),
                            React.createElement("div", null,
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "5. Fecha de Inicio / Vigencia:"),
                                React.createElement("input", { type: "date", value: generatorForm.startDate, onChange: (e) => setGeneratorForm({ ...generatorForm, startDate: e.target.value }), className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow" })),
                            React.createElement("div", null,
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "6. Fecha de Vencimiento / Expiraci\u00F3n:"),
                                React.createElement("input", { type: "date", value: generatorForm.endDate, onChange: (e) => setGeneratorForm({ ...generatorForm, endDate: e.target.value }), className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow" })),
                            React.createElement("div", null,
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "7. Nivel de Riesgo Institucional:"),
                                React.createElement("select", { value: generatorForm.riskLevel, onChange: (e) => setGeneratorForm({ ...generatorForm, riskLevel: e.target.value }), className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow" },
                                    React.createElement("option", { value: "Bajo" }, "Bajo (Est\u00E1ndar)"),
                                    React.createElement("option", { value: "Medio" }, "Medio (Sujeto a metas o retenciones)"),
                                    React.createElement("option", { value: "Alto" }, "Alto (Cr\u00E9ditos, deudas FEF o litigios)"))),
                            React.createElement("div", { className: "md:col-span-2" },
                                React.createElement("label", { className: "font-bold text-slate-300 block mb-1" }, "8. Cl\u00E1usulas Especiales / T\u00E9rminos de Negociaci\u00F3n:"),
                                React.createElement("textarea", { rows: "3", value: generatorForm.specialNotes, onChange: (e) => setGeneratorForm({ ...generatorForm, specialNotes: e.target.value }), placeholder: "Especifique bonos por partidos, vallas publicitarias, fideicomisos, cuotas de pago o acuerdos arbitrales...", className: "w-full bg-bsc-card border border-bsc-border rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-bsc-yellow font-mono" }))),
                        React.createElement("div", { className: "pt-3 border-t border-bsc-border flex justify-end gap-3" },
                            React.createElement("button", { type: "button", onClick: () => setActiveTab('dashboard'), className: "px-4 py-2 rounded-lg bg-bsc-card hover:bg-bsc-border text-slate-300 text-xs font-semibold" }, "Cancelar"),
                            React.createElement("button", { type: "submit", className: "px-5 py-2.5 rounded-lg bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black font-bold text-xs shadow-lg shadow-bsc-yellow/20 flex items-center gap-2" },
                                React.createElement(Icon, { name: "check", className: "w-4 h-4 font-bold" }),
                                React.createElement("span", null,
                                    "Crear Borrador en ",
                                    CONTRACT_MODULES[generatorForm.moduleId].shortName)))))))),
        selectedContract && (React.createElement("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end animate-in fade-in duration-200" },
            React.createElement("div", { className: "w-full max-w-2xl bg-bsc-surface border-l border-bsc-border h-full flex flex-col shadow-2xl" },
                React.createElement("div", { className: "p-5 border-b border-bsc-border bg-bsc-card/60" },
                    React.createElement("div", { className: "flex items-center justify-between" },
                        React.createElement("div", { className: "flex items-center gap-2" },
                            React.createElement("span", { className: `text-[10px] font-bold px-2 py-0.5 rounded ${CONTRACT_MODULES[selectedContract.moduleId].badgeBg}` }, CONTRACT_MODULES[selectedContract.moduleId].name),
                            React.createElement("span", { className: "font-mono text-xs text-slate-400" }, selectedContract.id)),
                        React.createElement("button", { onClick: () => setSelectedContract(null), className: "p-1 rounded-lg text-slate-400 hover:text-white hover:bg-bsc-border text-sm" }, "\u2715")),
                    React.createElement("h2", { className: "text-base font-bold text-white mt-2 leading-snug" }, selectedContract.title),
                    React.createElement("p", { className: "text-xs text-bsc-yellow font-medium mt-0.5" },
                        "Contraparte: ",
                        selectedContract.counterparty),
                    React.createElement("div", { className: "mt-4 pt-3 border-t border-bsc-border/60" },
                        React.createElement("span", { className: "text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-1.5" }, "Ciclo de Vida del Contrato:"),
                        React.createElement("div", { className: "flex items-center gap-1 overflow-x-auto pb-1" }, Object.entries(STAGES).map(([k, s]) => {
                            const isCurrent = selectedContract.stage === k;
                            return (React.createElement("button", { key: k, onClick: () => handleAdvanceStage(selectedContract.id, k), className: `px-2 py-1 rounded text-[10px] font-bold whitespace-nowrap transition-all ${isCurrent
                                    ? 'bg-bsc-yellow text-bsc-black shadow-md'
                                    : 'bg-bsc-card/70 text-slate-400 hover:text-slate-200'}` },
                                s.step,
                                ". ",
                                s.label));
                        })))),
                React.createElement("div", { className: "flex border-b border-bsc-border bg-bsc-card/30 px-5 text-xs font-semibold" },
                    React.createElement("button", { onClick: () => setActiveDetailTab('resumen'), className: `py-3 px-3 border-b-2 transition-all ${activeDetailTab === 'resumen'
                            ? 'border-bsc-yellow text-bsc-yellow font-bold'
                            : 'border-transparent text-slate-400 hover:text-white'}` }, "Resumen & Metadatos"),
                    React.createElement("button", { onClick: () => setActiveDetailTab('clausulas'), className: `py-3 px-3 border-b-2 transition-all ${activeDetailTab === 'clausulas'
                            ? 'border-bsc-yellow text-bsc-yellow font-bold'
                            : 'border-transparent text-slate-400 hover:text-white'}` }, "Cl\u00E1usulas Clave"),
                    React.createElement("button", { onClick: () => setActiveDetailTab('pagos'), className: `py-3 px-3 border-b-2 transition-all ${activeDetailTab === 'pagos'
                            ? 'border-bsc-yellow text-bsc-yellow font-bold'
                            : 'border-transparent text-slate-400 hover:text-white'}` }, "Cronograma de Pagos"),
                    React.createElement("button", { onClick: () => setActiveDetailTab('aprobaciones'), className: `py-3 px-3 border-b-2 transition-all ${activeDetailTab === 'aprobaciones'
                            ? 'border-bsc-yellow text-bsc-yellow font-bold'
                            : 'border-transparent text-slate-400 hover:text-white'}` }, "Firmas & Aprobaci\u00F3n"),
                    React.createElement("button", { onClick: () => setActiveDetailTab('bitacora'), className: `py-3 px-3 border-b-2 transition-all ${activeDetailTab === 'bitacora'
                            ? 'border-bsc-yellow text-bsc-yellow font-bold'
                            : 'border-transparent text-slate-400 hover:text-white'}` }, "Bit\u00E1cora")),
                React.createElement("div", { className: "flex-1 overflow-y-auto p-5 text-xs space-y-4" },
                    activeDetailTab === 'resumen' && (React.createElement("div", { className: "space-y-4" },
                        React.createElement("div", { className: "grid grid-cols-2 gap-3 bg-bsc-card p-4 rounded-xl border border-bsc-border" },
                            React.createElement("div", null,
                                React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Monto en Cartera"),
                                React.createElement("span", { className: "text-base font-black text-emerald-400 font-mono" },
                                    "$",
                                    (selectedContract.amountUSD).toLocaleString(),
                                    " USD")),
                            React.createElement("div", null,
                                React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Nivel de Riesgo"),
                                React.createElement("span", { className: `text-xs font-bold ${selectedContract.riskLevel === 'Alto' ? 'text-rose-400' : 'text-slate-200'}` }, selectedContract.riskLevel)),
                            React.createElement("div", null,
                                React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Fecha de Inicio"),
                                React.createElement("span", { className: "text-xs font-medium text-slate-200" }, selectedContract.startDate)),
                            React.createElement("div", null,
                                React.createElement("span", { className: "text-[10px] text-slate-500 uppercase tracking-wider block" }, "Fecha de Vencimiento"),
                                React.createElement("span", { className: "text-xs font-medium text-slate-200" }, selectedContract.endDate))),
                        React.createElement("div", null,
                            React.createElement("span", { className: "text-xs font-bold text-slate-300 block mb-1" }, "Descripci\u00F3n del Contrato:"),
                            React.createElement("p", { className: "text-xs text-slate-300 leading-relaxed bg-bsc-card p-3 rounded-lg border border-bsc-border" }, selectedContract.description)),
                        React.createElement("div", { className: "p-3 rounded-lg bg-yellow-400/10 border border-yellow-400/20 text-yellow-300" },
                            React.createElement("p", { className: "text-[11px] font-bold" }, "\uD83C\uDFDB\uFE0F Jurisdicci\u00F3n y Regulaci\u00F3n Aplicable:"),
                            React.createElement("p", { className: "text-[10px] text-yellow-200/80 mt-0.5" }, "Contrato sujeto a las leyes de la Rep\u00FAblica del Ecuador, estatutos de Barcelona Sporting Club y reglamentos de la Federaci\u00F3n Ecuatoriana de F\u00FAtbol (FEF) / CONMEBOL.")))),
                    activeDetailTab === 'clausulas' && (React.createElement("div", { className: "space-y-3" },
                        React.createElement("p", { className: "text-xs text-slate-400" }, "Cl\u00E1usulas esenciales y estipulaciones contractuales registradas:"),
                        selectedContract.keyClauses.map((clause, idx) => (React.createElement("div", { key: idx, className: "p-3 bg-bsc-card rounded-lg border border-bsc-border flex items-start gap-2.5" },
                            React.createElement("span", { className: "text-bsc-yellow font-mono font-bold text-xs" },
                                idx + 1,
                                "."),
                            React.createElement("p", { className: "text-xs text-slate-200 leading-relaxed" }, clause)))))),
                    activeDetailTab === 'pagos' && (React.createElement("div", { className: "space-y-3" },
                        React.createElement("div", { className: "flex items-center justify-between" },
                            React.createElement("span", { className: "text-xs font-bold text-slate-300" }, "Cuotas e Hitos Financieros:"),
                            React.createElement("span", { className: "text-[11px] text-slate-400" }, "Haga clic para cambiar estado")),
                        React.createElement("div", { className: "space-y-2" }, selectedContract.installments.map(inst => (React.createElement("div", { key: inst.id, onClick: () => handleToggleInstallment(selectedContract.id, inst.id), className: "p-3 bg-bsc-card hover:bg-bsc-border/40 border border-bsc-border rounded-lg flex items-center justify-between cursor-pointer transition-colors" },
                            React.createElement("div", null,
                                React.createElement("p", { className: "font-bold text-white text-xs" }, inst.concept),
                                React.createElement("p", { className: "text-[10px] text-slate-400" },
                                    "Vencimiento: ",
                                    inst.dueDate)),
                            React.createElement("div", { className: "text-right flex items-center gap-3" },
                                React.createElement("span", { className: "font-mono font-bold text-emerald-400 text-xs" },
                                    "$",
                                    (inst.amount).toLocaleString(),
                                    " USD"),
                                React.createElement("span", { className: `text-[10px] px-2 py-0.5 rounded font-bold ${inst.status === 'Pagado'
                                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}` }, inst.status)))))))),
                    activeDetailTab === 'aprobaciones' && (React.createElement("div", { className: "space-y-3" },
                        React.createElement("p", { className: "text-xs text-slate-400" }, "Cadena de validaci\u00F3n legal y firmas digitales de Barcelona SC:"),
                        React.createElement("div", { className: "space-y-2" }, selectedContract.approvals.map((appr, idx) => (React.createElement("div", { key: idx, className: "p-3 bg-bsc-card border border-bsc-border rounded-lg flex items-center justify-between" },
                            React.createElement("div", null,
                                React.createElement("p", { className: "text-xs font-bold text-white" }, appr.role),
                                React.createElement("p", { className: "text-[10px] text-bsc-yellow" }, appr.name)),
                            React.createElement("div", { className: "text-right" },
                                React.createElement("span", { className: `text-[10px] px-2 py-0.5 rounded font-bold ${appr.status.includes('Aprobado') || appr.status.includes('Firmado')
                                        ? 'bg-emerald-500/20 text-emerald-300'
                                        : 'bg-slate-700 text-slate-300'}` }, appr.status),
                                React.createElement("span", { className: "text-[10px] text-slate-500 block mt-0.5" }, appr.date)))))))),
                    activeDetailTab === 'bitacora' && (React.createElement("div", { className: "space-y-3" },
                        React.createElement("p", { className: "text-xs text-slate-400" }, "Historial inmutable de cambios (Audit Trail):"),
                        React.createElement("div", { className: "space-y-2" }, selectedContract.activityLog.map((log, idx) => (React.createElement("div", { key: idx, className: "p-2.5 bg-bsc-card rounded border border-bsc-border flex items-start gap-2" },
                            React.createElement(Icon, { name: "clock", className: "w-3.5 h-3.5 text-bsc-yellow mt-0.5 flex-shrink-0" }),
                            React.createElement("div", null,
                                React.createElement("p", { className: "text-xs text-slate-200" }, log.action),
                                React.createElement("p", { className: "text-[10px] text-slate-500 mt-0.5" },
                                    log.user,
                                    " \u2022 ",
                                    log.date))))))))),
                React.createElement("div", { className: "p-4 border-t border-bsc-border bg-bsc-card/60 flex items-center justify-between" },
                    React.createElement("span", { className: "text-[10px] text-slate-400 font-mono" }, "BSC CLM Legal v2.4 \u2022 Guayaquil, Ecuador"),
                    React.createElement("button", { onClick: () => setSelectedContract(null), className: "px-4 py-2 bg-bsc-yellow hover:bg-bsc-yellow-hover text-bsc-black font-bold text-xs rounded-lg transition-all" }, "Cerrar Detalle")))))));
}
// Renderizar la Aplicación React en el DOM
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(App, null));
