from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from database import init_db
from routes.hospitals import hospitals_bp
from routes.bookings import bookings_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app)

    # Init Database
    init_db()

    # Register Blueprints
    app.register_blueprint(hospitals_bp, url_prefix='/api/hospitals')
    app.register_blueprint(bookings_bp, url_prefix='/api/bookings')

    @app.route('/')
    def home():
        return jsonify({
            "status": "success",
            "message": "Clinix-AI Backend is Running",
            "author": "Vasu Kumar"
        })

    @app.route('/api/health')
    def health():
        return jsonify({"status": "ok"})

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
