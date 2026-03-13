import psycopg2

def get_connection():
    conn = psycopg2.connect(
        host="localhost",
        database="series_trigonometricas",
        user="postgres",
        password="1331"
    )
    return conn