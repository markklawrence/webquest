import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

def create_pg_database():
    try:
        conn = psycopg2.connect("postgresql://postgres:postgres@localhost:5432/postgres")
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()
        cur.execute("SELECT 1 FROM pg_database WHERE datname='webquest'")
        if not cur.fetchone():
            cur.execute("CREATE DATABASE webquest")
            print("Successfully created 'webquest' database in PostgreSQL!")
        else:
            print("Database 'webquest' already exists in PostgreSQL.")
        cur.close()
        conn.close()
    except Exception as e:
        print(f"PostgreSQL connection / creation notice: {e}")

if __name__ == "__main__":
    create_pg_database()
