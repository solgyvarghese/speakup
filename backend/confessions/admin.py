from django.contrib import admin
from .models import Sector, Institution, Confession, InstitutionAdmin


# -------------------------------
# Sector Admin
# -------------------------------
@admin.register(Sector)
class SectorAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    search_fields = ("name",)


# -------------------------------
# Institution Admin
# -------------------------------
@admin.register(Institution)
class InstitutionAdminPanel(admin.ModelAdmin):
    list_display = ("id", "name", "sector")
    list_filter = ("sector",)
    search_fields = ("name",)


# -------------------------------
# Confession Admin
# -------------------------------
@admin.register(Confession)
class ConfessionAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "institution",
        "visibility",
        "status",
        "category",
        "mood",
        "support_count",
        "report_count",
        "is_hidden",
        "created_at",
    )

    list_filter = (
        "institution",
        "visibility",
        "status",
        "is_hidden",
        "category",
        "mood",
    )

    search_fields = ("content",)
    ordering = ("-created_at",)

    # 🔹 Show only institution confessions for institution admins
    def get_queryset(self, request):
        qs = super().get_queryset(request)

        # Super admin sees everything
        if request.user.is_superuser:
            return qs

        # Institution admin sees only their institution confessions
        try:
            inst_admin = InstitutionAdmin.objects.get(user=request.user)
            return qs.filter(institution=inst_admin.institution)
        except InstitutionAdmin.DoesNotExist:
            return qs.none()

    # 🔹 Prevent institution admins from deleting confessions
    def has_delete_permission(self, request, obj=None):
        return request.user.is_superuser


# -------------------------------
# Institution Admin Mapping
# -------------------------------
@admin.register(InstitutionAdmin)
class InstitutionAdminMap(admin.ModelAdmin):
    list_display = ("user", "institution")