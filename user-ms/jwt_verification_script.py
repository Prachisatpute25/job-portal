import urllib.request
import urllib.error
import urllib.parse
import json
import sys

BASE_URL = "http://localhost:5454"
HEADERS = {"Content-Type": "application/json"}

# Use a unique email for each run or handle existing user
import time
timestamp = int(time.time())
USER_EMAIL = f"jwt.script.tester.{timestamp}@example.com"
USER_DATA = {
    "fullName": "Script Tester",
    "emailId": USER_EMAIL,
    "password": "password123",
    "role": "ROLE_EMPLOYEE"
}
LOGIN_DATA = {
    "email": USER_EMAIL,
    "password": "password123"
}

def print_result(step_name, success, message=""):
    status = "PASS" if success else "FAIL"
    color = "\033[92m" if success else "\033[91m"
    reset = "\033[0m"
    print(f"[{color}{status}{reset}] {step_name}: {message}")

def make_request(method, endpoint, data=None, token=None):
    url = f"{BASE_URL}{endpoint}"
    req_headers = HEADERS.copy()
    if token:
        req_headers["Authorization"] = f"Bearer {token}"
    
    encoded_data = None
    if data:
        encoded_data = json.dumps(data).encode("utf-8")
    
    req = urllib.request.Request(url, data=encoded_data, headers=req_headers, method=method)
    try:
        with urllib.request.urlopen(req) as response:
            return response.status, response.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8")
    except Exception as e:
        return None, str(e)

def run_tests():
    print(f"Starting JWT Verification Tests on {BASE_URL}...")
    print("-" * 50)

    # 1. Register
    status, body = make_request("POST", "/api/auth/register", USER_DATA)
    if status == 201:
        print_result("1. Register User", True, "User created successfully")
    elif status == 400 and "Email is already in use" in body:
        print_result("1. Register User", True, "User already exists (proceeding)")
    else:
        print_result("1. Register User", False, f"Status: {status}, Body: {body}")
        return # Stop if registration fails badly

    # 2. Login
    status, body = make_request("POST", "/api/auth/login", LOGIN_DATA)
    token = None
    if status == 200:
        try:
            resp_json = json.loads(body)
            token = resp_json.get("token")
            if token:
                print_result("2. Login & Get Token", True, "Token received")
            else:
                print_result("2. Login & Get Token", False, "No token in response")
        except:
             print_result("2. Login & Get Token", False, "Invalid JSON response")
    else:
        print_result("2. Login & Get Token", False, f"Status: {status}, Body: {body}")
        return

    if not token:
        print("Cannot proceed without token.")
        return

    # 3. Access Protected Resource (Valid Token)
    status, body = make_request("GET", "/api/users", token=token)
    if status == 200:
        print_result("3. Access Protected (Valid Token)", True, "Access granted (200 OK)")
    else:
        print_result("3. Access Protected (Valid Token)", False, f"Status: {status}")

    # 4. Access Protected Resource (No Token)
    status, body = make_request("GET", "/api/users")
    if status in [401, 403]:
        print_result("4. Access Protected (No Token)", True, f"Access denied as expected ({status})")
    else:
        print_result("4. Access Protected (No Token)", False, f"Unexpected Status: {status}")

    # 5. Access Protected Resource (Invalid Token)
    status, body = make_request("GET", "/api/users", token="INVALID_TOKEN_12345")
    if status in [401, 403, 500]:
        print_result("5. Access Protected (Invalid Token)", True, f"Access denied as expected ({status})")
    else:
        print_result("5. Access Protected (Invalid Token)", False, f"Unexpected Status: {status}")

    # 6. Cleanup - Find ID and Delete
    # We need to find the user ID from the list we got in step 3 (or re-fetch)
    # Re-fetching to be safe and parse
    status, body = make_request("GET", "/api/users", token=token)
    user_id = None
    if status == 200:
        try:
            users = json.loads(body)
            for user in users:
                if user.get("emailId") == USER_EMAIL:
                    user_id = user.get("id")
                    break
        except:
            pass
    
    if user_id:
        status, body = make_request("DELETE", f"/api/users/{user_id}", token=token)
        if status == 200:
             print_result("6. Cleanup (Delete User)", True, f"User {user_id} deleted")
        else:
             print_result("6. Cleanup (Delete User)", False, f"Failed to delete. Status: {status}")
    else:
        print_result("6. Cleanup (Delete User)", False, "Could not find user ID to delete")

    print("-" * 50)
    print("Test Sequence Completed.")

if __name__ == "__main__":
    try:
        run_tests()
    except urllib.error.URLError:
        print(f"Error: Could not connect to {BASE_URL}. Is the server running?")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
