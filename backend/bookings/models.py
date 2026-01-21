from django.db import models
from django.contrib.auth.models import User

class Booking(models.Model):
    USER_TYPE_CHOICES = [
        ('employee', 'Employee'),
        ('visitor', 'Visitor'),
    ]

    office = models.CharField(max_length=100)
    user_type = models.CharField(max_length=10, choices=USER_TYPE_CHOICES)
    
    # Employee Specific
    employee_id = models.CharField(max_length=50, blank=True, null=True)
    
    PASS_TYPE_CHOICES = [
        ('daily', 'Daily'),
        ('monthly', 'Monthly'),
        ('yearly', 'Yearly'),
    ]
    pass_type = models.CharField(max_length=10, choices=PASS_TYPE_CHOICES, default='daily')
    
    # Common
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    vehicle_type = models.CharField(max_length=20)
    vehicle_no = models.CharField(max_length=20)
    shift = models.CharField(max_length=20, blank=True)
    team = models.CharField(max_length=100, blank=True)
    
    # Visitor Specific
    purpose = models.CharField(max_length=200, blank=True, null=True)
    
    # Booking Details
    booking_date = models.CharField(max_length=50) # Storing as string for simplicity with frontend format initially
    time_slot = models.CharField(max_length=50)
    
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
        ('Cancelled', 'Cancelled'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    
    # Slot allocation
    allocated_slot = models.CharField(max_length=10, blank=True, null=True)
    rejection_reason = models.TextField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.booking_date} ({self.office})"

class Office(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.name}, {self.location}"

class AdminProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    admin_code = models.CharField(max_length=20, unique=True)
    office = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    mobile = models.CharField(max_length=20)
    shift = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.user.username} ({self.admin_code})"

class EmployeePersonalDetails(models.Model):
    employee_id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=100)
    mobile_number = models.CharField(max_length=20)
    email_address = models.EmailField()
    shift = models.CharField(max_length=20, blank=True)
    team = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f"{self.name} ({self.employee_id})"

class EmployeeVehicleDetails(models.Model):
    vehicle_number = models.CharField(max_length=20, primary_key=True)
    employee_id = models.ForeignKey(EmployeePersonalDetails, on_delete=models.CASCADE, related_name='vehicles')
    type_of_vehicle = models.CharField(max_length=20)
    pass_type = models.CharField(max_length=20, default='daily')

    def __str__(self):
        return f"{self.vehicle_number} ({self.type_of_vehicle}) - {self.pass_type}"
