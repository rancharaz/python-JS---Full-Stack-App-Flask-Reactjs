from flask import jsonify, request
from models.models import Contact
from config import db
#GET ALL THE DATA OF THE CONTACTS
def get_contacts():
    contacts = Contact.query.all()
    json_contacts = [contact.to_json() for contact in contacts]

    return jsonify({
        "contacts": json_contacts
    })
    
#create contacts
def create_contacts(): 
    first_name = request.json.get("firstName")
    middle_name = request.json.get("middleName")
    last_name = request.json.get("lastName")
    gender = request.json.get("gender")
    email = request.json.get("email")
    phone_number = request.json.get("phoneNumber")
    address = request.json.get("address")

    if not all([
        first_name,
        middle_name,
        last_name,
        gender,
        email,
        phone_number,
        address
    ]):
        return jsonify({"error": "All fields are required."}), 400
    
    new_contact = Contact(
        first_name=first_name,
        middle_name=middle_name,
        last_name=last_name,
        gender=gender,
        email=email,
        phone_number=phone_number,
        address=address
    )
    try:
        db.session.add(new_contact)
        db.session.commit()
    except Exception as e: 
        return jsonify({"message" : str(e)}), 400
    return jsonify({"message" : "User created"}), 201


def update_contact(user_id):
    contact = Contact.query.get(user_id)
    
    if not contact:
        return jsonify({"message" : "User not found"}),  404
    data = request.json
    contact.first_name = data.get("firstName", contact.first_name)
    contact.middle_name = data.get("middleName", contact.middle_name)
    contact.last_name = data.get("lastName", contact.last_name)
    contact.gender = data.get("gender", contact.gender)
    contact.email = data.get("email", contact.email)
    contact.phone_number = data.get("phoneNumber", contact.phone_number)
    contact.address = data.get("address", contact.address)
    
    db.session.commit()
    
    return jsonify({"message" : "User updated."}), 200


def delete_contact(user_id):
    contact = Contact.query.get(user_id)
    if not contact:
        return jsonify({"message" : "User not found"}),  404
    db.session.delete(contact)
    db.session.commit()
    
    return jsonify({"message" : "User deleted"}), 200