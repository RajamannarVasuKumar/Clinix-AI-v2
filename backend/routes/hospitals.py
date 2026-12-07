from flask import Blueprint, jsonify, request
from database import get_db

hospitals_bp = Blueprint('hospitals', __name__)

@hospitals_bp.route('', methods=['GET'])
def get_hospitals():
    city = request.args.get('city')
    search = request.args.get('search')

    conn = get_db()
    query = "SELECT * FROM hospitals WHERE 1=1"
    params = []

    if city:
        query += " AND city = ?"
        params.append(city)

    if search:
        query += " AND (name LIKE ? OR specialty LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%"])

    hospitals = conn.execute(query, params).fetchall()
    conn.close()

    return jsonify({
        "status": "success",
        "count": len(hospitals),
        "data": [dict(h) for h in hospitals]
    })

@hospitals_bp.route('/<int:hospital_id>', methods=['GET'])
def get_hospital(hospital_id):
    conn = get_db()
    hospital = conn.execute("SELECT * FROM hospitals WHERE id = ?", (hospital_id,)).fetchone()
    conn.close()

    if not hospital:
        return jsonify({"status": "error", "message": "Hospital not found"}), 404

    return jsonify({"status": "success", "data": dict(hospital)})
