from functools import lru_cache
import os


class Settings:
    def __init__(self) -> None:
        self.app_name = os.getenv("APP_NAME", "Eid Salami Spin The Wheel API")
        self.api_prefix = os.getenv("API_PREFIX", "/api")
        self.database_url = os.getenv(
            "DATABASE_URL",
            "sqlite:///./eid_salami_spin.db",
        )
        allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
        self.allowed_origins = [origin.strip() for origin in allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
