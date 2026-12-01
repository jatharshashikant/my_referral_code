from django.urls import path
from referral import views

urlpatterns = [
    path('', views.index, name='index'),
]
