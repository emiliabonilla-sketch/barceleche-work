# Barcelona Sporting Club - Contract Lifecycle Management (CLM)
## Plataforma Integral de Gestión y Ciclo de Vida Contractual para el Departamento Legal

Plataforma Web desarrollada en **React** para el equipo legal de **Barcelona Sporting Club** (Guayaquil, Ecuador). Diseñada con la inspiración funcional de **Ironclad CLM** y la identidad visual institucional de **Barcelona SC** (colores Amarillo Canario `#FFCE00`, Negro Obsidiana `#0A0D14` y Rojo Grana `#DC2626`).

---

## ⚽ Módulos de Contratos Implementados (7 Modelos Oficiales)

El sistema organiza, clasifica y gestiona integralmente los 7 modelos contractuales requeridos:

1. **🏃 Jugadores & Plantel Profesional**:
   - Contratos profesionales deportivos (primer plantel y divisiones formativas).
   - Cesión temporal de derechos federativos, transferencias definitivas y primas de fichaje.
   - Cláusulas de rescisión unilateral (*buy-out clause*), bonos por goles/partidos jugados y Copa CONMEBOL Libertadores.
   - Cumplimiento y validación en **FIFA TMS** y Federación Ecuatoriana de Fútbol (FEF).

2. **📢 Auspicios & Patrocinios Comerciales**:
   - Contratos de patrocinador principal en pecho de camiseta (Banco Pichincha), espalda y mangas.
   - Exclusividad por categoría (financiera, bebidas, telecomunicaciones).
   - *Naming Rights* del Estadio Monumental Banco Pichincha, vallas perimetrales LED y activaciones de la *Noche Amarilla*.
   - Cronograma de cuotas trimestrales y entregas en especie.

3. **👔 Administrativos & Cuerpo Técnico**:
   - Contratos individuales de trabajo para Directores Técnicos, preparadores físicos, médicos y analistas tácticos.
   - Personal administrativo de las oficinas del club.
   - Régimen bajo el Código del Trabajo del Ecuador y afiliación patronal al **IESS**.
   - Cláusulas rigurosas de confidencialidad táctica, no divulgación y lealtad institucional.

4. **🏦 Créditos & Financiamiento Institucional**:
   - Mutuos dinerarios y líneas de crédito con entidades bancarias (Banco Bolivariano, Pacífico, etc.).
   - Fideicomisos mercantiles de administración y garantía (cesión de flujos de taquilla y derechos de transmisión de LigaPro / GolTV).
   - Amortizaciones de capital e intereses, suscripción de pagarés a la orden y cláusulas de aceleración.

5. **🏷️ Licencias & Merchandising**:
   - Concesión exclusiva de uso del escudo y marca registrada "Barcelona Sporting Club".
   - Contratos de indumentaria deportiva oficial (Marathon Sports).
   - Liquidación de regalías (*royalties*) sobre ventas netas con mínimo anual garantizado.
   - Registro de observancia ante el **SENADI** y control de hologramas antipiratería.

6. **⚖️ Acuerdos de Pago & Pasivos Institucionales**:
   - Convenios transaccionales de reconocimiento de deudas con exjugadores y extécnicos.
   - Planes de pagos homologados ante la Cámara de Disputas y Comisión Disciplinaria de la **FEF**, **FIFA DRC** y el **TAS**.
   - Cronogramas de cuotas mensuales para levantamiento de requerimientos y blindaje ante pérdida de puntos deportivos en LigaPro.

7. **🚚 Proveedores & Servicios Operativos**:
   - Servicios de seguridad privada y vigilancia física con torniquetes electrónicos para más de 45,000 hinchas en el Estadio Monumental.
   - Mantenimiento agronómico del césped bermuda de la cancha principal y alternas.
   - Logística y vuelos chárter para partidos internacionales, ambulancias y catering.
   - Pólizas de responsabilidad civil y facturación contra órdenes de servicio.

---

## 🤖 Motor de Clasificación Inteligente (Auto-Detección de Contratos)

El sistema incorpora un motor heurístico y de procesamiento de lenguaje natural (NLP) legal que:
1. **Analiza el documento subido** (arrastrar y soltar archivo o pegar texto).
2. **Evalúa la densidad terminológica y patrones regulatorios** (ej. *FIFA TMS / buy-out* $\rightarrow$ Jugadores; *naming rights / vallas* $\rightarrow$ Auspicios; *fideicomiso / mutuo* $\rightarrow$ Créditos; *SENADI / regalías* $\rightarrow$ Licencias; *Comisión Disciplinaria FEF / reconocimiento de deuda* $\rightarrow$ Acuerdos de Pago; *seguridad / estadio monumental* $\rightarrow$ Proveedores; *código del trabajo / DT* $\rightarrow$ Administrativos).
3. **Determina el tipo exacto con porcentaje de confianza** (ej. 96% Acuerdos de Pago).
4. **Extrae automáticamente metadatos**: Contraparte, Monto en USD detectado, Fechas estimadas de vigencia y Nivel de Riesgo (Bajo, Medio, Alto).
5. **Permite asignar con un solo clic** al repositorio del módulo respectivo.

Incluye botones de prueba rápida para cargar contratos de ejemplo de cada uno de los 7 módulos sin necesidad de buscar archivos externos.

---

## 🚀 Cómo Iniciar el Sistema en Local

### Opción 1: Lanzador Rápido (Recomendada en Windows)
Haga doble clic en el archivo:
```
INICIAR_CLM_BARCELONASC.bat
```
El servidor local se iniciará y abrirá automáticamente en su navegador la URL:
`http://localhost:3000`

### Opción 2: Ejecución por Terminal
En la carpeta del proyecto, ejecute:
```powershell
.\node.cmd server.js
```
Abra en cualquier navegador: `http://localhost:3000`

### Opción 3: Ejecución Standalone sin Servidor
También puede abrir directamente `index.html` en Google Chrome, Microsoft Edge, Firefox o Safari.

---

## 🛠️ Características Inspiradas en Ironclad CLM
- **Pipeline de Ciclo de Vida**: 1. Borrador $\rightarrow$ 2. Revisión Legal $\rightarrow$ 3. Aprobación & Firma $\rightarrow$ 4. Activo $\rightarrow$ 5. Por Vencer $\rightarrow$ 6. Archivado.
- **Vistas Intercambiables**: Vista en Tabla del Repositorio y Vista Kanban interactiva.
- **Detalle Integral del Contrato**: Visualizador de cláusulas clave, simulador de flujo de aprobación de 4 niveles (Abogado $\rightarrow$ Director Jurídico $\rightarrow$ Gerente Financiero $\rightarrow$ Presidencia), cronograma de cuotas interactivas y bitácora de auditoría inmutable.
- **Persistencia Local**: Todos los contratos, cambios de estado y nuevos documentos se conservan automáticamente en el navegador (`localStorage`).
- **Redactor Asistido**: Generador de contratos con plantillas oficiales y términos del club.
