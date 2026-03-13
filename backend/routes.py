from controllers.usuario_controller import registrar_usuario, login_usuario
from controllers.calculos_controller import calcular, historial_usuario


def register_routes(app):
    @app.route("/")
    def home():
        return {"mensaje": "API funcionando correctamente"}

    @app.route("/register", methods=["POST"])
    def register_route():
        return registrar_usuario()

    @app.route("/login", methods=["POST"])
    def login_route():
        return login_usuario()

    @app.route("/calcular", methods=["POST"])
    def calcular_route():
        return calcular()

    @app.route("/historial/<int:usuario_id>", methods=["GET"])
    def historial_route(usuario_id):
        return historial_usuario(usuario_id)