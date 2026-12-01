from django.urls import path
from referral import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/referral/', views.api_referral_info, name='api_referral_info'),
    path('api/stats/', views.api_stats, name='api_stats'),
]
