from django.db import models
import uuid
from django.contrib.auth.models import User

# ✅ Sector choices (dynamic table)
class Sector(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


# ✅ Institutions table (colleges/companies/hospitals etc.)
class Institution(models.Model):
    sector = models.ForeignKey(Sector, on_delete=models.CASCADE, related_name="institutions")
    name = models.CharField(max_length=200)

    def __str__(self):
        return f"{self.name} ({self.sector.name})"


CATEGORY_CHOICES = [
    ("Ragging", "Ragging"),
    ("Harassment", "Harassment"),
    ("Mental Health", "Mental Health"),
    ("Academic Pressure", "Academic Pressure"),
    ("Toxic Workplace", "Toxic Workplace"),
    ("Relationship", "Relationship"),
    ("Family", "Family"),
    ("Other", "Other"),
]

MOOD_CHOICES = [
    ("Happy", "Happy"),
    ("Sad", "Sad"),
    ("Angry", "Angry"),
    ("Anxious", "Anxious"),
    ("Fear", "Fear"),
    ("Depressed", "Depressed"),
]

VISIBILITY_CHOICES = [
    ("PUBLIC", "Public"),
    ("PRIVATE", "Private"),
]

STATUS_CHOICES = [
    ("PENDING", "Pending"),
    ("REVIEW", "Under Review"),
    ("ACTION", "Action Taken"),
    ("REJECTED", "Rejected"),
]


class Confession(models.Model):
    institution = models.ForeignKey(Institution, on_delete=models.CASCADE, related_name="confessions")
    visibility = models.CharField(max_length=10, choices=VISIBILITY_CHOICES, default="PUBLIC")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="PENDING")

    content = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    mood = models.CharField(max_length=50, choices=MOOD_CHOICES)

    image = models.ImageField(upload_to="images/", blank=True, null=True)
    audio = models.FileField(upload_to="audio/", blank=True, null=True)

    support_count = models.IntegerField(default=0)
    report_count = models.IntegerField(default=0)

    is_hidden = models.BooleanField(default=False)

    edit_token = models.CharField(max_length=100, unique=True, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.edit_token:
            self.edit_token = str(uuid.uuid4())
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.institution.name} | {self.category} | {self.created_at}"


# ✅ Institution Admin Mapping (multiple admins allowed)
class InstitutionAdmin(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    institution = models.ForeignKey(Institution, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.user.username} -> {self.institution.name}"
