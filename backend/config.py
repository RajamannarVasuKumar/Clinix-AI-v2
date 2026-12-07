import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'clinix-ai-secret-key-2026')
    DATABASE = os.path.join(os.path.dirname(__file__), 'clinix.db')
    DEBUG = True
