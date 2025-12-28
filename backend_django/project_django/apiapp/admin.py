from django.contrib import admin
from .models import (
    Empleado, Rol, Puesto, Proyecto,
    Empleado_Proyecto, Departamento,
    Departamento_Sucursal, Sucursal
)


@admin.register(Empleado)
class EmpleadoAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre', 'apellido', 'rol','puesto', 'salario', 'departamento', 'sucursal')

@admin.register(Proyecto)
class ProyectoAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre', 'descripcion', 'fecha_inicio', 'fecha_fin','presupuesto')

@admin.register(Departamento)
class DepartamentoAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre', 'descripcion', 'presupuesto_anual', 'fecha_creacion')

@admin.register(Sucursal)
class SucursalAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre', 'direccion', 'ciudad', 'telefono', 'email')



@admin.register(Rol)
class RolAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre')

@admin.register(Puesto)
class PuestoAdmin(admin.ModelAdmin):
    list_display = ('id', 'codigo', 'nombre')
    
@admin.register(Departamento_Sucursal)
class Departamento_SucursalAdmin(admin.ModelAdmin):
    list_display = (
        'id', 
        'departamento_nombre', 
        'departamento_descripcion', 
        'sucursal_nombre', 
        'sucursal_direccion'
    )

    def departamento_nombre(self, obj):
        return obj.departamento.nombre
    departamento_nombre.admin_order_field = 'departamento__nombre'
    departamento_nombre.short_description = 'Departamento'

    def departamento_descripcion(self, obj):
        return obj.departamento.descripcion
    departamento_descripcion.admin_order_field = 'departamento__descripcion'
    departamento_descripcion.short_description = 'Descripcion'

    def sucursal_nombre(self, obj):
        return obj.sucursal.nombre
    sucursal_nombre.admin_order_field = 'sucursal__nombre'
    sucursal_nombre.short_description = 'Sucursal'

    def sucursal_direccion(self, obj):
        return obj.sucursal.direccion
    sucursal_direccion.admin_order_field = 'sucursal__direccion'
    sucursal_direccion.short_description = 'Dirección'
    
@admin.register(Empleado_Proyecto)
class Empleado_ProyectoAdmin(admin.ModelAdmin):
    list_display = (
        'id', 
        'empleado_nombre', 
        'empleado_rol',
        'empleado_puesto',
        'proyecto_nombre', 
        'proyecto_descripcion', 
    )

    def empleado_nombre(self, obj):
        return obj.empleado.nombre
    empleado_nombre.admin_order_field = 'empleado__nombre'  # FK lookup
    empleado_nombre.short_description = 'Empleado'

    def empleado_rol(self, obj):
        return obj.empleado.rol
    empleado_rol.admin_order_field = 'empleado__rol'
    empleado_rol.short_description = 'Rol'

    def empleado_puesto(self, obj):
        return obj.empleado.puesto
    empleado_puesto.admin_order_field = 'empleado__puesto'
    empleado_puesto.short_description = 'Puesto'

    def proyecto_nombre(self, obj):
        return obj.proyecto.nombre
    proyecto_nombre.admin_order_field = 'proyecto__nombre'
    proyecto_nombre.short_description = 'Proyecto'
    
    def proyecto_descripcion(self, obj):
        return obj.proyecto.descripcion
    proyecto_descripcion.admin_order_field = 'proyecto__descripcion'
    proyecto_descripcion.short_description = 'Descripcion'
