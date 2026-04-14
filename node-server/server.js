/**
 * =============================================
 * SERVIDOR NODE.JS — SUMA Y MULTIPLICACIÓN DE MATRICES
 * =============================================
 * 
 * Este servidor utiliza Express para:
 * 1. Servir el frontend (archivos estáticos desde /public)
 * 2. Exponer endpoints API para realizar operaciones con matrices:
 *    - POST /api/sumar         → Suma de dos matrices
 *    - POST /api/multiplicar   → Multiplicación de dos matrices
 * 
 * Las matrices se reciben como arrays bidimensionales en formato JSON.
 * Estructura esperada del body:
 * {
 *   "matrizA": [[1, 2], [3, 4]],
 *   "matrizB": [[5, 6], [7, 8]]
 * }
 */

// =============================================
// IMPORTACIÓN DE DEPENDENCIAS
// =============================================
const express = require('express');  // Framework web para Node.js
const cors = require('cors');        // Middleware para habilitar CORS
const path = require('path');        // Utilidad para manejar rutas de archivos

// =============================================
// CONFIGURACIÓN DEL SERVIDOR
// =============================================
const app = express();               // Crear la aplicación Express
const PORT = 3000;                   // Puerto en el que escuchará el servidor

// =============================================
// MIDDLEWARES
// =============================================

// Habilitar CORS para permitir peticiones desde cualquier origen
app.use(cors());

// Parsear el body de las peticiones como JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'public'
// Esto permite que el frontend (index.html, CSS, JS) sea accesible
app.use(express.static(path.join(__dirname, 'public')));

// =============================================
// FUNCIONES DE OPERACIONES CON MATRICES
// =============================================

/**
 * sumarMatrices(A, B)
 * --------------------
 * Realiza la suma de dos matrices elemento a elemento.
 * 
 * Requisito: Ambas matrices deben tener las mismas dimensiones.
 * Fórmula: C[i][j] = A[i][j] + B[i][j]
 * 
 * Estructura de datos:
 * - Entrada A: Array 2D de números [[n, n, ...], [n, n, ...], ...]
 * - Entrada B: Array 2D de números [[n, n, ...], [n, n, ...], ...]
 * - Salida:    Array 2D de números [[n, n, ...], [n, n, ...], ...]
 * 
 * @param {number[][]} A - Primera matriz (m × n)
 * @param {number[][]} B - Segunda matriz (m × n)
 * @returns {number[][]} Matriz resultado (m × n)
 */
function sumarMatrices(A, B) {
    const filas = A.length;       // Cantidad de filas
    const cols = A[0].length;     // Cantidad de columnas
    const resultado = [];         // Matriz resultado vacía

    // Recorrer cada fila
    for (let i = 0; i < filas; i++) {
        const fila = [];          // Array para la fila actual
        // Recorrer cada columna
        for (let j = 0; j < cols; j++) {
            // Sumar el elemento de A con el correspondiente de B
            fila.push(A[i][j] + B[i][j]);
        }
        // Agregar la fila completada al resultado
        resultado.push(fila);
    }

    return resultado;
}

/**
 * multiplicarMatrices(A, B)
 * --------------------------
 * Realiza la multiplicación de dos matrices usando el algoritmo estándar.
 * 
 * Requisito: Columnas de A deben ser iguales a Filas de B.
 * Resultado: Matriz de dimensiones (filas de A) × (columnas de B)
 * Fórmula: C[i][j] = Σ (A[i][k] × B[k][j]) para k = 0..n-1
 * 
 * Estructura de datos:
 * - Entrada A: Array 2D (m × n) → [[a00, a01, ...], [a10, a11, ...], ...]
 * - Entrada B: Array 2D (n × p) → [[b00, b01, ...], [b10, b11, ...], ...]
 * - Salida:    Array 2D (m × p) → [[c00, c01, ...], [c10, c11, ...], ...]
 * 
 * @param {number[][]} A - Primera matriz (m × n)
 * @param {number[][]} B - Segunda matriz (n × p)
 * @returns {number[][]} Matriz resultado (m × p)
 */
function multiplicarMatrices(A, B) {
    const filasA = A.length;      // m: cantidad de filas de A
    const colsA = A[0].length;    // n: cantidad de columnas de A (y filas de B)
    const colsB = B[0].length;    // p: cantidad de columnas de B
    const resultado = [];         // Matriz resultado vacía

    // Recorrer cada fila de A
    for (let i = 0; i < filasA; i++) {
        const fila = [];
        // Recorrer cada columna de B
        for (let j = 0; j < colsB; j++) {
            let suma = 0;
            // Calcular el producto punto de la fila i de A con la columna j de B
            for (let k = 0; k < colsA; k++) {
                suma += A[i][k] * B[k][j];
            }
            fila.push(suma);
        }
        resultado.push(fila);
    }

    return resultado;
}

/**
 * validarMatriz(matriz, nombre)
 * ------------------------------
 * Valida que una matriz sea un array 2D con valores numéricos.
 * 
 * Validaciones realizadas:
 * 1. Debe ser un array
 * 2. Debe tener al menos una fila
 * 3. Cada fila debe ser un array
 * 4. Cada fila debe tener al menos un elemento
 * 5. Todas las filas deben tener la misma cantidad de columnas
 * 6. Todos los valores deben ser numéricos (no NaN)
 * 
 * @param {any} matriz - El dato a validar
 * @param {string} nombre - Nombre de la matriz para mensajes de error
 * @returns {{ valida: boolean, error?: string }}
 */
