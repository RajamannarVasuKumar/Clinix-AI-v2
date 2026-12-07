import sqlite3
from config import Config

def get_db():
    conn = sqlite3.connect(Config.DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()

    # Hospitals Table
    cur.execute('''
        CREATE TABLE IF NOT EXISTS hospitals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            city TEXT NOT NULL,
            specialty TEXT NOT NULL,
            rating REAL DEFAULT 4.5,
            image TEXT
        )
    ''')

    # Bookings Table
    cur.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id TEXT UNIQUE NOT NULL,
            patient_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            hospital_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            status TEXT DEFAULT 'Confirmed',
            FOREIGN KEY (hospital_id) REFERENCES hospitals (id)
        )
    ''')

    # Sample Hospitals - Only if empty
    cur.execute("SELECT COUNT(*) FROM hospitals")
    if cur.fetchone()[0] == 0:
        hospitals = [
            ('Apollo Hospitals', 'Guntur', 'General', 4.8, ''),
            ('Manipal Hospitals', 'Vijayawada', 'Cardiology', 4.7, ''),
            ('KIMS Hospitals', 'Hyderabad', 'Neurology', 4.6, ''),
            ('Rainbow Children Hospital', 'Guntur', 'Pediatrics', 4.9, ''),
        ]
        cur.executemany("INSERT INTO hospitals (name, city, specialty, rating, image) VALUES (?,?,?,?,?)", hospitals)

    conn.commit()
    conn.close()
