import uuid

from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models
from django.utils.text import slugify

from hanypay.utils import generate_verification_token
from users.manage import CustomUserManager

class CustomUser(AbstractBaseUser, PermissionsMixin):
    
    ROLE_CHOICES = [
        ('admin', 'Administrator'),
        ('staff', 'Staff'),
        ('user', 'User'),
    ]
    COUNTRY_CHOICES = [
        ('cameroon', 'Cameroon'),
        ('central_africa_republic', 'Central Africa Republic'),
        ('congo', 'Congo'),
        ('equatorial_guinea', 'Equatorial Guinea'),
        ('gabon', 'Gabon'),
        ('tchad', 'Tchad'),
    ]
    
    uid = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    slug = models.SlugField(unique=True, editable=False)
    first_name = models.CharField(max_length=255)
    last_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, blank=True, null=True, unique=True)
    country = models.CharField(max_length=100, choices=COUNTRY_CHOICES, default='cameroon')
    email_verified = models.BooleanField(default=False)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='user')
    email_verification_token = models.CharField(max_length=10, unique=True)
    avatar = models.ImageField(upload_to='users/avatars/', blank=True, null=True)
    city = models.CharField(max_length=255, blank=True, null=True)
    zip_code = models.CharField(max_length=10, blank=True, null=True)
    address = models.CharField(max_length=255, blank=True, null=True)
    auth_card = models.ImageField(upload_to='users/auth_card/', blank=True, null=True)
    is_staff = models.BooleanField(default=False)
    is_seller = models.BooleanField(default=False)
    is_customer = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    objects = CustomUserManager()
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []
    
    def __str__(self):
        return self.email
    
    @property
    def fullname(self):
        return f'{self.first_name} {self.last_name}'

    def save(self, *args, **kwargs):
        self.email_verification_token = generate_verification_token()
        self.slug = slugify(self.uid)
        return super(CustomUser, self).save(*args, **kwargs)