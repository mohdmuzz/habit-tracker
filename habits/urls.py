from django.urls import path
from .views import HabitListCreateView, log_habit, habit_stats

urlpatterns = [
    path('habits/', HabitListCreateView.as_view(), name='habit-list-create'),
    path('habits/<int:pk>/log/', log_habit, name='log-habit'),
    path('habits/stats/', habit_stats, name='habit-stats'),
]
