// RF-09, §4.1. El escenario proporciona los perfiles y las autorizaciones.
export type Accion = 'consultar' | 'modelar' | 'simular' | 'aprobar' | 'eliminar' | 'proponer'
const matriz = {
  direccion: ['consultar', 'simular', 'aprobar', 'eliminar'],
  administrador: ['consultar', 'modelar', 'simular'],
  dueno: ['consultar', 'modelar', 'simular', 'aprobar'],
  analista: ['consultar', 'modelar', 'simular'],
  supervisor: ['consultar', 'simular'],
  auditor: ['consultar'],
  agente: ['consultar', 'simular'],
} satisfies Record<string, Accion[]>

export interface Perfil {
  id: string
  rol: keyof typeof matriz
  procesos: readonly string[]
}

export interface Solicitud {
  perfil: Perfil
  proceso: string
  version: string
  accion: Accion
  autor?: string
  delegacion?: {
    emisor: Perfil
    administrador: string
    proceso: string
    version: string
  }
}

const denegar = (motivo: string) => ({ permitido: false, motivo })

export function evaluarPermiso({ perfil, proceso, version, accion, autor, delegacion }: Solicitud) {
  if (!perfil.id.trim() || !proceso.trim() || !version.trim() || !Object.hasOwn(matriz, perfil.rol))
    return denegar('Perfil o recurso sin identificar')
  if (!perfil.procesos.includes(proceso)) return denegar('Proceso fuera de ámbito')
  if (accion === 'aprobar') {
    if (!autor?.trim()) return denegar('Falta identificar al autor')
    if (autor.trim() === perfil.id.trim()) return denegar('Autoaprobación prohibida')
  }
  if (accion === 'eliminar' && perfil.rol === 'administrador') {
    if (delegacion?.emisor.rol !== 'direccion' || !delegacion.emisor.id.trim()
      || !delegacion.emisor.procesos.includes(proceso)
      || delegacion.administrador !== perfil.id || delegacion.proceso !== proceso
      || delegacion.version !== version)
      return denegar('Falta autorización específica de Dirección')
    return { permitido: true, motivo: 'Eliminación delegada por Dirección' }
  }
  if (accion === 'modelar' && perfil.rol === 'agente')
    return denegar('El agente solo puede proponer cambios')
  const permisos: readonly Accion[] = matriz[perfil.rol]
  if (accion === 'proponer' && (perfil.rol === 'agente' || permisos.includes('modelar')))
    return { permitido: true, motivo: 'Propuesta sujeta a revisión humana' }
  return permisos.includes(accion)
    ? { permitido: true, motivo: 'Acción permitida por rol y ámbito' }
    : denegar('El rol no permite esta acción')
}
