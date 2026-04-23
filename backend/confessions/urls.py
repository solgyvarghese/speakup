from django.urls import path
from .views import (
    list_sectors,
    list_institutions,
    create_confession,
    public_feed,
    institution_public_confessions,
    support_confession,
    report_confession,
    edit_confession,
    delete_confession,
)

urlpatterns = [
    # ✅ Dropdown APIs
    path("sectors/", list_sectors),
    path("institutions/", list_institutions),

    # ✅ Confession APIs
    path("confessions/create/", create_confession),
    path("confessions/public/", public_feed),

    # ✅ Institution-wise public confessions
    path("confessions/institution/<int:institution_id>/public/", institution_public_confessions),

    # ✅ Support / Report
    path("confessions/<int:pk>/support/", support_confession),
    path("confessions/<int:pk>/report/", report_confession),

    # ✅ Edit / Delete using token
    path("confessions/<int:pk>/edit/", edit_confession),
    path("confessions/<int:pk>/delete/", delete_confession),
]
