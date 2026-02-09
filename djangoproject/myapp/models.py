# from django.db import models

# # Create your models here.
# from django.db import models
# from django.contrib.auth.models import User
# from django.db import models
# from django.contrib.auth.models import User
# import uuid

# class MarineWasteDetection(models.Model):
#     # Links each detection to the user who uploaded it
#     user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='detections')
    
#     # Metadata about the file
#     filename = models.CharField(max_length=255)
#     total_detections = models.IntegerField()
    
#     # TextField is used because Base64 strings can be very long
#     annotated_image_base64 = models.TextField()
#     graph_image_base64 = models.TextField(null=True, blank=True)
    
#     # JSONField stores the list of dictionaries (type, area, risk, etc.) 
#     # This allows you to save the complex 'found_items' list directly
#     detection_details = models.JSONField() 
    
#     # Automatically tracks when the analysis was performed
#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.filename} - Detected by {self.user.username}"
import uuid
from django.db import models
from django.contrib.auth.models import User

class MarineWasteDetection(models.Model):
    
    # Links each detection to the user who uploaded it
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='detections')
    
    # Batch identifier (all images uploaded together)
    batch_id = models.UUIDField(default=uuid.uuid4, editable=False)
    
    # Metadata about the file
    filename = models.CharField(max_length=255)
    total_detections = models.IntegerField()
    
    # TextField is used because Base64 strings can be very long
    annotated_image_base64 = models.TextField()
    graph_image_base64 = models.TextField(null=True, blank=True)
    
    # JSONField stores the list of dictionaries (type, area, risk, etc.) 
    detection_details = models.JSONField() 
    
    # ✅ ML Risk Scoring Fields (ADDED)
    ecological_risk_score = models.FloatField(null=True, blank=True)
    ecological_risk_level = models.CharField(max_length=20, null=True, blank=True)
    
    # Automatically tracks when the analysis was performed
    created_at = models.DateTimeField(auto_now_add=True)
    sampling_location = models.CharField(max_length=255, null=True, blank=True)
    analysis_timestamp = models.DateTimeField(null=True, blank=True)           

    def __str__(self):
        return f"{self.filename} - Detected by {self.user.username}"
