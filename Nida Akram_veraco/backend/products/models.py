from django.db import models
from django.utils.text import slugify
from core.models import TimeStampedModel


class ScentFamily(models.Model):
    """e.g. Woody, Floral, Fresh, Amber — used for filtering in the shop."""
    name = models.CharField(max_length=50, unique=True)
    slug = models.SlugField(unique=True, blank=True)

    class Meta:
        verbose_name_plural = "Scent Families"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Collection(models.Model):
    """Curated groupings, e.g. 'The Botanical Edit' — used for storytelling pages."""
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField(blank=True)
    hero_image = models.ImageField(upload_to='collections/', blank=True, null=True)
    is_featured = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(TimeStampedModel):
    """A fragrance. Sizes are separate variant rows via ProductVariant."""
    name = models.CharField(max_length=150)
    slug = models.SlugField(unique=True, blank=True)
    short_description = models.CharField(max_length=255)
    description = models.TextField()
    scent_family = models.ForeignKey(ScentFamily, on_delete=models.SET_NULL, null=True, related_name='products')
    collections = models.ManyToManyField(Collection, blank=True, related_name='products')

    top_notes = models.CharField(max_length=255, blank=True)
    heart_notes = models.CharField(max_length=255, blank=True)
    base_notes = models.CharField(max_length=255, blank=True)
    ingredients = models.TextField(blank=True)

    is_active = models.BooleanField(default=True)
    is_best_seller = models.BooleanField(default=False)
    is_limited_edition = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    @property
    def starting_price(self):
        variant = self.variants.order_by('price').first()
        return variant.price if variant else None

    @property
    def in_stock(self):
        return self.variants.filter(stock_quantity__gt=0).exists()


class ProductVariant(models.Model):
    """A specific size/price/stock combination for a product (e.g. 50ml vs 100ml)."""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='variants')
    size_ml = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=8, decimal_places=2)
    sku = models.CharField(max_length=50, unique=True)
    stock_quantity = models.PositiveIntegerField(default=0)

    class Meta:
        unique_together = ('product', 'size_ml')
        ordering = ['size_ml']

    def __str__(self):
        return f"{self.product.name} — {self.size_ml}ml"


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/')
    alt_text = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['display_order']

    def __str__(self):
        return f"Image for {self.product.name}"
