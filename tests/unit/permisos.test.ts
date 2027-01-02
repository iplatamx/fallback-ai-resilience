import { describe, expect, it } from 'vitest'
import { evaluarPermiso, type Perfil, type Solicitud } from '../../src/models/permisos'

const perfil = (rol: Perfil['rol']): Perfil => ({ id: 'B', rol, procesos: ['P'] })
const caso: Solicitud = {
  perfil: perfil('dueno'), proceso: 'P', version: 'v2', accion: 'aprobar', autor: 'A',
}
const acciones = ['consultar', 'modelar', 'simular', 'aprobar', 'eliminar'] as const

describe('T17 · RF-09', () => {
  const filas = {
    direccion: '10111', administrador: '11100', dueno: '11110', analista: '11100',
    supervisor: '10100', auditor: '10000', agente: '10100',
  } satisfies Record<Perfil['rol'], string>
  for (const rol of Object.keys(filas) as Perfil['rol'][]) {
    acciones.forEach((accion, i) => {
      it(`${rol} · ${accion} sin delegación`, () => {
        const solicitud = { ...caso, accion, perfil: perfil(rol) }
        const resultado = evaluarPermiso(solicitud)
        expect(resultado.permitido).toBe(filas[rol][i] === '1')
        expect(resultado.motivo).toBeTruthy()
        expect(evaluarPermiso({ ...solicitud, proceso: 'Q' }).permitido).toBe(false)
      })
    })
  }
  it('AC-1 y AC-2 · cambiar el rol conserva la identidad del autor', () => {
    for (const rol of ['agente', 'dueno', 'direccion'] as const)
      expect(evaluarPermiso({ ...caso, perfil: perfil(rol), autor: 'B' }).permitido).toBe(false)
  })
  it('deniega datos incompletos o rol desconocido', () => {
    for (const cambio of [{ autor: '' }, { version: '' }, { perfil: perfil('otro' as Perfil['rol']) }])
      expect(evaluarPermiso({ ...caso, ...cambio }).permitido).toBe(false)
  })
  it('AC-4 · la autorización de Dirección solo sirve para la eliminación indicada', () => {
    const solicitud = { ...caso, accion: 'eliminar' as const, perfil: perfil('administrador') }
    const delegacion = { emisor: { ...perfil('direccion'), id: 'D' }, administrador: 'B', proceso: 'P', version: 'v2' }
    expect(evaluarPermiso({ ...solicitud, delegacion }).permitido).toBe(true)
    for (const cambio of [{ proceso: 'Q' }, { version: 'v1' }, { administrador: 'C' },
      { emisor: perfil('analista') }, { emisor: { ...delegacion.emisor, procesos: [] } }])
      expect(evaluarPermiso({ ...solicitud, delegacion: { ...delegacion, ...cambio } }).permitido).toBe(false)
  })
})
