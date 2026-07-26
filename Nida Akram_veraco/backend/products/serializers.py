from rest_framework import serializers
from .models import ScentFamily, Collection, Product, ProductVariant, ProductImage


class ScentFamilySerializer(serializers.ModelSerializer):
    class Meta:
        model = ScentFamily
        fields = ['id', 'name', 'slug']


class CollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Collection
        fields = ['id', 'name', 'slug', 'description', 'hero_image', 'is_featured']


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ['id', 'size_ml', 'price', 'sku', 'stock_quantity']


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'alt_text', 'display_order']


class ProductListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for the Shop grid — avoids over-fetching notes/description."""
    scent_family = ScentFamilySerializer(read_only=True)
    starting_price = serializers.DecimalField(max_digits=8, decimal_places=2, read_only=True)
    thumbnail = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'short_description', 'scent_family',
                  'starting_price', 'is_best_seller', 'thumbnail', 'in_stock']

    def get_thumbnail(self, obj):
        first_image = obj.images.first()
        return first_image.image.url if first_image else None


class ProductDetailSerializer(serializers.ModelSerializer):
    """Full serializer for the PDP — includes variants, images, notes, ingredients."""
    scent_family = ScentFamilySerializer(read_only=True)
    collections = CollectionSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'short_description', 'description',
            'scent_family', 'collections', 'top_notes', 'heart_notes', 'base_notes',
            'ingredients', 'variants', 'images', 'is_best_seller', 'is_limited_edition',
        ]
