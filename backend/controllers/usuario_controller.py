from flask import request, jsonify
from database import get_connection
from werkzeug.security import generate_password_hash, check_password_hash

def registrar_usuario():
    data = request.json

    nombre = data.get("nombre", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()

    if not nombre or not email or not password:
        return jsonify({"error": "Todos los campos son obligatorios."}), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM usuarios WHERE email = %s", (email,))
    existe = cursor.fetchone()

    if existe:
        cursor.close()
        conn.close()
        return jsonify({"error": "El correo ya está registrado."}), 400

    password_hash = generate_password_hash(password)

    cursor.execute("""
        INSERT INTO usuarios (nombre, email, password)
        VALUES (%s, %s, %s)
        RETURNING id, nombre, email
    """, (nombre, email, password_hash))

    nuevo_usuario = cursor.fetchone()
    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "mensaje": "Usuario registrado correctamente.",
        "usuario": {
            "id": nuevo_usuario[0],
            "nombre": nuevo_usuario[1],
            "email": nuevo_usuario[2]
        }
    }), 201


def login_usuario():
    data = request.json

    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()

    if not email or not password:
        return jsonify({"error": "Email y contraseña son obligatorios."}), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, nombre, email, password
        FROM usuarios
        WHERE email = %s
    """, (email,))

    usuario = cursor.fetchone()

    cursor.close()
    conn.close()

    if not usuario:
        return jsonify({"error": "Usuario no encontrado."}), 404

    user_id, nombre, correo, password_hash = usuario

    if not check_password_hash(password_hash, password):
        return jsonify({"error": "Contraseña incorrecta."}), 401

    return jsonify({
        "mensaje": "Login correcto.",
        "usuario": {
            "id": user_id,
            "nombre": nombre,
            "email": correo
        }
    }), 200