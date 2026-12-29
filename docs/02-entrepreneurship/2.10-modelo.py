"""Escenarios anuales en USD. Editar los supuestos y ejecutar con Python 3."""
from math import ceil

hora = 40
desarrollo = 240 * hora
hosting = 200 * 0.01 + 2 * 0.023 + 10 * 0.15
fijos = 12 * (16 * hora + 160 + hosting)
piloto, costo_piloto = 2500, 30 * hora + 300
mensual, costo_mes = 600, 3 * hora
escenarios = [('Conservador', 4, []), ('Moderado', 8, [6, 6]),
              ('Optimista', 16, [9, 9, 6, 6, 3, 3])]


def evaluar(p, meses):
    assert len(meses) <= p and all(1 <= m <= 12 for m in meses)
    ventas = p * piloto + sum(meses) * mensual
    costos = p * costo_piloto + sum(meses) * costo_mes + fijos
    horas = 240 + 16 * 12 + 30 * p + 3 * sum(meses)
    return ventas, costos, ventas - costos, ventas - costos - desarrollo, horas


def equilibrio(costo, margen):
    return max(0, ceil(costo / margen)) if margen > 0 else 'Sin margen positivo'


if __name__ == '__main__':
    print('USD | ventas | costos recurrentes y variables | operativo | año 1 | horas')
    for nombre, cantidad, duraciones in escenarios:
        print(nombre, *(f'{x:,.2f}' for x in evaluar(cantidad, duraciones)))
    print('Hosting mensual', round(hosting, 3))
    for base in (fijos, fijos + desarrollo):
        print('Solo pilotos', equilibrio(base, piloto - costo_piloto))
        print('Con 8 pilotos, meses de suscripción necesarios',
              equilibrio(base - 8 * (piloto - costo_piloto), mensual - costo_mes))
    inversion_cliente = piloto + 10 * 50
    for beneficio in (0, 3000, 4500):
        print('Beneficio cliente', beneficio, 'ROI', f'{beneficio / inversion_cliente - 1:.1%}')
