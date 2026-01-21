from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    BookingViewSet, OfficeViewSet, AdminProfileViewSet, 
    EmployeePersonalDetailsViewSet, EmployeeVehicleDetailsViewSet,
    admin_login, export_employee_data
)

router = DefaultRouter()
router.register(r'bookings', BookingViewSet)
router.register(r'offices', OfficeViewSet)
router.register(r'admins', AdminProfileViewSet)
router.register(r'employees', EmployeePersonalDetailsViewSet)
router.register(r'vehicles', EmployeeVehicleDetailsViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('admin/login/', admin_login, name='admin_login'),
    path('export/employees/', export_employee_data, name='export_employee_data'),
]
