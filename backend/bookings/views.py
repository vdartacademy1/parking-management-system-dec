from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import render
from django.contrib.auth import authenticate
from .models import Booking, Office, AdminProfile, EmployeePersonalDetails, EmployeeVehicleDetails
from .serializers import BookingSerializer, OfficeSerializer, AdminProfileSerializer, EmployeePersonalDetailsSerializer, EmployeeVehicleDetailsSerializer
import openpyxl
from django.http import HttpResponse
from io import BytesIO

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer

    def get_queryset(self):
        queryset = Booking.objects.all()
        email = self.request.query_params.get('email', None)
        if email is not None:
            queryset = queryset.filter(email__icontains=email)
        return queryset

    def perform_create(self, serializer):
        booking = serializer.save()
        if booking.user_type == 'employee' and booking.employee_id:
            # Sync to EmployeePersonalDetails
            emp, created = EmployeePersonalDetails.objects.get_or_create(
                employee_id=booking.employee_id,
                defaults={
                    'name': booking.name,
                    'mobile_number': booking.phone,
                    'email_address': booking.email,
                    'shift': booking.shift,
                    'team': booking.team,
                }
            )
            if not created:
                emp.shift = booking.shift
                emp.team = booking.team
                emp.save()
            
            # Sync to EmployeeVehicleDetails
            if booking.vehicle_no:
                veh, created = EmployeeVehicleDetails.objects.get_or_create(
                    vehicle_number=booking.vehicle_no,
                    defaults={
                        'employee_id': emp,
                        'type_of_vehicle': booking.vehicle_type,
                        'pass_type': booking.pass_type,
                    }
                )
                if not created:
                    veh.pass_type = booking.pass_type
                    veh.save()

class OfficeViewSet(viewsets.ModelViewSet):
    queryset = Office.objects.all()
    serializer_class = OfficeSerializer

class AdminProfileViewSet(viewsets.ModelViewSet):
    queryset = AdminProfile.objects.all()
    serializer_class = AdminProfileSerializer

@api_view(['POST'])
def admin_login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(username=username, password=password)
    
    if user is not None:
        # Allow login if superuser OR has AdminProfile
        is_admin_profile = AdminProfile.objects.filter(user=user).exists()
        
        if user.is_superuser or is_admin_profile:
            return Response({'status': 'success', 'message': 'Login successful'})
        else:
            return Response({'status': 'error', 'message': 'User is not an admin'}, status=403)
    else:
        return Response({'status': 'error', 'message': 'Invalid credentials'}, status=401)

class EmployeePersonalDetailsViewSet(viewsets.ModelViewSet):
    queryset = EmployeePersonalDetails.objects.all()
    serializer_class = EmployeePersonalDetailsSerializer

class EmployeeVehicleDetailsViewSet(viewsets.ModelViewSet):
    queryset = EmployeeVehicleDetails.objects.all()
    serializer_class = EmployeeVehicleDetailsSerializer

@api_view(['GET'])
def export_employee_data(request):
    # Create workbook and sheets
    wb = openpyxl.Workbook()
    
    # Sheet 1: Personal Details
    ws1 = wb.active
    ws1.title = "Personal Details"
    headers1 = ["Employee ID", "Name", "Mobile Number", "Email Address", "Shift", "Team"]
    ws1.append(headers1)
    
    for emp in EmployeePersonalDetails.objects.all():
        ws1.append([emp.employee_id, emp.name, emp.mobile_number, emp.email_address, emp.shift, emp.team])
    
    # Sheet 2: Vehicle Details
    ws2 = wb.create_sheet(title="Vehicle Details")
    headers2 = ["Vehicle Number", "Employee ID", "Type of Vehicle", "Pass Type"]
    ws2.append(headers2)
    
    for veh in EmployeeVehicleDetails.objects.all():
        ws2.append([veh.vehicle_number, veh.employee_id.employee_id, veh.type_of_vehicle, veh.pass_type])
    
    # Prepare response
    buffer = BytesIO()
    wb.save(buffer)
    buffer.seek(0)
    
    response = HttpResponse(
        buffer,
        content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
    response['Content-Disposition'] = 'attachment; filename=employee_data.xlsx'
    
    return response
