from rest_framework import viewsets, permissions
from django_filters.rest_framework import DjangoFilterBackend
from .models import ScentFamily, Collection, Product
from .serializers import (
    ScentFamilySerializer, CollectionSerializer,
    ProductListSerializer, ProductDetailSerializer,
)


class ScentFamilyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ScentFamily.objects.all()
    serializer_class = ScentFamilySerializer
    permission_classes = [permissions.AllowAny]


class CollectionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Collection.objects.all()
    serializer_class = CollectionSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    /api/products/            — list, filterable by ?scent_family=, ?collections=, ?is_best_seller=
    /api/products/{slug}/     — detail
    Supports ?search=<name|description> and ?ordering=starting_price,-created_at
    """
    queryset = Product.objects.filter(is_active=True).select_related('scent_family').prefetch_related('images', 'variants', 'collections')
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'
    filterset_fields = ['scent_family', 'collections', 'is_best_seller', 'is_limited_edition']
    search_fields = ['name', 'short_description', 'description', 'top_notes', 'heart_notes', 'base_notes']
    ordering_fields = ['created_at', 'name']

    def get_serializer_class(self):
        if self.action == 'list':
            return ProductListSerializer
        return ProductDetailSerializer
