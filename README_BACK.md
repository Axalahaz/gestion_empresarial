# Backend con Django y Django REST Framework

## Errores comunes

Si los modulos se muestran subrayados en amarillo -> *⚠ Verificar que Python apunta al ejecutable correcto ⚠*

En la terminal intergrada del project:
```bash
cd backend_django 
venv\Scripts\activate 
where python
```
Debería mostrarse la ruta del python.exe correspondiente a tu proyecto, por ejemplo: D:\Escritorio\...\backend_django\venv\Scripts\python.exe
Python 3.12.x
)

Configurar Visual Studio Code para usar ese intérprete:
1. Ctrl + Shift + P
2. Escribí: “Python: Select Interpreter”
3. Escribí: “backend_django\venv\Scripts\python.exe”

Ahora, VS Code debería reconocer correctamente las importaciones de todos los módulos del proyecto.

---

### Flujo completo Django REST Framework (DRF)

1. Modelo (models.py)
Define de dónde vienen los datos (en este caso, de la base de datos MySQL).
2. Serializer (serializers.py)
Traduce los datos del modelo ↔ JSON (para que el frontend React pueda leerlos).
3. ViewSet (views.py)
Define la lógica de acceso a los datos.
Si acá no conectás el queryset o el serializer_class, aunque tengas los datos en la BD, no se mostrarán.
4. Router (urls.py)
Solo conecta la vista con una ruta.
Es decir, router.register(r'empleados', EmpleadoViewSet, basename='empleado')
No se encarga de traer datos, solo expone los endpoints

--- 

### Estructura:
```bash
├── backend_django/                 # API y lógica del servidor
     ├── project_django/            # proyecto principal de Django
     |   ├── apiapp/                # aplicación Django
     │   │   ├── __pycache_/
     │   │   ├── migrations/
     │   │   ├── __init__.py
     │   │   ├── admin.py
     │   │   ├── apps.py
     │   │   ├── models.py
     │   │   ├── serializers.py
     │   │   ├── tests.py
     │   │   ├── urls.py
     │   │   └── views.py
     │   │
     │   ├── project_django/
     │   │   ├── __pycache_/
     │   │   ├── __init__.py
     │   │   ├── asgi.py
     │   │   ├── settings.py
     │   │   ├── urls.py
     │   │   └── wsgi.py
     │   └── manage.py
     |   
     ├── venv/                      # entorno virtual (Python)
     └── requirements.txt
```