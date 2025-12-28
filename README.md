# Sistema de Gestión Integral

Proyecto full stack. Tecnologias:

1. Frontend:
    - React | Vite | React Bootstrap | React Icons
2. Backend: 
    - Django | Django REST Framework
3. Autenticacion: 
    - JWT
4. Base de datos: 
    - MySQL

![alt text](./img_README/gestion_empleados.jpg)

---
### Estructura general
```bash
Proyecto_Seminario_Web/
├── backend_django/ # API y lógica del servidor
├── frontend_react/ # interfaz de usuario con React
├── README.md
└── empresa_database.sql # diseño de base de datos (opcional)
```

# Instalación general

En la carpeta deseada, ejemplo:

![alt text](./img_README/image.png)

Click en la url -> borrar -> escribir cmd y ENTER. Se abre la consola de comandos del sistema.

### 1. Clonar repositorio:
```bash
git clone https://github.com/Axalahaz/gestion_empresarial.git # te clona la carpeta
cd Proyecto_Seminario_Web   # abrimos la carpeta
```

### 2. Visualizar que el clonado se haya ejecutado correctamente:
```bash
dir /a   # en cmd de windows
```
> Corroborar que aparezca la carpeta .git y que las carpetas sean iguales a las del proyecto en git.

### 3. Configurar el backend 📌 :

*A. Creo entorno virtual:*
```bash
cd backend_django
python -m venv venv
venv\Scripts\activate       # Windows:  (venv) c:\...
# source venv/bin/activate  # Linux/macOS
```
*B. Instalo dependencias:*
```bash
python -m pip install --upgrade pip  # actualizamos pip a la version mas actual
pip install -r requirements.txt      # el archivo viene con el clonado
```
> Corroboramos con el comando 'pip freeze' las dependencias instaladas.

> -> ⚠ ⚠ Si en los archivos el codigo los modulos se muestran subrayados en amarillo seguir pasos del README_BACK.md

*C. Configurar la BD a usar con los datos propios*
```bash
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'crud_empleados',  # Al nombre de la base de datos instalada
        'USER': 'root',            # Usuario de MySQL
        'PASSWORD': '',        # Contraseña de MySQL si tiene otra editar el setting.py y cambiar
        'HOST': '127.0.0.1',
        'PORT': '3306',            # Al puerto con el que configuraste MySQL
    }
}
```
*D. Creacion usuario y contraseña para /adim*
```bash
cd project_django
python manage.py migrate # ejecuta las migraciones pendientes y aplica los cambios en la base de datos

python manage.py createsuperuser # no necesita migrar porque ya usa codigo previo
# user= admin
# mail= admin@admin.com
# pass= 1234

python manage.py shell 
from django.contrib.auth.models import User # verificamos que se creo correctamentr
User.objects.filter(is_superuser=True)      # Lista de usuarios creados
ctrl + z  (ENTER) 
```
> -> ⚠ ⚠ Si en los archivos el codigo los modulos tiran error o se muestran subrayados en amarillo seguir pasos del README_BACK.md


*E. Verificar que se conexta a la BD:*
```bash
python manage.py dbshell
SELECT DATABASE(); # confirmas que se conecto a la bd correspondiente
show tables;
select * from empleados; # confirmas si tiene datos
exit; # para salir de mysql o 'quit;'
```
> -> ⚠ ⚠ Si da error seguir pasos del README_BD.md 

*F. Levantar servidor:*
```bash
# estando en C:\Users\GB\proyecto_seminario_web\backend_django\project_django
python manage.py runserver # http://127.0.0.1:8000/
ctrl + c                   # para finalizar ejecucion
cd ..                      # para volver a la carpeta de Backend_Django
venv\Scripts\deactivate    # para salir del entorno
```

---

*⚠ ⚠ Cada cambio futuro que se realice para modificar o agregar codigo hay que migrarlo nuevamente ⚠ ⚠*

*⚠ ⚠ Con cada migracion se resetea el superusuario por lo que hay que volver a crearlo ⚠ ⚠*
```bash
cd project_django
python manage.py makemigrations             # Revisa todas las aplicaciones registradas en INSTALLED_APPS (dentro de tu settings.py) y genera archivos en la carpeta migrations/ de cada aplicación y busca si hubo cambios en los modelos (models.py).
python manage.py migrate
# python manage.py makemigrations apiapp    # Fuerza migración solo en la indicada, sin tocar el resto.
# python manage.py migrate 
python manage.py createsuperuser 
```


### 4. Configuracion del Frontend 📌 : 

> -> ⚠ ⚠ Atencion!!!
Para que funcionen los comandos npm hay que:
- Instalar Node.js (https://nodejs.org/es/download) version LTS que es estable en formato .msi. En la instalacion podes marcar “Add to PATH”: Esto agrega automáticamente node a las variables de entorno del sistema.
- Verificar que se instalo correctamente:
    1. Abrí Panel de Control → Sistema → Acerca de -> Configuración avanzada del sistema → Variables de entorno.
    2. Buscá la variable Path en Variables del sistema y hacé clic en Editar.
    3. Tiene que aparecer C:\Program Files\nodejs\, sino hay que agregarlo manualmente.
    4. Selecciona Nuevo y pegar (si lo instalaste en el disco C:\)         
    ```bash
    C:\Program Files\nodejs\
    ```
- Verificar configuracion usando cmd de windows:
    ```bash
    node -v
    npm -v
    ```

Vuelvo a la carpeta principal del proyecto.

*A. Instalo dependencias:*
```bash
cd ..               # vuelvo a la carpeta principal del proyecto
cd frontend_react
npm install         # solo descarga dependencias: react , react-dom
npm i bootstrap react-bootstrap react-icons jwt-decode # jwt-decode -> deteccion de vto del token
```
*B. Levanto servidor:*
```bash
npm run dev
q + enter # para finalizar ejecucion en cmd windows
# ctr + c # para finalizar ejecucion en terminal Visual Studio
```

En el archivo README_FRONT.md se muestra la estructura del frontend.

---

### Automatizacion del levantamiento de los servidores.
*Desde un ejecutable generico:*
- run_proyecto_react_django.bat

Este archivo ejecuta automáticamente todas las acciones necesarias para iniciar los servidores del proyecto (tanto React como Django). Al cerrarse, finaliza la ejecución de ambos servicios.

---



