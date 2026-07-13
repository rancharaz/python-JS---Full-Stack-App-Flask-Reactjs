from config import db

class Contact(db.Model):
    __tablename__ = "contacts"
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(80), unique=False, nullable=False)
    middle_name = db.Column(db.String(80), unique=False, nullable=False)
    last_name = db.Column(db.String(80), unique=False, nullable=False)
    gender = db.Column(db.String(80), unique=False, nullable=False)
    email = db.Column(db.String(80), unique=True, nullable=False)
    phone_number = db.Column(db.String(80), unique=True, nullable=False)
    address = db.Column(db.String(255), nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "firstName" : self.first_name,
            "middleName" : self.middle_name,
            "lastName" : self.last_name,
            "gender": self.gender,
            "email" : self.email,
            "phoneNumber": self.phone_number,
            "address": self.address
        }