from flask import Flask
from flask_cors import CORS
from routes import register_routes

app = Flask(__name__)

# Permite que el frontend se conecte al backend
CORS(app)

# Registrar rutas
register_routes(app)

if __name__ == "__main__":
    # 0.0.0.0 permite acceder desde otros dispositivos en la misma red
    app.run(host="0.0.0.0", port=5000, debug=True)