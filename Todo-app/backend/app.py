from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow requests from React

todos = [
    {"id": 1, "task": "Learn Flask"},
    {"id": 2, "task": "Build API"}
]

@app.route("/todos", methods=["GET"])
def get_todos():
    return jsonify(todos)

@app.route("/todos", methods=["POST"])
def add_todo():
    data = request.json
    todos.append({"id": len(todos)+1, "task": data["task"]})
    return jsonify({"message": "Todo added!"}), 201

@app.route("/todos/<int:todo_id>", methods=["PUT"])
def update_todo(todo_id):
    data = request.json
    for todo in todos:
        if todo["id"] == todo_id:
            todo["task"] = data["task"]
            return jsonify({"message": "Todo updated!"})
    return jsonify({"error": "Not found"}), 404

@app.route("/todos/<int:todo_id>", methods=["DELETE"])
def delete_todo(todo_id):
    global todos
    todos = [todo for todo in todos if todo["id"] != todo_id]
    return jsonify({"message": "Todo deleted!"})

if __name__ == "__main__":
    app.run(debug=True)
