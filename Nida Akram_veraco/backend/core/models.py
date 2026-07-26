from django.db import models


class TimeStampedModel(models.Model):
    """Abstract base: adds created/updated timestamps to any model that needs them."""
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class SiteSettings(models.Model):
    """Singleton-style model for global site config, editable from the admin."""
    announcement_text = models.CharField(max_length=200, blank=True,
        default="Complimentary shipping on orders over $150")
    contact_email = models.EmailField(default="hello@veraandco.com")
    instagram_url = models.URLField(blank=True)

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return "Vera & Co. Site Settings"
