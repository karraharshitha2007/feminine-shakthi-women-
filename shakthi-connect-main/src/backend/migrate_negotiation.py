import sqlite3
import os

# Database path (Flask default is instance folder if using sqlite:///)
db_path = 'instance/shakthi_v6.db' 

if not os.path.exists(db_path):
    print(f"Database not found at {db_path}. Checking root...")
    db_path = 'shakthi_v6.db'

print(f"Migrating database: {db_path}")

try:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    try:
        cursor.execute("ALTER TABLE job_application ADD COLUMN proposed_amount INTEGER")
        print("Added column: proposed_amount")
    except sqlite3.OperationalError as e:
        if "duplicate column name" in str(e):
            print("Column proposed_amount already exists.")
        else:
            print(f"Error adding proposed_amount: {e}")

    conn.commit()
    conn.close()
    print("Migration complete!")

except Exception as e:
    print(f"Migration failed: {e}")
