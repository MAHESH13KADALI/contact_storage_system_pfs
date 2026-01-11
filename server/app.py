from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app) # Enable CORS for React communication

# --- Database Setup ---
def init_db():
    conn = sqlite3.connect('contacts.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

init_db() # Run DB setup on start

# --- Routes ---

# 1. Get all contacts
@app.route('/api/contacts', methods=['GET'])
def get_contacts():
    conn = sqlite3.connect('contacts.db')
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM contacts')
    rows = cursor.fetchall()
    conn.close()
    
    # Convert list of tuples to list of dictionaries
    contacts = [{'id': row[0], 'name': row[1], 'email': row[2], 'phone': row[3]} for row in rows]
    return jsonify(contacts)

# 2. Add a contact
@app.route('/api/contacts', methods=['POST'])
def add_contact():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone')

    conn = sqlite3.connect('contacts.db')
    cursor = conn.cursor()
    cursor.execute('INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)', (name, email, phone))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return jsonify({'id': new_id, 'name': name, 'email': email, 'phone': phone}), 201

# 3. Delete a contact
@app.route('/api/contacts/<int:id>', methods=['DELETE'])
def delete_contact(id):
    conn = sqlite3.connect('contacts.db')
    cursor = conn.cursor()
    cursor.execute('DELETE FROM contacts WHERE id = ?', (id,))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Contact deleted'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)