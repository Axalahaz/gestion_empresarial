# BD con MySQL

### Crear BD a partir del archivo database.sql.

*Comprobar si existe la BD en el sistema. Abrir el cmd del sistema:*
```bash
mysql -u tu-usuario -p
# escribis contraseña
SHOW DATABASES; # entre todas tiene que estar la tuya
```
> Si te tira error el primer comando, es que MySQL no esta configurado para usar en los comandos de windows y por eso Django no puede acceder a la BD.

> Tenés que buscar dónde se instaló MySQL/ -> abrir MySQL Server X.X/ -> abrir la carpeta bin/ -> copiar la url. (Por lo general: C:\Program Files\MySQL\MySQL Server X.X\bin)

*Configurar MySQL en el PATH de Windows:*

1. Abrí Panel de Control → Sistema → Configuración avanzada del sistema → Variables de entorno.
2. Buscá la variable Path en Variables del sistema y hacé clic en Editar.
3. Agregá la ruta donde lo tengas instalado:
```bash
C:\Program Files\MySQL\MySQL Server X.X\bin 
```
4. Guardá todo y abrí una nueva CMD de windows.
5. Proba:
```bash
mysql --version
```
- Si devuelve la versión de MySQL, ya está en el PATH.
- Ahora python manage.py dbshell debería funcionar.

---
*Modelo provisional de la estructura de la BD*

- Departamento puede ser responsable de varias sucursales
- Sucursales puede depender de varios departamentos
> Por eso se crea tabla intermedia que clarifica la relacion muchos a muchos
> Se especifica que no se pueden repetir las relaciones. Depa 1 - Suc 1 no se puede repetir

- Empleados pueden ser de departamento o de sucursales
> La logica se tiene que establecer en el front y el back

- Un proyecto puede estar formado por varios empleados
- Un empleado puede estar en varios proyectos
> Por eso se crea tabla intermedia que clarifica la relacion muchos a muchos
> Se especifica que no se pueden repetir las relaciones