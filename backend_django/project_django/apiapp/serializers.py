from rest_framework import serializers
from .models import (
    Empleado, Departamento, Proyecto, Sucursal,
    Departamento_Sucursal, Empleado_Proyecto,
    Puesto, Rol
)

class EmpleadoSerializer(serializers.ModelSerializer):
    # Campos para actualizar relaciones mediante IDs
    # permite Enviar { empleado: 1, proyecto: 2, rol: 3 } en el PUT/POST.
    rol = serializers.PrimaryKeyRelatedField(queryset=Rol.objects.all())
    puesto = serializers.PrimaryKeyRelatedField(queryset=Puesto.objects.all())
    departamento = serializers.PrimaryKeyRelatedField(queryset=Departamento.objects.all())
    sucursal = serializers.PrimaryKeyRelatedField(queryset=Sucursal.objects.all())
    
    # si no viene el campo codigo, no lo trates como un error
    codigo = serializers.IntegerField(required=False) 
    
    # Campos de solo lectura para mostrar los nombres
    # permite Seguir viendo { empleado_nombre: "Juan", proyecto_nombre: "Proyecto X", rol_nombre: "Líder" }
    rol_nombre = serializers.StringRelatedField(source='rol', read_only=True)
    puesto_nombre = serializers.StringRelatedField(source='puesto', read_only=True)
    departamento_nombre = serializers.StringRelatedField(source='departamento', read_only=True)
    sucursal_nombre = serializers.StringRelatedField(source='sucursal', read_only=True)
    
    
    class Meta:
        model = Empleado
        fields = [
            'id',
            'codigo',
            'nombre',
            'apellido',
            'rol',
            'rol_nombre',
            'puesto',
            'puesto_nombre',
            'departamento',
            'departamento_nombre',
            'sucursal',
            'sucursal_nombre',
            'salario'
        ]
        
    # Validación para que el código sea único
    def validate_codigo(self, value):
        # self.instance es el objeto que se está editando
        qs = Empleado.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value
    """ 
    Si da error devuelve un HTTP 400 con json:
    {"codigo": ["Este código ya esta registrado."]}
    """

class RolSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(required=False)

    class Meta:
        model = Rol
        fields = '__all__'

    def validate_codigo(self, value):
        # self.instance es el objeto que se está editando
        qs = Empleado.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value

class PuestoSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(required=False)

    class Meta:
        model = Puesto
        fields = '__all__'

    def validate_codigo(self, value):
        # self.instance es el objeto que se está editando
        qs = Empleado.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value

class DepartamentoSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(required=False) 
        
    class Meta:
        model = Departamento
        fields = '__all__'
        
    def validate_codigo(self, value):
        # self.instance es el objeto que se está editando
        qs = Empleado.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value

class ProyectoSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(required=False)

    class Meta:
        model = Proyecto
        fields = '__all__'

    def validate_codigo(self, value):
        qs = Proyecto.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value

class SucursalSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(required=False) 
        
    class Meta:
        model = Sucursal
        fields = '__all__'
        
    def validate_codigo(self, value):
        # self.instance es el objeto que se está editando
        qs = Empleado.objects.filter(codigo=value)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)
        if qs.exists():
            raise serializers.ValidationError("Este código ya está registrado.")
        return value



class Departamento_SucursalSerializer(serializers.ModelSerializer):
    
    # Campos para actualizar relaciones mediante IDs
    departamento = serializers.PrimaryKeyRelatedField(queryset=Departamento.objects.all())
    sucursal = serializers.PrimaryKeyRelatedField(queryset=Sucursal.objects.all())

    # Campos de solo lectura para mostrar nombres
    departamento_nombre = serializers.CharField(source='departamento.nombre', read_only=True)
    departamento_descripcion = serializers.CharField(source='departamento.descripcion', read_only=True)
    sucursal_nombre = serializers.CharField(source='sucursal.nombre', read_only=True)
    sucursal_direccion = serializers.CharField(source='sucursal.direccion', read_only=True)
    class Meta:
        model = Departamento_Sucursal
        fields = [
            'id',
            'departamento',
            'sucursal',
            'departamento_nombre',
            'sucursal_nombre',
            'departamento_descripcion',
            'sucursal_direccion',
        ]

    # Validación compuesta: empleado + proyecto deben ser únicos
    def validate(self, data):
        departamento = data.get('departamento')
        sucursal = data.get('sucursal')

        qs = Departamento_Sucursal.objects.filter(
            departamento=departamento,
            sucursal=sucursal
        )

        if self.instance:
            qs = qs.exclude(id=self.instance.id)

        if qs.exists():
            raise serializers.ValidationError(
                "Este departamento ya está asignado a esta sucursal."
            )
        return data
    
class Empleado_ProyectoSerializer(serializers.ModelSerializer):
    # Campos para actualizar relaciones mediante IDs
    empleado = serializers.PrimaryKeyRelatedField(queryset=Empleado.objects.all())
    proyecto = serializers.PrimaryKeyRelatedField(queryset=Proyecto.objects.all())
    
    proyecto_nombre = serializers.CharField(source='proyecto.nombre', read_only=True)
    proyecto_descripcion = serializers.CharField(source='proyecto.descripcion', read_only=True)
    
    empleado_nombre = serializers.CharField(source='empleado.nombre', read_only=True)
    rol_nombre = serializers.CharField(source='empleado.rol.nombre', read_only=True)
    puesto_nombre = serializers.CharField(source='empleado.puesto.nombre', read_only=True)
    
    
    class Meta:
        model = Empleado_Proyecto
        fields = [
            'id',
            'empleado',
            'proyecto',
            'empleado_nombre',
            'proyecto_nombre',
            'rol_nombre',
            'puesto_nombre',
            'proyecto_descripcion',
        ]

    # Validación compuesta: empleado + proyecto deben ser únicos
    def validate(self, data):
        empleado = data.get('empleado')
        proyecto = data.get('proyecto')

        qs = Empleado_Proyecto.objects.filter(
            empleado=empleado,
            proyecto=proyecto
        )

        # Excluir la instancia actual si estamos editando
        if self.instance:
            qs = qs.exclude(id=self.instance.id)

        if qs.exists():
            raise serializers.ValidationError(
                "Este empleado ya está asignado a este proyecto."
            )
        
        return data  # MUY IMPORTANTE devolver datadef validate(self, data):
        empleado = data.get('empleado')
        proyecto = data.get('proyecto')

        qs = Empleado_Proyecto.objects.filter(
            empleado=empleado,
            proyecto=proyecto
        )

        # Excluir la instancia actual si estamos editando
        if self.instance:
            qs = qs.exclude(id=self.instance.id)

        if qs.exists():
            raise serializers.ValidationError(
                "Este empleado ya está asignado a este proyecto."
            )
        
        return data  # MUY IMPORTANTE devolver data