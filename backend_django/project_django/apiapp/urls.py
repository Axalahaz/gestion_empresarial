from rest_framework import routers
from .views import (
    EmpleadoViewSet,
    DepartamentoViewSet,
    ProyectoViewSet,
    SucursalViewSet,
    PuestoViewSet,
    RolViewSet,
    Empleado_ProyectoViewSet,
    Departamento_SucursalViewSet
)

router = routers.DefaultRouter()
router.register(r'empleados', EmpleadoViewSet)
router.register(r'departamentos', DepartamentoViewSet)
router.register(r'sucursales', SucursalViewSet)
router.register(r'puestos', PuestoViewSet)
router.register(r'roles', RolViewSet)
router.register(r'proyectos', ProyectoViewSet)
router.register(r'empleados_proyectos', Empleado_ProyectoViewSet)
router.register(r'departamentos_sucursales', Departamento_SucursalViewSet)

urlpatterns = router.urls