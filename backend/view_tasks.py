from models import db, Task
from app import app

with app.app_context():
    tasks = Task.query.all()
    for task in tasks:
        print(task.to_dict())
