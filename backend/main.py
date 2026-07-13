from config import app, db
from routes.contact_routes import contact_routes
import models.models

app.register_blueprint(contact_routes)

print(app.url_map)


if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)