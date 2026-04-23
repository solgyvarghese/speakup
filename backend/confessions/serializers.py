from rest_framework import serializers
from .models import Confession, Sector, Institution


class SectorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sector
        fields = "__all__"


class InstitutionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Institution
        fields = "__all__"


class ConfessionSerializer(serializers.ModelSerializer):
    institution_name = serializers.CharField(
        source="institution.name",
        read_only=True
    )

    class Meta:
        model = Confession
        fields = "__all__"
        read_only_fields = [
            "id",
            "support_count",
            "report_count",
            "is_hidden",
            "edit_token",
            "created_at",
        ]