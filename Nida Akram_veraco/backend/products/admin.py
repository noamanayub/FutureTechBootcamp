from django.contrib import admin
from .models import ScentFamily, Collection, Product, ProductVariant, ProductImage


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'scent_family', 'starting_price', 'in_stock', 'is_best_seller', 'is_active')
    list_filter = ('scent_family', 'is_active', 'is_best_seller', 'is_limited_edition', 'collections')
    search_fields = ('name', 'description', 'top_notes', 'heart_notes', 'base_notes')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductVariantInline, ProductImageInline]
    actions = ['mark_as_best_seller', 'deactivate_products']

    @admin.action(description="Mark selected products as Best Sellers")
    def mark_as_best_seller(self, request, queryset):
        queryset.update(is_best_seller=True)

    @admin.action(description="Deactivate selected products")
    def deactivate_products(self, request, queryset):
        queryset.update(is_active=False)


@admin.register(ScentFamily)
class ScentFamilyAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_featured')
    list_filter = ('is_featured',)
    prepopulated_fields = {'slug': ('name',)}
