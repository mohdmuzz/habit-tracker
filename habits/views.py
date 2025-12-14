from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions
from .models import Habit, HabitLog
from .serializers import HabitSerializer, HabitLogSerializer
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.utils.timezone import now
from datetime import date, timedelta

# Create Habit
class HabitListCreateView(generics.ListCreateAPIView):
    serializer_class = HabitSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Habit.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# Mark habit completed for today
@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def log_habit(request, pk):
    habit = Habit.objects.get(id=pk, user=request.user)
    HabitLog.objects.create(habit=habit, date_completed=date.today())
    return Response({'status': 'Habit marked completed for today!'})


# Stats endpoint
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def habit_stats(request):
    habits = Habit.objects.filter(user=request.user)
    total_habits = habits.count()
    completed_today = HabitLog.objects.filter(
        habit__user=request.user, date_completed=date.today()
    ).count()

    # simple streak logic
    streaks = []
    for habit in habits:
        logs = HabitLog.objects.filter(habit=habit).order_by('-date_completed')
        streak = 0
        longest = 0
        last_date = None
        for log in logs:
            if last_date is None or last_date - log.date_completed <= timedelta(days=1):
                streak += 1
                longest = max(longest, streak)
            else:
                break
            last_date = log.date_completed
        streaks.append({'habit': habit.name, 'current_streak': streak, 'longest_streak': longest})

    return Response({
        'total_habits': total_habits,
        'completed_today': completed_today,
        'streaks': streaks
    })
