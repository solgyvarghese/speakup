from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = "django-insecure-speakup-silent-struggles"
DEBUG = True

ALLOWED_HOSTS = []

INSTALLED_APPS = [
     "jazzmin",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    # ✅ Third-party
    "rest_framework",
    "corsheaders",

    # ✅ Local app
    "confessions",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",  # ✅ must be near top
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "backend.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

AUTH_PASSWORD_VALIDATORS = []

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Kolkata"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"

# ✅ Media (for image/audio upload)
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# ✅ CORS settings (React connection)
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]
CORS_ALLOW_ALL_ORIGINS = True
JAZZMIN_SETTINGS = {
    "site_title": "SpeakUp Admin",
    "site_header": "SpeakUp Administration",
    "site_brand": "SpeakUp – Silent Struggles",
    "welcome_sign": "Welcome to SpeakUp Admin Panel",
    "copyright": "SpeakUp © 2026",

    "search_model": ["auth.User", "confessions.Confession", "confessions.Institution"],

    "topmenu_links": [
        {"name": "View Site", "url": "http://localhost:5173/", "new_window": True},
        {"model": "auth.User"},
    ],

    "icons": {
        "auth": "fas fa-users-cog",
        "auth.user": "fas fa-user",
        "auth.Group": "fas fa-users",

        "confessions.Sector": "fas fa-layer-group",
        "confessions.Institution": "fas fa-university",
        "confessions.Confession": "fas fa-comment-dots",
        "confessions.InstitutionAdmin": "fas fa-user-shield",
    },

    "show_sidebar": True,
    "navigation_expanded": True,

    "theme": "darkly",  # ✅ dark professional theme
}
