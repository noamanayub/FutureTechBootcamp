from rest_framework import serializers
from .models import Cart, CartItem
from products.serializers import ProductVariantSerializer
from products.models import ProductVariant


class CartItemSerializer(serializers.ModelSerializer):
    variant_detail = ProductVariantSerializer(source='variant', read_only=True)
    line_total = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = CartItem
        fields = ['id', 'variant', 'variant_detail', 'quantity', 'line_total']

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

    def validate(self, attrs):
        variant = attrs.get('variant') or getattr(self.instance, 'variant', None)
        quantity = attrs.get('quantity', getattr(self.instance, 'quantity', 1))
        if variant and quantity > variant.stock_quantity:
            raise serializers.ValidationError(
                f"Only {variant.stock_quantity} left in stock for {variant}."
            )
        return attrs


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = Cart
        fields = ['id', 'items', 'subtotal', 'updated_at']
