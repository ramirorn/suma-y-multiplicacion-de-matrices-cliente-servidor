# 🧮✨ Suma y Multiplicación de Matrices

<div align="center">

![Matrices](https://img.shields.io/badge/Operaciones-Matrices-00d4ff?style=for-the-badge&logo=matrix&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)

**Aplicación web para realizar operaciones de suma y multiplicación de matrices con interfaz visual interactiva, validación completa y tres versiones de implementación.**

*Seminario — IPF 2026*

---

</div>

## 📋 Índice

- [🎯 Descripción](#-descripción)
- [🚀 Instalación y Ejecución](#-instalación-y-ejecución)
- [🏗️ Estructura del Proyecto](#️-estructura-del-proyecto)
- [📊 Estructura de Datos](#-estructura-de-datos)
- [⚙️ Versión 1: Cliente (Local)](#️-versión-1-cliente-local)
- [🟢 Versión 2: Node.js (Express)](#-versión-2-nodejs-express)
- [🐍 Versión 3: Python (Flask)](#-versión-3-python-flask)
- [✅ Validaciones](#-validaciones)
- [🎨 Diseño Visual](#-diseño-visual)
- [📝 Operaciones Matemáticas](#-operaciones-matemáticas)

---

## 🎯 Descripción

Esta aplicación permite al usuario:

1. 📐 **Definir las dimensiones** (filas y columnas) de dos matrices A y B
2. ✏️ **Cargar los valores** numéricos en cada celda de las matrices mediante una interfaz visual
3. ✅ **Validar** que todos los datos estén cargados y sean numéricos antes de operar
4. ➕ **Sumar** las matrices (requiere mismas dimensiones)
5. ✖️ **Multiplicar** las matrices (requiere columnas de A = filas de B)
6. 📊 **Visualizar** la matriz resultado en pantalla

Se implementan **tres versiones**:

| Versión | Descripción | Cálculo se hace en... |
|---------|-------------|----------------------|
| 📍 **Cliente** | HTML + CSS + JavaScript puro | 🖥️ El navegador |
| 🟢 **Node.js** | Frontend + Backend Express | 🖧 El servidor Node.js |
| 🐍 **Python** | Frontend + Backend Flask | 🖧 El servidor Python |

---

## 🚀 Instalación y Ejecución

### 📋 Prerrequisitos generales

Antes de comenzar, asegúrate de tener instalado lo siguiente según la versión que desees ejecutar:

| Herramienta | Versión mínima | Necesaria para | Descarga |
|-------------|:--------------:|----------------|----------|
| 🌐 Navegador web moderno | — | Todas las versiones | Chrome, Firefox, Edge, etc. |
| 🟢 Node.js | 18+ | Versión Node.js | [nodejs.org](https://nodejs.org/) |
| 🐍 Python | 3.8+ | Versión Python | [python.org](https://www.python.org/) |
| 📦 Git *(opcional)* | — | Clonar el repositorio | [git-scm.com](https://git-scm.com/) |

### 📥 Paso 1: Obtener el proyecto

```bash
# Opción A: Clonar con Git
git clone https://github.com/tu-usuario/suma-y-multiplicacion-de-matrices.git
cd suma-y-multiplicacion-de-matrices

# Opción B: Descargar el ZIP desde GitHub y descomprimirlo
```

---

### ⚙️ Opción 1 — Versión Cliente (sin instalación)

> 💡 **No requiere instalar nada.** Solo necesitas un navegador web.

```
📁 cliente/
└── 📄 index.html    ← ¡Abrir este archivo!
```

**Pasos:**

1. Navega a la carpeta `cliente/`
2. Abre el archivo `index.html` con tu navegador:
   - **Doble clic** en el archivo, o
   - **Clic derecho** → *"Abrir con"* → Tu navegador preferido

✅ ¡Listo! La aplicación se ejecuta completamente en tu navegador.

---

### 🟢 Opción 2 — Versión Node.js (Express)

> 📦 Requiere **Node.js 18+** y **npm** instalados.

**Pasos:**

```bash
# 1️⃣ Navegar a la carpeta del servidor Node.js
cd node-server

# 2️⃣ Instalar las dependencias
npm install

# 3️⃣ Iniciar el servidor
npm start
```

**Dependencias que se instalarán:**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| `express` | ^4.21.0 | Framework web para Node.js |
| `cors` | ^2.8.5 | Middleware para habilitar CORS |

**Resultado esperado en la terminal:**

```
╔════════════════════════════════════════════╗
║  🧮 Servidor de Matrices - Node.js        ║
║  🌐 http://localhost:3000                 ║
║  📁 Sirviendo frontend desde /public       ║
╚════════════════════════════════════════════╝
```

4. 🌐 Abre tu navegador en **http://localhost:3000**

> ⏹️ Para detener el servidor, presiona `Ctrl + C` en la terminal.

---

### 🐍 Opción 3 — Versión Python (Flask)

> 🐍 Requiere **Python 3.8+** y **pip** instalados.

**Pasos:**

```bash
# 1️⃣ Navegar a la carpeta del servidor Python
cd python-server

# 2️⃣ (Recomendado) Crear un entorno virtual
python -m venv venv

# 3️⃣ Activar el entorno virtual
# En Windows (CMD):
venv\Scripts\activate
# En Windows (PowerShell):
venv\Scripts\Activate.ps1
# En Mac/Linux:
source venv/bin/activate

# 4️⃣ Instalar las dependencias
pip install -r requirements.txt

# 5️⃣ Iniciar el servidor
python server.py
```

**Dependencias que se instalarán:**

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| `flask` | 3.1.0 | Micro-framework web para Python |
| `flask-cors` | 5.0.1 | Extensión para habilitar CORS |

**Resultado esperado en la terminal:**

```
╔════════════════════════════════════════════╗
║  🧮 Servidor de Matrices - Python Flask    ║
║  🌐 http://localhost:5000                 ║
║  📁 Sirviendo frontend desde /templates    ║
╚════════════════════════════════════════════╝
```

4. 🌐 Abre tu navegador en **http://localhost:5000**

> ⏹️ Para detener el servidor, presiona `Ctrl + C` en la terminal.

---

## 🏗️ Estructura del Proyecto

```
📁 suma-y-multiplicación-de-matrices/
│
├── 📁 cliente/                         ← 📍 Versión 100% cliente
│   └── 📄 index.html                  ← HTML + CSS + JS autocontenido
│
├── 📁 node-server/                     ← 🟢 Versión Node.js
│   ├── 📄 package.json                ← Dependencias (express, cors)
│   ├── 📄 server.js                   ← Servidor Express con API
│   └── 📁 public/
│       └── 📄 index.html             ← Frontend servido por Express
│
├── 📁 python-server/                   ← 🐍 Versión Python
│   ├── 📄 requirements.txt           ← Dependencias (flask, flask-cors)
│   ├── 📄 server.py                  ← Servidor Flask con API
│   └── 📁 templates/
│       └── 📄 index.html             ← Frontend servido por Flask
│
└── 📄 README.md                       ← 📖 Este archivo
```

---

## 📊 Estructura de Datos

### 🔢 Representación de una Matriz

Las matrices se representan como **arrays bidimensionales** (listas de listas). Cada elemento del array principal es una **fila**, y cada fila es un array de **valores numéricos**.

#### Ejemplo: Matriz 2×3 (2 filas, 3 columnas)

| | Col 0 | Col 1 | Col 2 |
|---|:---:|:---:|:---:|
| **Fila 0** | 1 | 2 | 3 |
| **Fila 1** | 4 | 5 | 6 |

**En JavaScript (array 2D):**

```javascript
// Estructura: array de arrays
// Cada sub-array representa una fila
const matriz = [
    [1, 2, 3],    // ← Fila 0 (índice 0)
    [4, 5, 6]     // ← Fila 1 (índice 1)
];

// Acceso a un elemento: matriz[fila][columna]
// Ejemplo: matriz[1][2] = 6
```

**En Python (lista de listas):**

```python
# Estructura: lista de listas
# Cada sub-lista representa una fila
matriz = [
    [1, 2, 3],    # ← Fila 0 (índice 0)
    [4, 5, 6]     # ← Fila 1 (índice 1)
]

# Acceso a un elemento: matriz[fila][columna]
# Ejemplo: matriz[1][2] = 6
```

---

### 📤 Estructura de datos enviada al servidor (JSON)

Cuando se utiliza la versión cliente-servidor (Node.js o Python), los datos se envían como **JSON** al backend:

```json
{
    "matrizA": [
        [1, 2, 3],
        [4, 5, 6]
    ],
    "matrizB": [
        [7, 8, 9],
        [10, 11, 12]
    ]
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `matrizA` | `number[][]` | Primera matriz como array 2D de números |
| `matrizB` | `number[][]` | Segunda matriz como array 2D de números |

---

### 📥 Estructura de la respuesta del servidor (JSON)

```json
{
    "resultado": [
        [8, 10, 12],
        [14, 16, 18]
    ],
    "operacion": "suma",
    "dimensiones": "2×3"
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `resultado` | `number[][]` | Matriz resultado como array 2D |
| `operacion` | `string` | `"suma"` o `"multiplicacion"` |
| `dimensiones` | `string` | Dimensiones del resultado (ej: `"2×3"`) |

---

### 📐 Tabla de Acceso a Elementos

Para una matriz `M` de dimensiones **m × n**:

| Notación | Significado | Ejemplo (para M 3×4) |
|----------|-------------|----------------------|
| `M[i][j]` | Elemento en fila `i`, columna `j` | `M[1][2]` → fila 1, col 2 |
| `M.length` (JS) / `len(M)` (Py) | Cantidad de filas | `3` |
| `M[0].length` (JS) / `len(M[0])` (Py) | Cantidad de columnas | `4` |
| `M[0]` | Primera fila completa | `[a, b, c, d]` |
| `M[m-1]` | Última fila completa | `[x, y, z, w]` |

---

## ⚙️ Versión 1: Cliente (Local)

> 📍 Todo el procesamiento se realiza en el **navegador** del usuario con JavaScript puro.

### 📥 Instalación

**No requiere instalación**. Solo necesitas un navegador web moderno.

### 🚀 Ejecución

1. Navega a la carpeta `cliente/`
2. Abre el archivo `index.html` con tu navegador:
   - **Opción A:** Doble clic en el archivo
   - **Opción B:** Clic derecho → "Abrir con" → Navegador

```
📁 cliente/
└── 📄 index.html    ← ¡Abrir este archivo!
```

### 🔧 Tecnologías usadas

| Tecnología | Uso |
|------------|-----|
| 🌐 HTML5 | Estructura de la página |
| 🎨 CSS3 | Estilos visuales y animaciones |
| ⚡ JavaScript | Lógica de cálculo y validaciones |

---

## 🟢 Versión 2: Node.js (Express)

> 🖧 El frontend envía las matrices al servidor **Node.js** (Express), que calcula y devuelve el resultado.

### 📋 Prerrequisitos

- ✅ [Node.js](https://nodejs.org/) versión 18 o superior
- ✅ npm (se instala automáticamente con Node.js)

### 📥 Instalación

```bash
# 1️⃣ Navegar a la carpeta del servidor Node.js
cd node-server

# 2️⃣ Instalar las dependencias
npm install
```

### 📦 Dependencias instaladas

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| `express` | ^4.21.0 | 🌐 Framework web para crear el servidor HTTP |
| `cors` | ^2.8.5 | 🔓 Middleware para habilitar Cross-Origin Resource Sharing |

### 🚀 Ejecución

```bash
# Iniciar el servidor
npm start
```

El servidor se iniciará y mostrará:

```
╔════════════════════════════════════════════╗
║  🧮 Servidor de Matrices - Node.js        ║
║  🌐 http://localhost:3000                 ║
║  📁 Sirviendo frontend desde /public       ║
╚════════════════════════════════════════════╝
```

3. 🌐 Abre tu navegador en **http://localhost:3000**

### 🛣️ Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | 📄 Sirve el frontend (index.html) |
| `POST` | `/api/sumar` | ➕ Suma dos matrices |
| `POST` | `/api/multiplicar` | ✖️ Multiplica dos matrices |

---

## 🐍 Versión 3: Python (Flask)

> 🖧 El frontend envía las matrices al servidor **Python** (Flask), que calcula y devuelve el resultado.

### 📋 Prerrequisitos

- ✅ [Python](https://www.python.org/) versión 3.8 o superior
- ✅ pip (se instala automáticamente con Python)

### 📥 Instalación

```bash
# 1️⃣ Navegar a la carpeta del servidor Python
cd python-server

# 2️⃣ (Opcional pero recomendado) Crear un entorno virtual
python -m venv venv

# 3️⃣ Activar el entorno virtual
# En Windows:
venv\Scripts\activate
# En Mac/Linux:
# source venv/bin/activate

# 4️⃣ Instalar las dependencias
pip install -r requirements.txt
```

### 📦 Dependencias instaladas

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| `flask` | 3.1.0 | 🌐 Micro-framework web para Python |
| `flask-cors` | 5.0.1 | 🔓 Extensión para habilitar CORS en Flask |

### 🚀 Ejecución

```bash
# Iniciar el servidor
python server.py
```

El servidor se iniciará y mostrará:

```
╔════════════════════════════════════════════╗
║  🧮 Servidor de Matrices - Python Flask    ║
║  🌐 http://localhost:5000                 ║
║  📁 Sirviendo frontend desde /templates    ║
╚════════════════════════════════════════════╝
```

3. 🌐 Abre tu navegador en **http://localhost:5000**

### 🛣️ Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | 📄 Sirve el frontend (index.html) |
| `POST` | `/api/sumar` | ➕ Suma dos matrices |
| `POST` | `/api/multiplicar` | ✖️ Multiplica dos matrices |

---

## ✅ Validaciones

La aplicación realiza las siguientes validaciones antes de ejecutar cualquier operación:

| # | Validación | Momento | Mensaje de error |
|---|-----------|---------|-----------------|
| 1️⃣ | Dimensiones son números enteros positivos (1-10) | Al generar matrices | ⚠️ Las dimensiones deben ser números enteros mayores a 0 |
| 2️⃣ | Todos los campos están completos | Antes de operar | ❌ Todos los campos deben estar completos |
| 3️⃣ | Todos los valores son numéricos | Antes de operar | ❌ Todos los valores deben ser numéricos |
| 4️⃣ | Mismas dimensiones para suma | Al sumar | ❌ Para sumar, ambas matrices deben tener las mismas dimensiones |
| 5️⃣ | Columnas A = Filas B para multiplicación | Al multiplicar | ❌ Las columnas de A deben ser iguales a las filas de B |

---

## 🎨 Diseño Visual

La interfaz utiliza un diseño moderno con:

| Característica | Detalle |
|---------------|---------|
| 🌙 **Tema oscuro** | Gradiente de fondo (#0f0c29 → #302b63 → #24243e) |
| 🪟 **Glassmorphism** | Tarjetas con efecto de cristal (backdrop-filter: blur) |
| ✨ **Animaciones** | Fade-in, pop-in, shake en errores, transiciones suaves |
| 🎨 **Colores de acento** | Cian (#00d4ff), Rosa (#ff6ec7), Verde (#00ff88) |
| 📱 **Responsive** | Se adapta a dispositivos móviles y escritorio |
| 🔤 **Tipografía** | Inter (Google Fonts) — moderna y legible |

---

## 📝 Operaciones Matemáticas

### ➕ Suma de Matrices

Para sumar dos matrices **A** y **B**, ambas deben tener las **mismas dimensiones** (m × n).

**Fórmula:** `C[i][j] = A[i][j] + B[i][j]`

**Ejemplo:**

```
A = | 1  2 |    B = | 5  6 |    C = A + B = | 6   8 |
    | 3  4 |        | 7  8 |                | 10  12 |
```

### ✖️ Multiplicación de Matrices

Para multiplicar **A** (m × n) por **B** (n × p), las **columnas de A** deben ser iguales a las **filas de B**. El resultado es una matriz de dimensiones **m × p**.

**Fórmula:** `C[i][j] = Σ (A[i][k] × B[k][j])` para k = 0 .. n-1

**Ejemplo:**

```
A = | 1  2 |    B = | 5  6 |    C = A × B = | 1×5+2×7  1×6+2×8 | = | 19  22 |
    | 3  4 |        | 7  8 |                | 3×5+4×7  3×6+4×8 |   | 43  50 |
```

---

<div align="center">

**Hecho por Pereyra Roman, Ramiro Nicolás para el Seminario de Actualización IPF 2026**

🧮 *Calculadora de Matrices* ✨

</div>
