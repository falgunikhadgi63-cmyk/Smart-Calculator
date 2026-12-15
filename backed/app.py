from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

DATABASE = "calculator.db"


# Create Database
def create_database():
    conn = sqlite3.connect(DATABASE)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            expression TEXT NOT NULL,
            result TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


# Home Route
@app.route("/")
def home():
    return "Smart Calculator Backend is Running!"


# Save Calculation History
@app.route("/history", methods=["POST"])
def save_history():
    data = request.get_json()

    expression = data.get("expression")
    result = data.get("result")

    if expression is None or result is None:
        return jsonify({"error": "Missing data"}), 400

    conn = sqlite3.connect(DATABASE)

    conn.execute(
        "INSERT INTO history (expression, result) VALUES (?, ?)",
        (str(expression), str(result))
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "History saved successfully"})


# Get Calculation History
@app.route("/history", methods=["GET"])
def get_history():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        "SELECT * FROM history ORDER BY id DESC"
    ).fetchall()

    history = [dict(row) for row in rows]

    conn.close()

    return jsonify(history)


# Delete History
@app.route("/history", methods=["DELETE"])
def delete_history():
    conn = sqlite3.connect(DATABASE)

    conn.execute("DELETE FROM history")

    conn.commit()
    conn.close()

    return jsonify({"message": "History deleted successfully"})


if __name__ == "__main__":
    create_database()
    app.run(debug=True)