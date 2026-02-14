from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse

def test_api(request):
    return JsonResponse({"message": "Hello from Django API"})


@api_view(['GET'])
def test_api(request):
    return Response({"message": "Hello from Django API"})


# Create your views here.
