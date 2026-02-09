from pyexpat import features
import uuid
from django.shortcuts import render
import os
from django.conf import settings
import cv2
from rest_framework.response import Response   

# Create your views here.
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from myapp.serializers import MarineWasteDetectionSerializer
from ultralytics import YOLO
from tensorflow.keras.models import load_model
import io
import base64
from PIL import Image
import numpy as np
from .models import MarineWasteDetection
from django.db.models import Count  
from django.db.models import Max
from datetime import datetime
from django.utils import timezone

# Load model once outside the function for speed
BASE_DIR_PATH = str(settings.BASE_DIR)
model1 = YOLO('best_weathering.pt') 

age_model_path = os.path.join(BASE_DIR_PATH, "age_classifier_v2.h5")
age_model = load_model(age_model_path)

import io
import base64
import numpy as np
import matplotlib.pyplot as plt
import matplotlib
from PIL import Image
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import api_view, parser_classes, permission_classes

from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status
import joblib
import os
import os
from django.conf import settings
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma 

os.environ["TF_USE_LEGACY_KERAS"] = "1"

current_dir = os.path.dirname(os.path.abspath(__file__))


DB_PATH = os.path.join(current_dir, "marine_brain_v4") 


print(f"📂 DJANGO IS LOOKING FOR DATABASE AT: {DB_PATH}")
if not os.path.exists(DB_PATH):
    print("🚨 ERROR: FOLDER NOT FOUND! Ensure you unzipped marine_brain_v4.zip here.")


current_dir = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(current_dir, "marine_brain_v4")


embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")


import chromadb
from langchain_chroma import Chroma

persistent_client = chromadb.PersistentClient(path=DB_PATH)

vector_db = Chroma(
    client=persistent_client,
    collection_name="langchain",
    embedding_function=embeddings,
)


try:
    doc_count = vector_db._collection.count()
    if doc_count == 0:
        print("🚨 STILL 0: Try deleting the 'marine_brain_v4' folder and re-unzipping it.")
    else:
        print(f"✅ SUCCESS: Found {doc_count} research chunks!")
except Exception as e:
    print(f"❌ CONNECTION ERROR: {e}")

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
risk_model_path = os.path.join(BASE_DIR, "risk_model.pkl")
risk_model = joblib.load(risk_model_path)


from ultralytics import YOLO

matplotlib.use('Agg')


model = YOLO('best.pt')

def get_ecological_insight(label):
    clean_label = str(label).lower().rstrip('s')
    
    # Force a scientific query
    search_query = f"biological impact and toxicity of {clean_label} microplastics"

    try:
        
        docs = vector_db.search(search_query, search_type="mmr", k=1, fetch_k=10)
        
        
        if not docs:
            docs = vector_db.similarity_search(search_query, k=1)

        if docs:
            
            content = " ".join(docs[0].page_content.split())
            return content[:1500]
        
        
        return f"Research on {clean_label} indicates high surface-to-volume ratio increases chemical adsorption and ingestion risk."

    except Exception as e:
        print(f"🚨 RAG Error: {e}")
        return "Scientific context temporarily unavailable."
@csrf_exempt 
@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
@permission_classes([AllowAny])

