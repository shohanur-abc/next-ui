import type { ComponentPropsWithoutRef, CSSProperties } from "react"

export type CSSVariableStyle = CSSProperties &
    Record<`--${string}`, string | number | undefined>

export type CSSLength = string | number
export type CSSNumberish = string | number
export type CSSAngle = string | number
export type CSSTime = string | number

export type CSSAnimationElement = "div" | "span"
export type CSSAnimationBaseProps<TElement extends CSSAnimationElement = "div"> = ComponentPropsWithoutRef<TElement> & {
    asChild?: boolean
    duration?: CSSTime
    delay?: CSSTime
    ease?: string
    disabled?: boolean
    pauseOnHover?: boolean
}

export function cssLength(value: CSSLength | undefined) {
    return typeof value === "number" ? `${value}px` : value
}

export function cssTime(value: CSSTime | undefined) {
    return typeof value === "number" ? `${value}ms` : value
}

export function cssAngle(value: CSSAngle | undefined) {
    return typeof value === "number" ? `${value}deg` : value
}

export function cssValue(value: CSSNumberish | undefined) {
    return value
}

export function dataAttr(value: boolean | undefined) {
    return value ? "" : undefined
}



export const cssVars = (vars: CSSVarsInput): CSSVariableStyle => ({
    "--d": cssTime(vars.duration),
    "--dl": cssTime(vars.delay),
    "--e": vars.ease,
    "--r": cssAngle(vars.rotate),
    "--rx": cssAngle(vars.rotateX),
    "--ry": cssAngle(vars.rotateY ?? vars.rotate),
    "--skew": cssAngle(vars.rotate),
    "--angle": cssAngle(vars.angle),
    "--o": cssValue(vars.opacity),
    "--p": cssLength(vars.perspective),
    "--origin": vars.origin,
    "--c": vars.color,
    "--base": vars.color,
    "--m": vars.mutedColor,
    "--ca": vars.color,
    "--cb": vars.shadowColor,
    "--hi": vars.highlightColor,
    "--track": vars.trackColor,
    "--bg": vars.gradient,
    "--s": cssValue(vars.scale),
    "--dist": cssLength(vars.distance),
    "--size": cssLength(vars.size),
    "--gap": cssLength(vars.gap),
    "--offset": cssLength(vars.offset ?? vars.distance),
    "--radius": cssLength(vars.radius),
    "--blur": cssLength(vars.blur),
    "--sat": cssValue(vars.saturation),
    "--bo": cssValue(vars.borderOpacity),
    "--border": vars.border ? "1" : undefined,
    "--shadow": vars.shadow,
    "--dir": vars.direction,
    "--stagger": cssTime(vars.stagger),
    "--cd": cssTime(vars.caretDuration),
    "--cw": cssLength(vars.caretWidth),
    "--steps": cssValue(vars.steps),
})


export type CSSVarsInput = {
    duration?: CSSTime
    delay?: CSSTime
    ease?: string
    rotate?: CSSAngle
    rotateX?: CSSAngle
    rotateY?: CSSAngle
    angle?: CSSAngle
    opacity?: CSSNumberish
    perspective?: CSSLength
    origin?: string
    color?: string
    mutedColor?: string
    shadowColor?: string
    highlightColor?: string
    trackColor?: string
    gradient?: string
    scale?: CSSNumberish
    distance?: CSSLength
    size?: CSSLength
    gap?: CSSLength
    offset?: CSSLength
    radius?: CSSLength
    blur?: CSSLength
    saturation?: CSSNumberish
    borderOpacity?: CSSNumberish
    border?: boolean
    shadow?: string
    direction?: string
    stagger?: CSSTime
    caretDuration?: CSSTime
    caretWidth?: CSSLength
    steps?: CSSNumberish
}