import math


def normalizar_angulo(x):
    return x % (2 * math.pi)


def seno_taylor(x, iteraciones):
    x = normalizar_angulo(x)
    resultado = 0

    for i in range(iteraciones):
        termino = ((-1) ** i * x ** (2 * i + 1)) / math.factorial(2 * i + 1)
        resultado += termino

    return resultado


def coseno_taylor(x, iteraciones):
    x = normalizar_angulo(x)
    resultado = 0

    for i in range(iteraciones):
        termino = ((-1) ** i * x ** (2 * i)) / math.factorial(2 * i)
        resultado += termino

    return resultado


def tangente_taylor(x, iteraciones):
    x = normalizar_angulo(x)
    coseno = coseno_taylor(x, iteraciones)

    if abs(coseno) < 1e-12:
        raise ValueError("La tangente no está definida para este valor.")

    seno = seno_taylor(x, iteraciones)
    return seno / coseno