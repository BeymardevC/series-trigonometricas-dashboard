from flask import request, jsonify
from database import get_connection
from series import seno_taylor, coseno_taylor, tangente_taylor
import math


def calcular():
    conn = None
    cursor = None

    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No se recibieron datos."}), 400

        if data.get("usuario_id") in [None, ""]:
            return jsonify({"error": "El campo usuario_id es obligatorio."}), 400

        if data.get("x") in [None, ""]:
            return jsonify({"error": "El campo x es obligatorio."}), 400

        if data.get("n") in [None, ""]:
            return jsonify({"error": "El campo n es obligatorio."}), 400

        if data.get("iteraciones") in [None, ""]:
            return jsonify({"error": "El campo iteraciones es obligatorio."}), 400

        if data.get("tipo") in [None, ""]:
            return jsonify({"error": "El campo tipo es obligatorio."}), 400

        usuario_id = int(data.get("usuario_id"))
        x = float(data.get("x"))
        n = int(data.get("n"))
        iteraciones = int(data.get("iteraciones"))
        tipo = str(data.get("tipo")).strip().lower()

        if n <= 0:
            return jsonify({"error": "El número n debe ser mayor a 0."}), 400

        if iteraciones <= 0:
            return jsonify({"error": "El número de iteraciones debe ser mayor a 0."}), 400

        if tipo == "seno":
            resultado = seno_taylor(x, iteraciones)
            valor_real = math.sin(x)

        elif tipo == "coseno":
            resultado = coseno_taylor(x, iteraciones)
            valor_real = math.cos(x)

        elif tipo == "tangente":
            resultado = tangente_taylor(x, iteraciones)
            valor_real = math.tan(x)

            if abs(valor_real) > 1e10:
                return jsonify({
                    "error": "La tangente no está definida o genera un valor demasiado grande para ese valor de x."
                }), 400

        else:
            return jsonify({
                "error": "Tipo de serie no válido. Use seno, coseno o tangente."
            }), 400

        error = abs(valor_real - resultado)

        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO calculos
            (usuario_id, tipo_serie, valor_x, terminos_n, iteraciones, resultado, valor_real, error)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id, fecha
        """, (usuario_id, tipo, x, n, iteraciones, resultado, valor_real, error))

        nuevo_calculo = cursor.fetchone()
        conn.commit()

        return jsonify({
            "mensaje": "Cálculo guardado correctamente.",
            "calculo": {
                "id": nuevo_calculo[0],
                "fecha": str(nuevo_calculo[1]),
                "tipo": tipo,
                "x": x,
                "n": n,
                "iteraciones": iteraciones,
                "resultado": resultado,
                "real": valor_real,
                "error": error
            }
        }), 201

    except ValueError:
        return jsonify({
            "error": "Verifique los datos enviados. usuario_id, n e iteraciones deben ser enteros; x debe ser numérico."
        }), 400

    except ZeroDivisionError:
        return jsonify({
            "error": "No se puede calcular la tangente para ese valor."
        }), 400

    except Exception as e:
        return jsonify({"error": f"Error interno: {str(e)}"}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


def historial_usuario(usuario_id):
    conn = None
    cursor = None

    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT id, tipo_serie, valor_x, terminos_n, iteraciones, resultado, valor_real, error, fecha
            FROM calculos
            WHERE usuario_id = %s
            ORDER BY fecha DESC
        """, (usuario_id,))

        filas = cursor.fetchall()

        historial = []
        for fila in filas:
            historial.append({
                "id": fila[0],
                "tipo": fila[1],
                "x": fila[2],
                "n": fila[3],
                "iteraciones": fila[4],
                "resultado": fila[5],
                "real": fila[6],
                "error": fila[7],
                "fecha": str(fila[8])
            })

        return jsonify(historial), 200

    except Exception as e:
        return jsonify({"error": f"Error al obtener historial: {str(e)}"}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()