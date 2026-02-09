# from django.urls import path
# from . import views

# urlpatterns = [
#     # This creates the endpoint: http://127.0.0.1:8000/myapp/detect/
#     path('detect/', views.detect, name='detect'),
# ]
# from django.urls import path
# from . import views

# urlpatterns = [
#     # It is a best practice to name API routes with 'api/' 
#     # This helps React developers know this returns JSON, not HTML.
#     # path('detect/', views.detect_marine_waste, name='detect_api'),
#     path('signup/', signup_view, name='signup'),
    
#     # LOGIN: Uses the library code (No need to write it in views.py!)
#     path('login/', TokenObtainPairView.as_view(), name='login'),
    
#     # DETECTION: Uses your AI code in views.py
#     path('detect/', detect_marine_waste, name='detect')
# ]
from django.urls import path
from myapp.views import signup_view, detect_marine_waste,custom_login,get_dashboard_data,get_single_detection,get_batch_results

# This is the "Pre-written" login code from the library
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    # SIGNUP: Uses your custom code in views.py
    path('signup/', signup_view, name='signup'),
    
    # LOGIN: Uses the library code (No need to write it in views.py!)
    path('login/', custom_login, name='login'),  
    
    # DETECTION: Uses your AI code in views.py
    path('detect/', detect_marine_waste, name='detect'),
    path('dashboard/', get_dashboard_data, name='dashboard'),
    path('detection/<int:detection_id>/', get_single_detection, name='single_detection'),
    path('batch/<uuid:batch_id>/', get_batch_results, name='batch_results'),

]