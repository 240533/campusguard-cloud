import time
import os
import random
import requests

API_URL = os.getenv("API_URL", "http://backend:5000/api")
NOTIFY_URL = os.getenv("NOTIFY_URL", "http://alert-service:6001")

ZONE_BASE_SIGNAL = {
    "Main Gate":     90,
    "Library":       85,
    "Block-A":       75,
    "Labs":          78,
    "Parking Lot":   60,
    "Admin Block":   50,
    "Cafeteria":     80,
    "Sports Ground": 70,
}

def calculate_signal(guard):
    base = ZONE_BASE_SIGNAL.get(guard.get("zone", ""), 70)
    noise = random.uniform(-5, 5)
    incident_penalty = guard.get("incidents", 0) * 8
    signal = base + noise - incident_penalty
    return max(20, min(99, round(signal, 1)))

def analyze_guards():
    print("--- Security Scan Cycle Started ---")
    try:
        print(f"Checking guards at {API_URL}/guards...")
        response = requests.get(f"{API_URL}/guards", timeout=3)
        guards = response.json()
        print(f"Found {len(guards)} guards on duty.")

        for guard in guards:
            signal = calculate_signal(guard)
            print(f"Guard {guard['name']} | Zone: {guard['zone']} | Signal: {signal}%")

            if signal < 50 or guard.get("incidents", 0) > 1:
                print(f"!! ALERT: {guard['name']} needs attention (Signal: {signal}%) !!")

                requests.post(
                    f"{API_URL}/guards/{guard['id']}/status",
                    json={"status": "ALERT"},
                    timeout=3
                )

                requests.post(
                    f"{NOTIFY_URL}/notify",
                    json={
                        "guardName": guard["name"],
                        "zone": guard["zone"],
                        "signal": signal,
                        "message": f"Low signal ({signal}%) or multiple incidents detected"
                    },
                    timeout=3
                )
            else:
                if guard.get("status") == "ALERT" and signal > 65:
                    requests.post(
                        f"{API_URL}/guards/{guard['id']}/status",
                        json={"status": "PATROL"},
                        timeout=3
                    )

    except requests.exceptions.ConnectionError:
        print(f"Backend not reachable at {API_URL}. Retrying...")
    except Exception as e:
        print(f"Error during scan: {e}")

def main():
    print("CampusGuard Python Worker started.")
    print(f"API: {API_URL}")
    print(f"Alert Service: {NOTIFY_URL}")

    time.sleep(5)

    while True:
        analyze_guards()
        print("--- Scan complete. Sleeping 5s ---\n")
        time.sleep(5)

if __name__ == "__main__":
    main()
