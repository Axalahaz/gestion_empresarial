from rest_framework import viewsets
from django.db.models import Max
from .models import (
    Empleado, Departamento, Proyecto, Empleado_Proyecto,
    Departamento_Sucursal, Sucursal, Puesto, Rol
)
from .serializers import (
    EmpleadoSerializer, DepartamentoSerializer, ProyectoSerializer,
    Empleado_ProyectoSerializer, Departamento_SucursalSerializer,
    SucursalSerializer, PuestoSerializer, RolSerializer
)

class EmpleadoViewSet(viewsets.ModelViewSet):
    # .object -> punto de acceso que Django para hacer consultas a BD
    # .all -> SELECT * FROM apiapp_empleado
    queryset = Empleado.objects.all().order_by('codigo')
    serializer_class = EmpleadoSerializer
    """ El serializer_class indica qué serializer se debe usar 
    para convertir los objetos del modelo en datos JSON y viceversa. 
    """

    def perform_create(self, serializer):
        """
        Si el usuario NO especifica un código, se genera uno automáticamente
        según el último 'codigo' registrado.
        Si sí lo especifica, se usa el que viene (salvo que sea duplicado).
        """
        codigo = serializer.validated_data.get('codigo', None)
        
        if codigo is None or codigo == "":
            ultimo_codigo = Empleado.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            nuevo_codigo = ultimo_codigo + 1
            serializer.save(codigo=nuevo_codigo)
        else:
            serializer.save()

class DepartamentoViewSet(viewsets.ModelViewSet):
    queryset = Departamento.objects.all().order_by('codigo')
    serializer_class = DepartamentoSerializer
    
    def perform_create(self, serializer):
        
        codigo = serializer.validated_data.get('codigo', None)
        
        if codigo is None or codigo == "":
            ultimo_codigo = Departamento.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            nuevo_codigo = ultimo_codigo + 1
            serializer.save(codigo=nuevo_codigo)
        else:
            serializer.save()

class ProyectoViewSet(viewsets.ModelViewSet):
    queryset = Proyecto.objects.all().order_by('codigo')
    serializer_class = ProyectoSerializer
    
    def perform_create(self, serializer):
        
        codigo = serializer.validated_data.get('codigo', None)
        
        if codigo is None or codigo == "":
            ultimo_codigo = Proyecto.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            nuevo_codigo = ultimo_codigo + 1
            serializer.save(codigo=nuevo_codigo)
        else:
            serializer.save()

class SucursalViewSet(viewsets.ModelViewSet):
    queryset = Sucursal.objects.all().order_by('codigo')
    serializer_class = SucursalSerializer
    
    def perform_create(self, serializer):
        
        codigo = serializer.validated_data.get('codigo', None)
        
        if codigo is None or codigo == "":
            ultimo_codigo = Sucursal.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            nuevo_codigo = ultimo_codigo + 1
            serializer.save(codigo=nuevo_codigo)
        else:
            serializer.save()

class PuestoViewSet(viewsets.ModelViewSet):
    queryset = Puesto.objects.all().order_by('codigo')
    serializer_class = PuestoSerializer

    def perform_create(self, serializer):
        codigo = serializer.validated_data.get('codigo', None)

        if codigo is None or codigo == "":
            ultimo = Puesto.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            serializer.save(codigo=ultimo + 1)
        else:
            serializer.save()

class RolViewSet(viewsets.ModelViewSet):
    queryset = Rol.objects.all().order_by('codigo')
    serializer_class = RolSerializer

    def perform_create(self, serializer):
        codigo = serializer.validated_data.get('codigo', None)

        if codigo is None or codigo == "":
            ultimo = Rol.objects.aggregate(Max('codigo'))['codigo__max'] or 0
            serializer.save(codigo=ultimo + 1)
        else:
            serializer.save()

class Departamento_SucursalViewSet(viewsets.ModelViewSet):
    queryset = Departamento_Sucursal.objects.all().order_by('id')
    serializer_class = Departamento_SucursalSerializer
    
class Empleado_ProyectoViewSet(viewsets.ModelViewSet):
    queryset = Empleado_Proyecto.objects.all().order_by('id')
    serializer_class = Empleado_ProyectoSerializer
    