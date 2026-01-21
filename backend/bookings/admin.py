from django.contrib import admin
from .models import EmployeePersonalDetails, EmployeeVehicleDetails

@admin.register(EmployeePersonalDetails)
class EmployeePersonalDetailsAdmin(admin.ModelAdmin):
    list_display = ('employee_id', 'name', 'mobile_number', 'email_address')
    search_fields = ('employee_id', 'name', 'email_address')

@admin.register(EmployeeVehicleDetails)
class EmployeeVehicleDetailsAdmin(admin.ModelAdmin):
    list_display = ('vehicle_number', 'employee_id', 'type_of_vehicle')
    search_fields = ('vehicle_number', 'employee_id__employee_id')