def detect_marine_waste(request):
    files = request.FILES.getlist('files')
    
    if not files:
        return Response({"error": "No files uploaded"}, status=status.HTTP_400_BAD_REQUEST)

    
    location = request.data.get('location', 'Unknown')
    timestamp_str = request.data.get('timestamp')
    analysis_time = timezone.now()

    if timestamp_str:
        try:
            dt = datetime.fromisoformat(timestamp_str.replace('Z', '+00:00'))
            analysis_time = timezone.make_aware(dt, timezone.get_current_timezone())
        except (ValueError, TypeError):
            analysis_time = timezone.now()

    all_image_results = []
    batch_id = uuid.uuid4() 

    
    for file in files:
        image_data = file.read()
        image = Image.open(io.BytesIO(image_data)).convert("RGB")

      
        results = model.predict(source=np.array(image))
        found_items = []
        annotated_base64 = ""

        for r in results:
            
            res_plotted = r.plot()
            res_image = Image.fromarray(res_plotted.astype(np.uint8))
            buffered = io.BytesIO()
            res_image.save(buffered, format="JPEG")
            annotated_base64 = base64.b64encode(buffered.getvalue()).decode('utf-8')

            
            items_to_process = []
            if r.masks:
                for i, mask in enumerate(r.masks.data):
                    area = float(mask.sum().item())
                    label = model.names[int(r.boxes.cls[i])]
                    items_to_process.append((label, area))
            elif r.boxes:
                for box in r.boxes:
                    coords = box.xyxy[0].tolist()
                    area = (coords[2] - coords[0]) * (coords[3] - coords[1])
                    label = model.names[int(box.cls[0])]
                    items_to_process.append((label, area))

   
            for label, area in items_to_process:
                
                pdf_insight = get_ecological_insight(label)
                
                
                found_items.append({
                    "type": label,
                    "area": round(area, 2),
                    "category": "Microplastic", 
                    "priority": "HIGH" if area > 500 else "MEDIUM",
                    "risk": pdf_insight,          
                    "trophic": "High risk of ingestion by marine biota.",
                    "chem": "Potential for chemical leaching and adsorption."
                })

  
        graph_base64 = ""
        if found_items:
            summary = {}
            for item in found_items:
                summary[item['type']] = summary.get(item['type'], 0) + 1 

            plt.figure(figsize=(5, 3))
            plt.bar(list(summary.keys()), list(summary.values()), color='#3498db')
            plt.title(f'Detection Distribution', fontsize=10)
            plt.ylabel('Count')
            graph_buffer = io.BytesIO()
            plt.savefig(graph_buffer, format='png', bbox_inches='tight')
            plt.close()
            graph_base64 = base64.b64encode(graph_buffer.getvalue()).decode('utf-8')

        
        features = extract_risk_features(found_items)
        risk_score = 0.0
        risk_level = "LOW"

        if features:
            try:
                
                prediction = risk_model.predict([features])[0]
                risk_score = float(prediction)

                if risk_score < 35:
                    risk_level = "LOW"
                elif risk_score < 70:
                    risk_level = "MEDIUM"
                else:
                    risk_level = "HIGH"
            except Exception as e:
                print(f"Risk model error: {e}")

        
        db_entry = MarineWasteDetection.objects.create(
            user=request.user if request.user.is_authenticated else None,
            batch_id=batch_id,
            filename=file.name,
            total_detections=len(found_items),
            annotated_image_base64=f"data:image/jpeg;base64,{annotated_base64}",
            graph_image_base64=f"data:image/png;base64,{graph_base64}" if graph_base64 else None,
            detection_details=found_items, # Full RAG insights stored here
            sampling_location=location,
            analysis_timestamp=analysis_time,
            ecological_risk_score=risk_score,
            ecological_risk_level=risk_level,
        )

        all_image_results.append({
            "db_id": db_entry.id,
            "filename": file.name,
            "total_detections": len(found_items),
            "detection_details": found_items,
            "risk_score": round(risk_score, 1),
            "risk_level": risk_level,
            "annotated_image": f"data:image/jpeg;base64,{annotated_base64}",
            "graph_image": f"data:image/png;base64,{graph_base64}" if graph_base64 else None
        })

    
    return Response({
        "batch_id": str(batch_id),
        "total_images": len(all_image_results),
        "overall_risk": all_image_results[0]["risk_level"] if all_image_results else "N/A",
        "results": all_image_results
    }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def signup_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response({"error": "Fields required"}, status=400)
    
    if User.objects.filter(username=username).exists():
        return Response({"error": "User already exists"}, status=400)
    
    # create_user hashes the password automatically for security
    User.objects.create_user(username=username, password=password)
    return Response({"message": "Success! You can now Login."}, status=201)

from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

@api_view(['POST'])

def custom_login(request):
    
    login_id = request.data.get('email') or request.data.get('username')
    password = request.data.get('password')

    if not login_id or not password:
        return Response({"error": "Please provide both credentials"}, status=400)

    
    user = authenticate(username=login_id, password=password)

    if user is not None:
        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "message": "Login Successful"
        }, status=200)
    
    return Response({"error": "Invalid credentials"}, status=401)


from django.db.models import F, Sum
import json


@api_view(['GET'])

@permission_classes([AllowAny])
def get_dashboard_data(request):#changed
    # Get all unique batch IDs in the system
    batch_ids = MarineWasteDetection.objects.values_list('batch_id', flat=True).distinct()
    
    dashboard = []

    for b_id in batch_ids:
        # Get all images in this specific batch
        detections = MarineWasteDetection.objects.filter(batch_id=b_id)
        if not detections.exists():
            continue

        # Total counts for this specific batch
        total_summary = {"Fiber": 0, "Pellet": 0, "Fragment": 0, "Film": 0}
        
        detection_list = []
        for d in detections:
            
            details = d.detection_details or []
            for item in details:
                t = item.get("type")
                if t in total_summary:
                    total_summary[t] += 1

            detection_list.append({
                "id": d.id,
                "filename": d.filename,
                "annotated_image": d.annotated_image_base64,
                "sampling_location": d.sampling_location,
                "analysis_timestamp": d.analysis_timestamp.isoformat() if d.analysis_timestamp else None,
            })

        
        latest_entry = detections.latest("created_at")

        dashboard.append({
            "batch_id": str(b_id),
            "user": latest_entry.user.username,
            "image_count": detections.count(),
            "last_created": latest_entry.created_at,
            "summary": total_summary,
            "detections": detection_list
        })

    
    dashboard.sort(key=lambda x: x['last_created'], reverse=True)
    
    return Response(dashboard)


@api_view(['GET'])
def get_single_detection(request,detection_id):#changed
    try:
        detection=MarineWasteDetection.objects.get(id=detection_id)
        serializer = MarineWasteDetectionSerializer(detection)
        return Response(serializer.data)
    except MarineWasteDetection.DoesNotExist:
        return Response({"error": "Detection not found"}, status=404)
    
@api_view(['GET'])
def get_batch_results(request, batch_id):#changed
    detections = MarineWasteDetection.objects.filter(batch_id=batch_id)
    serializer = MarineWasteDetectionSerializer(detections, many=True)
    return Response({
        "batch_id": str(batch_id),
        "count": len(serializer.data),
        "results": serializer.data
    })

def extract_risk_features(found_items):
    total = len(found_items)
    if total == 0:
        return None

    counts = {"Fiber": 0, "Pellet": 0, "Fragment": 0, "Film": 0}
    areas = []

    for item in found_items:
        label = item["type"].capitalize()
        if label in counts:
            counts[label] += 1
        areas.append(item["area"])

    features = [
        total,
        counts["Fiber"] / total,
        counts["Pellet"] / total,
        counts["Fragment"] / total,
        counts["Film"] / total,
        sum(areas) / len(areas),
        min(areas)
    ]

    return features
from django.shortcuts import render
from .brain import get_marine_data

def search_insight(request):
    query = request.GET.get('q') 
    results = []
    
    if query:
        
        results = get_marine_data(query)
        
    return render(request, 'insight_results.html', {'results': results, 'query': query})