# MAF Laser Calculator V2
Abrir index.html mediante un servidor estático (por ejemplo python -m http.server 8000). Ejecutar pruebas: node calculator.test.js.
## Uso
Seleccionar material y perfil, capturar longitud total de corte y área neta por pieza, cantidad y perforaciones. Confirmar si P1/P2/P3 son etapas acumulables; los perfiles sin datos de perforación requieren validación CAM. Las tarifas, margen, factor de tiempo, aprovechamiento e IVA iniciales son ilustrativos; no son costos aprobados. El costo por hora debe excluir conceptos agregados por separado. El mínimo y preparación se aplican por partida. El margen es sobre venta, no recargo sobre costo. 
Agregar partidas, guardar por cliente y folio, exportar CSV compatible con Excel o imprimir como PDF. Historial y tiempo real se almacenan en localStorage por navegador, sin sincronización ni autenticación. No guardar datos sensibles en equipos compartidos.
DXF: ASCII, círculos y polilíneas rectas cerradas, una pieza, unidades manuales. No valida intersecciones, duplicados, geometría 3D ni arcos; confirmar en CAM. Nesting rectangular por cuadrícula y orientación uniforme, no optimización de contornos. 
## Pendientes antes de producción
Validar los 19 perfiles y tarifas con MAF; probar en navegador y comparar con CAM y trabajos reales. Catálogo persistente editable, inventario/remanentes, nesting irregular, roles, backend autenticado, base de datos central y calibración automática requieren una fase posterior. El repositorio sigue público; no publicar costos reales ni información de clientes.
