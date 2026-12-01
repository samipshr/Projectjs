from flask import Flask, request
import json

app = Flask(__name__, static_folder="static", static_url_path="")


# open the game
@app.route("/")
def home():
    return app.send_static_file("index.html")


# Save
@app.route("/api/save", methods=["POST"])
def save_game():
    with open("save.json", "w") as file:
        json.dump(request.get_json(), file)
    return {"ok": True}


# Load
@app.route("/api/load")
def load_game():
    with open("save.json") as file:
        return json.load(file)


if __name__ == "__main__":
    app.run(debug=True)
