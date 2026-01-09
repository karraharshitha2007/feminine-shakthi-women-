import sqlite3

def migrate():
    conn = sqlite3.connect('instance/shakthi_v6.db')
    cursor = conn.cursor()
    
    try:
        cursor.execute("ALTER TABLE job ADD COLUMN deadline TEXT")
        print("Successfully added 'deadline' column to 'job' table.")
    except sqlite3.OperationalError as e:
        print(f"Error (column might already exist): {e}")
        
    conn.commit()
    conn.close()

if __name__ == "__main__":
    migrate()
