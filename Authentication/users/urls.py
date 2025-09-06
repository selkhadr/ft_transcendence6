
from django.urls import path,include
from .views import RegisterViews
from .views import LoginViews
from .views import UserViews
from .views import LogoutViews
from .views import email_send
from .views import email_activate
from .views import delete_user
from .views import change_password
from .views import activate_tow_factor
from .views import two_factor_auth

urlpatterns = [
    path('register/',RegisterViews.as_view()),
    path('login/',LoginViews.as_view()),
    path('user/',UserViews.as_view()),
    path('logout/',LogoutViews.as_view()),
    path('email/', email_send, name='email'),
    path('email/activate/<str:code>/', email_activate, name='email'),
    path('delete/<str:usernamex>/',delete_user, name='delete_user'),
    path('change-password/', change_password, name='change_password'),
    path('activate_tow_factor/<str:username>/',activate_tow_factor, name='activate_tow_factor'),
    path('tfalogin/',two_factor_auth, name='two_factor_auth'),
]
