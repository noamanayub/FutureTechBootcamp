from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Address


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'email', 'newsletter_opt_in', 'is_staff', 'date_joined')
    list_filter = ('newsletter_opt_in', 'is_staff', 'is_active')


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'user', 'city', 'country', 'address_type', 'is_default')
    list_filter = ('address_type', 'country')