function validarMatriz(matriz, nombre) {
    // Verificar que sea un array
    if (!Array.isArray(matriz)) {
        return { valida: false, error: `${nombre} debe ser un array.` };
    }

    // Verificar que tenga al menos una fila
    if (matriz.length === 0) {
        return { valida: false, error: `${nombre} no puede estar vacía.` };
    }

    const cols = matriz[0].length; // Cantidad esperada de columnas

    // Recorrer cada fila para validar
    for (let i = 0; i < matriz.length; i++) {
        // Verificar que la fila sea un array
        if (!Array.isArray(matriz[i])) {
            return { valida: false, error: `${nombre}: la fila ${i} no es un array.` };
        }
        // Verificar que la fila tenga elementos
        if (matriz[i].length === 0) {
            return { valida: false, error: `${nombre}: la fila ${i} está vacía.` };
        }
        // Verificar que todas las filas tengan la misma cantidad de columnas
        if (matriz[i].length !== cols) {
            return { valida: false, error: `${nombre}: las filas tienen distinta cantidad de columnas.` };
        }
        // Verificar que todos los valores sean numéricos
        for (let j = 0; j < matriz[i].length; j++) {
            if (typeof matriz[i][j] !== 'number' || isNaN(matriz[i][j])) {
                return { valida: false, error: `${nombre}[${i}][${j}] no es un número válido.` };
            }
        }
    }

    return { valida: true };
}

// =============================================
// RUTAS API
// =============================================

/**
 * POST /api/sumar
 * ----------------
 * Recibe dos matrices en el body y devuelve la suma.
 * 
 * Body esperado (JSON):
 * {
 *   "matrizA": [[1, 2], [3, 4]],
 *   "matrizB": [[5, 6], [7, 8]]
 * }
 * 
 * Respuesta exitosa (200):
 * {
 *   "resultado": [[6, 8], [10, 12]],
 *   "operacion": "suma",
 *   "dimensiones": "2×2"
 * }
 * 
 * Respuesta de error (400):
 * {
 *   "error": "Descripción del error"
 * }
 */
app.post('/api/sumar', (req, res) => {
    console.log('📥 Petición recibida: POST /api/sumar');

    const { matrizA, matrizB } = req.body;

    // Validar que ambas matrices estén presentes
    if (!matrizA || !matrizB) {
        return res.status(400).json({ error: 'Se requieren matrizA y matrizB en el body.' });
    }

    // Validar la estructura de cada matriz
    const validA = validarMatriz(matrizA, 'matrizA');
    if (!validA.valida) {
        return res.status(400).json({ error: validA.error });
    }

    const validB = validarMatriz(matrizB, 'matrizB');
    if (!validB.valida) {
        return res.status(400).json({ error: validB.error });
    }

    // Verificar que las dimensiones sean iguales para la suma
    if (matrizA.length !== matrizB.length || matrizA[0].length !== matrizB[0].length) {
        return res.status(400).json({
            error: `Para sumar, ambas matrices deben tener las mismas dimensiones. ` +
                   `Matriz A: ${matrizA.length}×${matrizA[0].length}, ` +
                   `Matriz B: ${matrizB.length}×${matrizB[0].length}`
        });
    }

    // Realizar la suma
    const resultado = sumarMatrices(matrizA, matrizB);

    console.log('✅ Suma realizada correctamente');

    // Devolver el resultado
    res.json({
        resultado,
        operacion: 'suma',
        dimensiones: `${resultado.length}×${resultado[0].length}`
    });
});

/**
 * POST /api/multiplicar
 * ----------------------
 * Recibe dos matrices en el body y devuelve la multiplicación.
 * 
 * Body esperado (JSON):
 * {
 *   "matrizA": [[1, 2, 3], [4, 5, 6]],
 *   "matrizB": [[7, 8], [9, 10], [11, 12]]
 * }
 * 
 * Respuesta exitosa (200):
 * {
 *   "resultado": [[58, 64], [139, 154]],
 *   "operacion": "multiplicacion",
 *   "dimensiones": "2×2"
 * }
 * 
 * Respuesta de error (400):
 * {
 *   "error": "Descripción del error"
 * }
 */
app.post('/api/multiplicar', (req, res) => {
    console.log('📥 Petición recibida: POST /api/multiplicar');

    const { matrizA, matrizB } = req.body;

    // Validar que ambas matrices estén presentes
    if (!matrizA || !matrizB) {
        return res.status(400).json({ error: 'Se requieren matrizA y matrizB en el body.' });
    }

    // Validar la estructura de cada matriz
    const validA = validarMatriz(matrizA, 'matrizA');
    if (!validA.valida) {
        return res.status(400).json({ error: validA.error });
    }

    const validB = validarMatriz(matrizB, 'matrizB');
    if (!validB.valida) {
        return res.status(400).json({ error: validB.error });
    }

    // Verificar que las columnas de A sean iguales a las filas de B
    if (matrizA[0].length !== matrizB.length) {
        return res.status(400).json({
            error: `Para multiplicar, las columnas de A deben ser iguales a las filas de B. ` +
                   `Columnas de A: ${matrizA[0].length}, Filas de B: ${matrizB.length}`
        });
    }

    // Realizar la multiplicación
    const resultado = multiplicarMatrices(matrizA, matrizB);

    console.log('✅ Multiplicación realizada correctamente');

    // Devolver el resultado
    res.json({
        resultado,
        operacion: 'multiplicacion',
        dimensiones: `${resultado.length}×${resultado[0].length}`
    });
});

// =============================================
// INICIAR EL SERVIDOR
// =============================================
app.listen(PORT, () => {
    console.log('╔════════════════════════════════════════════╗');
    console.log('║  🧮 Servidor de Matrices - Node.js        ║');
    console.log(`║  🌐 http://localhost:${PORT}                 ║`);
    console.log('║  📁 Sirviendo frontend desde /public       ║');
    console.log('╚════════════════════════════════════════════╝');
});
