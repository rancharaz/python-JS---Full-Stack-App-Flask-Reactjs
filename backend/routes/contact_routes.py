from flask import Blueprint
from controllers.contact_controller import get_contacts, create_contacts, update_contact, delete_contact

contact_routes = Blueprint("contact_routes", __name__)

#ROUTES TO GET THE DATA OF THE CONTACTS
@contact_routes.route("/contacts", methods=["GET"])
def contacts():
    return get_contacts()

@contact_routes.route("/create_contact", methods=["POST"])
def create_contact_route():
    return create_contacts()

@contact_routes.route("/update_contact/<int:user_id>", methods =["PATCH"])
def update_contacts():
    return update_contact()

@contact_routes.route("/delete_contact/<int:user_id>", methods=["DELETE"])
def delete_contacts():
    return delete_contact()