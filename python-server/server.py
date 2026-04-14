"""
=============================================
SERVIDOR PYTHON (FLASK) — SUMA Y MULTIPLICACIÓN DE MATRICES
=============================================

Este servidor utiliza Flask para:
1. Servir el frontend (template HTML desde /templates)
2. Exponer endpoints API para realizar operaciones con matrices:
   - POST /api/sumar         → Suma de dos matrices
   - POST /api/multiplicar   → Multiplicación de dos matrices

Las matrices se reciben como arrays bidimensionales en formato JSON.
Estructura esperada del body:
{
    "matrizA": [[1, 2], [3, 4]],
    "matrizB": [[5, 6], [7, 8]]
}

Para ejecutar:
    pip install -r requirements.txt
    python server.py
"""

# =============================================
# IMPORTACIÓN DE DEPENDENCIAS
# =============================================
from flask import Flask, render_template, request, jsonify  # Framework web
from flask_cors import CORS  # Soporte para CORS (Cross-Origin Resource Sharing)

# =============================================
# CONFIGURACIÓN DE LA APLICACIÓN FLASK
# =============================================
app = Flask(__name__)  # Crear la instancia de la aplicación Flask
CORS(app)              # Habilitar CORS para todas las rutas

# Puerto en el que escuchará el servidor
PORT = 5000


# =============================================
# FUNCIONES DE OPERACIONES CON MATRICES
# =============================================

def validar_matriz(matriz, nombre):
    """
    Valida que una matriz sea una lista 2D con valores numéricos.
    
    Validaciones realizadas:
    1. Debe ser una lista
    2. Debe tener al menos una fila
    3. Cada fila debe ser una lista
    4. Cada fila debe tener al menos un elemento
    5. Todas las filas deben tener la misma cantidad de columnas
    6. Todos los valores deben ser numéricos (int o float)
    
    Estructura de datos:
    - Entrada: lista de listas → [[n, n, ...], [n, n, ...], ...]
    
    Parámetros:
        matriz: dato a validar
        nombre (str): nombre de la matriz para mensajes de error
    
    Retorna:
        tuple: (es_valida: bool, mensaje_error: str o None)
    """
    # Verificar que sea una lista
    if not isinstance(matriz, list):
        return False, f"{nombre} debe ser una lista."

    # Verificar que tenga al menos una fila
    if len(matriz) == 0:
        return False, f"{nombre} no puede estar vacía."

    # Obtener la cantidad esperada de columnas (de la primera fila)
    cols = len(matriz[0])

    # Recorrer cada fila para validar
    for i, fila in enumerate(matriz):
        # Verificar que la fila sea una lista
        if not isinstance(fila, list):
            return False, f"{nombre}: la fila {i} no es una lista."
        
        # Verificar que la fila tenga elementos
        if len(fila) == 0:
            return False, f"{nombre}: la fila {i} está vacía."
        
        # Verificar que todas las filas tengan la misma cantidad de columnas
        if len(fila) != cols:
            return False, f"{nombre}: las filas tienen distinta cantidad de columnas."
        
        # Verificar que todos los valores sean numéricos
        for j, valor in enumerate(fila):
            if not isinstance(valor, (int, float)):
                return False, f"{nombre}[{i}][{j}] no es un número válido."

    return True, None


def sumar_matrices(A, B):
    """
    Realiza la suma de dos matrices elemento a elemento.
    
    Requisito: Ambas matrices deben tener las mismas dimensiones.
    Fórmula: C[i][j] = A[i][j] + B[i][j]
    
    Estructura de datos:
    - Entrada A: lista 2D de números [[n, n, ...], [n, n, ...], ...]
    - Entrada B: lista 2D de números [[n, n, ...], [n, n, ...], ...]
    - Salida:    lista 2D de números [[n, n, ...], [n, n, ...], ...]
    
    Parámetros:
        A (list[list[float]]): Primera matriz (m × n)
        B (list[list[float]]): Segunda matriz (m × n)
    
    Retorna:
        list[list[float]]: Matriz resultado (m × n)
    """
    filas = len(A)       # Cantidad de filas
    cols = len(A[0])     # Cantidad de columnas
    resultado = []       # Matriz resultado vacía

    # Recorrer cada fila
    for i in range(filas):
        fila = []        # Lista para la fila actual
        # Recorrer cada columna
        for j in range(cols):
            # Sumar el elemento de A con el correspondiente de B
            fila.append(A[i][j] + B[i][j])
        # Agregar la fila al resultado
        resultado.append(fila)

    return resultado


def multiplicar_matrices(A, B):
    """
    Realiza la multiplicación de dos matrices usando el algoritmo estándar.
    
    Requisito: Columnas de A deben ser iguales a Filas de B.
    Resultado: Matriz de dimensiones (filas de A) × (columnas de B)
    Fórmula: C[i][j] = Σ (A[i][k] × B[k][j]) para k = 0..n-1
    
    Estructura de datos:
    - Entrada A: lista 2D (m × n) → [[a00, a01, ...], [a10, a11, ...], ...]
    - Entrada B: lista 2D (n × p) → [[b00, b01, ...], [b10, b11, ...], ...]
    - Salida:    lista 2D (m × p) → [[c00, c01, ...], [c10, c11, ...], ...]
    
    Parámetros:
        A (list[list[float]]): Primera matriz (m × n)
        B (list[list[float]]): Segunda matriz (n × p)
    
    Retorna:
        list[list[float]]: Matriz resultado (m × p)
    """
    filas_A = len(A)       # m: cantidad de filas de A
    cols_A = len(A[0])     # n: cantidad de columnas de A (y filas de B)
    cols_B = len(B[0])     # p: cantidad de columnas de B
    resultado = []         # Matriz resultado vacía

    # Recorrer cada fila de A
    for i in range(filas_A):
        fila = []
        # Recorrer cada columna de B
        for j in range(cols_B):
            suma = 0
            # Calcular el producto punto de la fila i de A con la columna j de B
            for k in range(cols_A):
                suma += A[i][k] * B[k][j]
            fila.append(suma)
        resultado.append(fila)

    return resultado


