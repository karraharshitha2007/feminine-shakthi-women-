import requests
import json

def test_post_job():
    url = 'http://localhost:5000/api/jobs'
    headers = {'Content-Type': 'application/json'}
    payload = {
        "title": "Test Job",
        "category": "Data Entry",
        "description": "Test Description",
        "amount": {"min": 100, "max": 200},
        "location": "Test Loc",
        "deliveryType": "online",
        "urgency": "flexible",
        "customerName": "Test User",
        "creatorId": "test-user-id",
        "latitude": 17.4,
        "longitude": 78.4,
        "confidentialAddress": "Secret"
    }
    
    try:
        response = requests.post(url, headers=headers, json=payload)
        print(f"Status Code: {response.status_code}")
        print("Response Body:")
        print(response.text)
    except Exception as e:
        print(f"Request failed: {e}")

if __name__ == "__main__":
    test_post_job()
