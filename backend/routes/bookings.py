from flask import Blueprint, jsonify, request
import random
import string
from database import get_db

bookings_bp = Blueprint('bookings', __name__)

def generate_booking_id():
    code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    return f"CLX-{code}"

@bookings_bp.route('', methods=['POST'])
def create_booking():
    data = request.get_json()

    required = ['patient_name', 'phone', 'hospital_id', 'date', 'time']
    for field in required:
        if not data.get(field):
            return jsonify({"status": "error", "message": f"{field} is required"}), 400

    booking_id = generate_booking_id()

    conn = get_db()
    try:
        conn.execute(
            "INSERT INTO bookings (booking_id, patient_name, phone, hospital_id, date, time) VALUES (?,?,?,?,?,?)",
            (booking_id, data['patient_name'], data['phone'], data['hospital_id'], data['date'], data['time'])
        )
        conn.commit()
    except Exception as e:
        conn.close()
        return jsonify({"status": "error", "message": str(e)}), 500

    conn.close()

    return jsonify({
        "status": "success",
        "message": "Booking Confirmed",
        "booking_id": booking_id
    }), 201

@bookings_bp.route('/<booking_id>', methods=['GET'])
def get_booking(booking_id):
    conn = get_db()
    booking = conn.execute(
        "SELECT b.*, h.name as hospital_name, h.city FROM bookings b JOIN hospitals h ON b.hospital_id = h.id WHERE b.booking_id = ?",
        (booking_id,)
    ).fetchone()
    conn.close()

    if not booking:
        return jsonify({"status": "error", "message": "Booking not found"}), 404

    return jsonify({"status": "success", "data": dict(booking)})
