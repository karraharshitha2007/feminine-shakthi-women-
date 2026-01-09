import sqlite3

def check_schema():
    conn = sqlite3.connect('instance/shakthi_v6.db')
    cursor = conn.cursor()
    
    cursor.execute("PRAGMA table_info(job)")
    columns = cursor.fetchall()
    
    existing_cols = [col[1] for col in columns]
    expected_cols = [
        'id', 'title', 'description', 'category', 'min_amount', 'max_amount',
        'location', 'deliveryType', 'urgency', 'customerName', 'customerRating',
        'postedAt', 'status', 'paymentMode', 'worker_id', 'creator_id',
        'latitude', 'longitude', 'confidential_address', 'deadline'
    ]
    
    print(f"Existing columns: {existing_cols}")
    
    missing = [col for col in expected_cols if col not in existing_cols]
    if missing:
        print(f"MISSING COLUMNS: {missing}")
    else:
        print("All expected columns FOUND.")

    conn.close()

if __name__ == "__main__":
    check_schema()
