from django.http import HttpResponseRedirect
from django.shortcuts import render
from django.urls import reverse

# Create your views here.
def index(request):
    if not request.user.is_authenticated:
        return HttpResponseRedirect(reverse('Login'))

def login_view(request):
    return render(request, "users/login.html")

def logout_view(request):
    pass