# =============================================
# RUTAS DEL SERVIDOR
# =============================================

@app.route('/')
def index():
    """
    GET /
    ------
    Sirve la página principal del frontend.
    Flask busca el archivo index.html dentro de la carpeta 'templates/'.
    """
    return render_template('index.html')


@app.route('/api/sumar', methods=['POST'])
def api_sumar():
    """
    POST /api/sumar
    ----------------
    Recibe dos matrices en el body JSON y devuelve la suma.
    
    Body esperado (JSON):
    {
        "matrizA": [[1, 2], [3, 4]],
        "matrizB": [[5, 6], [7, 8]]
    }
    
    Respuesta exitosa (200):
    {
        "resultado": [[6, 8], [10, 12]],
        "operacion": "suma",
        "dimensiones": "2×2"
    }
    
    Respuesta de error (400):
    {
        "error": "Descripción del error"
    }
    """
    print('📥 Petición recibida: POST /api/sumar')

    # Obtener los datos JSON del body
    datos = request.get_json()

    # Verificar que el body contenga las matrices
    if not datos or 'matrizA' not in datos or 'matrizB' not in datos:
        return jsonify({'error': 'Se requieren matrizA y matrizB en el body.'}), 400

    matriz_A = datos['matrizA']
    matriz_B = datos['matrizB']

    # Validar la estructura de cada matriz
    valida_A, error_A = validar_matriz(matriz_A, 'matrizA')
    if not valida_A:
        return jsonify({'error': error_A}), 400

    valida_B, error_B = validar_matriz(matriz_B, 'matrizB')
    if not valida_B:
        return jsonify({'error': error_B}), 400

    # Verificar que las dimensiones sean iguales para la suma
    if len(matriz_A) != len(matriz_B) or len(matriz_A[0]) != len(matriz_B[0]):
        return jsonify({
            'error': f'Para sumar, ambas matrices deben tener las mismas dimensiones. '
                     f'Matriz A: {len(matriz_A)}×{len(matriz_A[0])}, '
                     f'Matriz B: {len(matriz_B)}×{len(matriz_B[0])}'
        }), 400

    # Realizar la suma
    resultado = sumar_matrices(matriz_A, matriz_B)

    print('✅ Suma realizada correctamente')

    # Devolver el resultado como JSON
    return jsonify({
        'resultado': resultado,
        'operacion': 'suma',
        'dimensiones': f'{len(resultado)}×{len(resultado[0])}'
    })


@app.route('/api/multiplicar', methods=['POST'])
def api_multiplicar():
    """
    POST /api/multiplicar
    ----------------------
    Recibe dos matrices en el body JSON y devuelve la multiplicación.
    
    Body esperado (JSON):
    {
        "matrizA": [[1, 2, 3], [4, 5, 6]],
        "matrizB": [[7, 8], [9, 10], [11, 12]]
    }
    
    Respuesta exitosa (200):
    {
        "resultado": [[58, 64], [139, 154]],
        "operacion": "multiplicacion",
        "dimensiones": "2×2"
    }
    
    Respuesta de error (400):
    {
        "error": "Descripción del error"
    }
    """
    print('📥 Petición recibida: POST /api/multiplicar')

    # Obtener los datos JSON del body
    datos = request.get_json()

    # Verificar que el body contenga las matrices
    if not datos or 'matrizA' not in datos or 'matrizB' not in datos:
        return jsonify({'error': 'Se requieren matrizA y matrizB en el body.'}), 400

    matriz_A = datos['matrizA']
    matriz_B = datos['matrizB']

    # Validar la estructura de cada matriz
    valida_A, error_A = validar_matriz(matriz_A, 'matrizA')
    if not valida_A:
        return jsonify({'error': error_A}), 400

    valida_B, error_B = validar_matriz(matriz_B, 'matrizB')
    if not valida_B:
        return jsonify({'error': error_B}), 400

    # Verificar que las columnas de A sean iguales a las filas de B
    if len(matriz_A[0]) != len(matriz_B):
        return jsonify({
            'error': f'Para multiplicar, las columnas de A deben ser iguales a las filas de B. '
                     f'Columnas de A: {len(matriz_A[0])}, Filas de B: {len(matriz_B)}'
        }), 400

    # Realizar la multiplicación
    resultado = multiplicar_matrices(matriz_A, matriz_B)

    print('✅ Multiplicación realizada correctamente')

    # Devolver el resultado como JSON
    return jsonify({
        'resultado': resultado,
        'operacion': 'multiplicacion',
        'dimensiones': f'{len(resultado)}×{len(resultado[0])}'
    })


# =============================================
# PUNTO DE ENTRADA — INICIAR EL SERVIDOR
# =============================================
if __name__ == '__main__':
    print('=============================================')
    print('  Servidor de Matrices - Python Flask        ')
    print(f'  http://localhost:{PORT}                    ')
    print('  Sirviendo frontend desde /templates        ')
    print('=============================================')
    
    # Iniciar el servidor Flask en modo debug
    # debug=True permite recargar automáticamente al modificar el código
    app.run(host='0.0.0.0', port=PORT, debug=True)
