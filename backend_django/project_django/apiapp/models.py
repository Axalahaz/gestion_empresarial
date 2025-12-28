from django.db import models

class Empleado(models.Model): 
    # por defecto crea tabla apiapp_empleado
    id = models.AutoField(primary_key=True) # ID interno, autoincremental
    codigo = models.IntegerField(unique=True)  # Código visible
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    rol = models.ForeignKey(
        'Rol',
        on_delete=models.PROTECT,
        db_column='rol_id'
    )
    puesto = models.ForeignKey(
        'Puesto',
        on_delete=models.PROTECT,
        db_column='puesto_id'
    )
    salario = models.DecimalField(max_digits=12, decimal_places=2)
    departamento = models.ForeignKey(
        'Departamento',
        on_delete=models.PROTECT,
        db_column='departamento_id'
    )
    sucursal = models.ForeignKey(
        'Sucursal',
        on_delete=models.PROTECT,
        db_column='sucursal_id'
    )

    def __str__(self):
        return f"{self.apellido}, {self.nombre} "
    
    # Instruccion extra de cómo debe comportarse o mapearse ese modelo.
    class Meta:
        db_table = 'empleados'  # tabla existente
        managed = False # solo puede leer/escribir datos, no permite modificaciones estructurales
        ordering = ['codigo'] # orden ascendente

class Rol(models.Model):
    id = models.AutoField(primary_key=True)
    codigo = models.IntegerField(unique=True)
    nombre = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.nombre

    class Meta:
        db_table = 'roles'
        managed = False
        ordering = ['codigo']

class Puesto(models.Model):
    id = models.AutoField(primary_key=True)
    codigo = models.IntegerField(unique=True)
    nombre = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre

    class Meta:
        db_table = 'puestos'
        managed = False
        ordering = ['codigo']


class Sucursal(models.Model): 
    id = models.AutoField(primary_key=True) 
    codigo = models.IntegerField(unique=True)  
    nombre = models.CharField(max_length=100)
    direccion = models.CharField(max_length=255)
    ciudad = models.CharField(max_length=100)
    telefono = models.CharField(max_length=50)
    email = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.nombre} - {self.direccion}"
    
    class Meta:
        db_table = 'sucursales'  
        managed = False 
        ordering = ['codigo'] 

class Departamento(models.Model): 
    id = models.AutoField(primary_key=True) 
    codigo = models.IntegerField(unique=True)  
    nombre = models.CharField(max_length=100)
    descripcion = models.CharField(max_length=255)
    presupuesto_anual = models.DecimalField(max_digits=12, decimal_places=2)
    fecha_creacion = models.DateField()  # NO auto_now_add porque viene en datos reales
    
    def __str__(self):
        return f"{self.nombre} - {self.descripcion}"
    
    class Meta:
        db_table = 'departamentos'  
        managed = False 
        ordering = ['codigo'] 

class Proyecto(models.Model): 
    id = models.AutoField(primary_key=True) 
    codigo = models.IntegerField(unique=True)  
    nombre = models.CharField(max_length=100)
    descripcion = models.CharField(max_length=255)
    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()
    presupuesto = models.DecimalField(max_digits=12, decimal_places=2)
    
    def __str__(self):
        return f"{self.nombre} - {self.descripcion}"
    
    class Meta:
        db_table = 'proyectos'  
        managed = False 
        ordering = ['codigo'] 

class Departamento_Sucursal(models.Model):
    id = models.AutoField(primary_key=True)
    departamento = models.ForeignKey(
        'Departamento', 
        on_delete=models.CASCADE,
        db_column='departamento_id'
    )
    sucursal = models.ForeignKey(
        'Sucursal',
        on_delete=models.CASCADE,
        db_column='sucursal_id'
    )
    class Meta:
        db_table = 'departamentos_sucursales'
        managed = False  
        unique_together = ('departamento', 'sucursal')
        ordering = ['id'] 

class Empleado_Proyecto(models.Model):
    id = models.AutoField(primary_key=True)
    empleado = models.ForeignKey(
        'Empleado',
        on_delete=models.CASCADE,
        db_column='empleado_id'
    )
    proyecto = models.ForeignKey(
        'Proyecto',
        on_delete=models.CASCADE,
        db_column='proyecto_id'
    )

    class Meta:
        db_table = 'empleados_proyectos'
        managed = False  
        unique_together = ('empleado', 'proyecto')
        ordering = ['id'] 

