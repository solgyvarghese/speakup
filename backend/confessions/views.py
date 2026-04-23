import re
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Confession, Sector, Institution
from .serializers import ConfessionSerializer, SectorSerializer, InstitutionSerializer


# ✅ Safety filter checks
def contains_personal_details(text):
    # phone numbers: 10 digits
    if re.search(r"\b\d{10}\b", text):
        return True, "❌ Phone numbers are not allowed."

    # email check
    if "@" in text:
        return True, "❌ Emails are not allowed."

    # links
    if "http" in text.lower() or "www" in text.lower():
        return True, "❌ Links are not allowed."

    return False, ""


# ✅ SECTORS LIST
@api_view(["GET"])
def list_sectors(request):
    sectors = Sector.objects.all().order_by("name")
    serializer = SectorSerializer(sectors, many=True)
    return Response(serializer.data)


# ✅ INSTITUTIONS LIST (filter by sector id)
@api_view(["GET"])
def list_institutions(request):
    sector_id = request.GET.get("sector")

    institutions = Institution.objects.all().order_by("name")
    if sector_id:
        institutions = institutions.filter(sector_id=sector_id)

    serializer = InstitutionSerializer(institutions, many=True)
    return Response(serializer.data)


# ✅ CREATE CONFESSION
@api_view(["POST"])
def create_confession(request):
    content = request.data.get("content", "")

    found, msg = contains_personal_details(content)
    if found:
        return Response({"error": msg}, status=status.HTTP_400_BAD_REQUEST)

    serializer = ConfessionSerializer(data=request.data)
    if serializer.is_valid():
        confession = serializer.save()
        return Response(
            {
                "message": "✅ Confession posted successfully!",
                "edit_token": confession.edit_token,
                "confession": ConfessionSerializer(confession).data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ✅ PUBLIC FEED (only PUBLIC + not hidden)
@api_view(["GET"])
def public_feed(request):
    confessions = Confession.objects.filter(
        is_hidden=False,
        visibility="PUBLIC"
    ).order_by("-created_at")

    serializer = ConfessionSerializer(confessions, many=True)
    return Response(serializer.data)


# ✅ Institution-wise PUBLIC feed
@api_view(["GET"])
def institution_public_confessions(request, institution_id):
    confessions = Confession.objects.filter(
        institution_id=institution_id,
        visibility="PUBLIC",
        is_hidden=False
    ).order_by("-created_at")

    serializer = ConfessionSerializer(confessions, many=True)
    return Response(serializer.data)


# ✅ SUPPORT
@api_view(["POST"])
def support_confession(request, pk):
    try:
        confession = Confession.objects.get(id=pk)
        confession.support_count += 1
        confession.save()
        return Response(
            {"message": "✅ Supported!", "support_count": confession.support_count}
        )
    except Confession.DoesNotExist:
        return Response({"error": "Confession not found"}, status=404)


# ✅ REPORT (auto-hide at 3 reports)
@api_view(["POST"])
def report_confession(request, pk):
    try:
        confession = Confession.objects.get(id=pk)
        confession.report_count += 1

        # ✅ Auto-hide at 3 reports
        if confession.report_count >= 3:
            confession.is_hidden = True

        confession.save()

        return Response(
            {
                "message": "✅ Report submitted!",
                "report_count": confession.report_count,
                "is_hidden": confession.is_hidden,
            }
        )
    except Confession.DoesNotExist:
        return Response({"error": "Confession not found"}, status=404)


# ✅ EDIT using token
@api_view(["PUT"])
def edit_confession(request, pk):
    token = request.data.get("edit_token")

    try:
        confession = Confession.objects.get(id=pk)

        if confession.edit_token != token:
            return Response({"error": "❌ Invalid token!"}, status=403)

        content = request.data.get("content", confession.content)

        found, msg = contains_personal_details(content)
        if found:
            return Response({"error": msg}, status=status.HTTP_400_BAD_REQUEST)

        serializer = ConfessionSerializer(confession, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "✅ Confession updated!", "confession": serializer.data}
            )

        return Response(serializer.errors, status=400)

    except Confession.DoesNotExist:
        return Response({"error": "Confession not found"}, status=404)


# ✅ DELETE using token
@api_view(["DELETE"])
def delete_confession(request, pk):
    token = request.data.get("edit_token")

    try:
        confession = Confession.objects.get(id=pk)

        if confession.edit_token != token:
            return Response({"error": "❌ Invalid token!"}, status=403)

        confession.delete()
        return Response({"message": "✅ Confession deleted!"})
    except Confession.DoesNotExist:
        return Response({"error": "Confession not found"}, status=404)
