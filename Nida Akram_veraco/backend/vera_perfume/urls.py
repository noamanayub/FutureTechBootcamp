"""
Vera & Co. — root URL configuration.

/admin/                Django admin
/api/auth/             Registration + JWT login/refresh (users app)
/api/products/  etc.   Products, scent families, collections (products app)
/api/cart/              Authenticated cart (cart app)
/api/docs/              Swagger UI (drf-yasg)

Other apps (orders, wishlist, reviews, blog, newsletter) are scaffolded with
models + admin now; wire their serializers/views/urls the same way as
products/cart when you build out those flows.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
    openapi.Info(
        title="Vera & Co. API",
        default_version='v1',
        description="REST API for the Vera & Co. luxury fragrance e-commerce platform.",
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/auth/', include('users.urls')),
    path('api/', include('products.urls')),
    path('api/', include('cart.urls')),

    path('api/docs/', schema_view.with_ui('swagger', cache_timeout=0), name='api-docs'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
