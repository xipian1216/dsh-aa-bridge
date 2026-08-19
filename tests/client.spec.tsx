import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { describe, expect, it, vi } from 'vitest'
import { apply, inject } from '../src/client/index.js'
import { en, zh } from '../src/client/locales.js'

describe('rc.7 Web Client registration', () => {
  it('registers bilingual copy and a localized shell overlay with disposable resources', () => {
    const activeNamespaces = new Set<string>()
    const activeSlots = new Set<string>()
    const disposers: Array<() => void> = []
    const registerLocale = vi.fn((namespace: string) => {
      activeNamespaces.add(namespace)
      return () => { activeNamespaces.delete(namespace) }
    })
    const registerSlot = vi.fn((options: { id: string }) => {
      activeSlots.add(options.id)
      return () => { activeSlots.delete(options.id) }
    })
    const ctx = {
      locale: { register: registerLocale },
      effect: (factory: () => () => void) => { disposers.push(factory()) },
      slots: {
        inject: (_name: string, factory: () => () => void) => { disposers.push(factory()) },
        register: registerSlot,
      },
    } as unknown as ClientContext

    apply(ctx)

    expect(inject).toEqual(['slots', 'sessions', 'locale'])
    expect(registerLocale).toHaveBeenCalledWith('agents-anywhere-bridge', { zh, en })
    expect(registerSlot).toHaveBeenCalledWith(expect.objectContaining({
      name: 'shell.overlay',
      id: 'agents-anywhere-bridge',
      locale: 'agents-anywhere-bridge',
    }), expect.any(Function))
    expect(zh['status.loaded']).toBe('Bridge 已加载')
    expect(en['status.loaded']).toBe('Bridge loaded')
    expect(zh['status.endpoint']).not.toContain('已连接')
    expect(en['status.endpoint'].toLowerCase()).not.toContain('connected')
    expect(activeNamespaces).toEqual(new Set(['agents-anywhere-bridge']))
    expect(activeSlots).toEqual(new Set(['agents-anywhere-bridge']))

    for (const dispose of disposers.reverse()) dispose()
    expect(activeNamespaces.size).toBe(0)
    expect(activeSlots.size).toBe(0)
  })
})
