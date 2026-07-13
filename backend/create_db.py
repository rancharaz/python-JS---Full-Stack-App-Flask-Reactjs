import psycopg2

connection = psycopg2.connect(
    host="localhost",
    user="postgres",
    password="adidias",
    database="postgres"
)

connection.autocommit = True

cursor = connection.cursor()

cursor.execute(
    "CREATE DATABASE backendcontact"
)

cursor.close()
connection.close()

print("Database created!")