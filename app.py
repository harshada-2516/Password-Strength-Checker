from flask import Flask, render_template, request, jsonify
import re, random, string

app = Flask(__name__)

def score_password(password):
    score = 0
    if len(password) >= 8: score += 20
    if len(password) >= 12: score += 20
    if re.search(r"[a-z]", password): score += 15
    if re.search(r"[A-Z]", password): score += 15
    if re.search(r"\d", password): score += 15
    if re.search(r"[!@#$%^&*(),.?\":{}|<>]", password): score += 15

    label = "Weak"
    if score >= 70: label = "Strong"
    elif score >= 40: label = "Medium"
    return {"score": score, "label": label}

def generate_password(length=16):
    chars = string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choice(chars) for _ in range(length))

@app.route('/')
def index():
    return render_template("index.html")

@app.route('/check', methods=['POST'])
def check():
    data = request.json
    password = data.get("password", "")
    return jsonify(score_password(password))

@app.route('/generate', methods=['POST'])
def generate():
    data = request.json
    length = int(data.get("length", 16))
    return jsonify({"password": generate_password(length)})

if __name__ == "__main__":
    app.run(debug=True)
