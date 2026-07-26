from rest_framework.routers import DefaultRouter
from .views import ScentFamilyViewSet, CollectionViewSet, ProductViewSet

router = DefaultRouter()
router.register('scent-families', ScentFamilyViewSet, basename='scent-family')
router.register('collections', CollectionViewSet, basename='collection')
router.register('products', ProductViewSet, basename='product')

urlpatterns = router.urls
