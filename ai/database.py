import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load env variables from backend's .env file if running from ai directory
load_dotenv(dotenv_path='../backend/.env')

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/hireup")

client = MongoClient(MONGO_URI)
db = client.get_database() # Uses database name from URI

# Collections
ai_reports_collection = db['aireports']
jobs_collection = db['jobs']
resumes_collection = db['resumes']
users_collection = db['users']

print(f"Connected to MongoDB at {MONGO_URI}")
