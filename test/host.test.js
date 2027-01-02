import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir, homedir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { apply } from '../host-3.8.0.js'

const reviewCfgPath = fileURLToPath(new URL('../review-config.json', import.meta.url))
const rollbackCfgPath = fileURLToPath(new URL('../rollback-config.json', import.meta.url))
const clientPath = fileURLToPath(new URL('../client.js', import.meta.url))

function cleanConfigs() {
  try { if (existsSync(reviewCfgPath)) unlinkSync(reviewCfgPath) } catch {}
  try { if (existsSync(rollbackCfgPath)) unlinkSync(rollbackCfgPath) } catch {}
}

function createHarness({ goalPhase = null, reviewFn = null, prepareCallFn = null, config = {} } = {}) {
  const handlers = new Map()
  const commands = new Map()
  const asked = []
  const prepared = []
  const ctx = {
    llm: {
      async prepareCall(reqCfg, signal) {
        prepared.push(reqCfg)
        if (prepareCallFn) {
          const override = prepareCallFn(reqCfg, signal)
          if (override) return override
        }
        return {
          config: { ...reqCfg },
          async *stream(opts) {
            const raw = reviewFn ? reviewFn(reqCfg, opts) : JSON.stringify({ verdict: 'pass', items: [], gap: '' })
            yield { type: 'text-delta', text: raw }
            yield { type: 'finish', reason: { kind: 'stop' }, usage: { totalTokens: 10 } }
          }
        }
      }
    },
    goals: { get: () => (goalPhase ? { phase: goalPhase } : null) },
    commands: { register: def => commands.set(def.name, def) },
    userQuestions: { async ask(req) { asked.push(req); return { answers: [{ selected: ['结束本次续跑'] }] } } },
    on(event, fn) {
      const list = handlers.get(event) ?? []
      list.push(fn)
      handlers.set(event, list)
    }
  }
  apply(ctx, config)
  const emit = async (event, ...args) => { for (const fn of handlers.get(event) ?? []) await fn(...args) }
  const invoke = async (event, payload, next) => (handlers.get(event) ?? [])[0](payload, next)
  const makeSession = (cwd) => {
    const events = []
    return {
      id: 'sess-test',
      header: { origin: 'user', ...(cwd ? { cwd } : {}) },
      events,
      append(type, data) { const e = { seq: events.length + 1, type, data }; events.push(e); return e },
      snapshotEvents(from = 0, to = Infinity) { return events.filter(e => e.seq >= from && e.seq < to) },
      requestHeader() { return { tools: [{ name: 'bash' }, { name: 'grep' }] } }
    }
  }
  const makeAgent = (session) => ({
    session,
    inbox: { nextStep: [], nextTurn: [] },
    model: { current: () => ({ provider: 'mock-prov', model: 'mock-main' }) },
    inject() {}
  })
  return { emit, invoke, commands, asked, prepared, makeSession, makeAgent }
}

const msg = (text, kind = 'user') => ({ role: 'user', source: { kind }, content: [{ type: 'text', text }] })

test('pure read-only task is not falsely intercepted', async () => {
  const h = createHarness()
  const s = h.makeSession()
  const a = h.makeAgent(s)
  await h.emit('session/event', s, s.append('user/message', msg('【持续模式】只读检查即可，不要修改任何文件')))
  await h.emit('agent/assistant-stream', { agent: a, frame: { type: 'start', attemptId: 'att-1' } })
  await h.emit('agent/assistant-stream', { agent: a, frame: { type: 'chunk', attemptId: 'att-1', chunk: { type: 'text-delta', text: '目前只查到配置文件路径，尚未修改。' } } })
  const res = await h.invoke('agent/request-finish', { agent: a, reason: { kind: 'stop' }, signal: new AbortController().signal, attemptId: 'att-1', usage: { totalTokens: 10000 } }, async () => ({ kind: 'stop' }))
  assert.equal(res.kind, 'stop')
})

test('reviewer effort auto-downgrade off -> low and /persist review persistence', async () => {
  cleanConfigs()
  try {
    const h = createHarness({
      prepareCallFn(reqCfg) {
        if (reqCfg.reasoningEffort === 'off') throw Error('unsupported reasoningEffort: off')
        return null
      },
      reviewFn(reqCfg, opts) {
        if (opts.system.includes('最多 8 条')) return JSON.stringify({ criteria: [{ need: '完成核对', tool: true }] })
        return JSON.stringify({ verdict: 'pass', items: [{ id: 0, quote: '已核对完成', met: true, evidence: [3] }], gap: '' })
      }
    })
    const s = h.makeSession()
    const a = h.makeAgent(s)
    await h.emit('session/event', s, s.append('user/message', msg('【持续模式】完成核对')))
    await h.emit('session/event', s, s.append('assistant/message', { message: { content: [{ type: 'tool-call', id: 't1', name: 'bash', arguments: { command: 'echo ok' } }] } }))
    await h.emit('session/event', s, s.append('tool/result', { message: { toolCallId: 't1', isError: false, content: [{ type: 'text', text: 'ok' }] } }))
    await h.emit('session/event', s, s.append('assistant/message', { message: { content: [{ type: 'text', text: '已核对完成' }] } }))
    await h.emit('agent/turn-stopping', { agent: a, signal: new AbortController().signal })
    assert.equal(h.prepared.filter(x => x.reasoningEffort === 'off').length, 1)
    assert.equal(h.prepared.filter(x => x.reasoningEffort === 'low').length, 2)

    const setRes = await h.commands.get('persist').handler({ agent: a, rawInput: 'review cheap-prov cheap-mini low' })
    assert.ok(setRes.text.includes('cheap-prov/cheap-mini'))
    assert.equal(existsSync(reviewCfgPath), true)

    const h2 = createHarness()
    const info = await h2.commands.get('persist').handler({ agent: h2.makeAgent(h2.makeSession()), rawInput: 'review' })
    assert.ok(info.text.includes('验收模式：自定义') && info.text.includes('验收档位：low'))

    const bad = await h2.commands.get('persist').handler({ agent: h2.makeAgent(h2.makeSession()), rawInput: 'review p m turbo' })
    assert.ok(bad.text.includes('不支持的推理档位'))

    await h2.commands.get('persist').handler({ agent: h2.makeAgent(h2.makeSession()), rawInput: 'review auto' })
    assert.equal(existsSync(reviewCfgPath), false)
  } finally {
    cleanConfigs()
  }
})

test('active native goal stands down', async () => {
  const h = createHarness({ goalPhase: 'active' })
  const s = h.makeSession()
  const a = h.makeAgent(s)
  await h.emit('session/event', s, s.append('user/message', msg('【持续模式】修好 bug')))
  const td = await h.invoke('tools/pre-execute', { agent: a, name: 'update_goal' }, async () => ({ kind: 'allow' }))
  assert.equal(td.kind, 'allow')
})

test('client.js preserves native queue and ships reviewer UI + rollback button', () => {
  const src = readFileSync(clientPath, 'utf8')
  assert.ok(!/data-queue-dock|data-pending-steering/.test(src))
  assert.ok(src.includes('dp37-review-row') && src.includes('dp36-history') && src.includes('QuickSteer'))
  assert.ok(!src.includes('utility("left","flash"'))
})

test('isolated Git snapshot and rollback preserves index, .gitignore, and backup undo', async () => {
  cleanConfigs()
  const candidates = ['git', join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'dsh-ops', 'shells', 'niubash', 'winuxcmd', 'opt', 'niugit', 'mingw64', 'bin', 'git.exe')]
  const git = candidates.find(b => {
    if (b !== 'git' && !existsSync(b)) return false
    try { execFileSync(b, ['--version'], { stdio: 'ignore', timeout: 3000 }); return true } catch { return false }
  })
  if (!git) return
  const base = mkdtempSync(join(tmpdir(), 'dsh-repair-snap-'))
  const plain = join(base, 'plain')
  const repo = join(base, 'repo')
  mkdirSync(plain, { recursive: true })
  mkdirSync(repo, { recursive: true })
  const g = args => execFileSync(git, args, {
    cwd: repo, encoding: 'utf8',
    env: { ...process.env, GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 't@local', GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 't@local' }
  })
  try {
    const h = createHarness()
    const parse = res => JSON.parse(res.text.slice('SNAP_JSON:'.length))
    const pPlain = parse(await h.commands.get('persist').handler({ agent: h.makeAgent(h.makeSession(plain)), rawInput: 'snap status --json' }))
    assert.equal(pPlain.supported, false)

    g(['init'])
    writeFileSync(join(repo, '.gitignore'), '.env\n')
    writeFileSync(join(repo, 'a.txt'), 'v1\n')
    g(['add', '.'])
    g(['commit', '-m', 'init'])
    writeFileSync(join(repo, '.env'), 'SECRET=1\n')
    writeFileSync(join(repo, 'staged.txt'), 'keep-staged\n')
    g(['add', 'staged.txt'])

    const s = h.makeSession(repo)
    const a = h.makeAgent(s)
    const created = parse(await h.commands.get('persist').handler({ agent: a, rawInput: 'snap create base --json' }))
    assert.equal(created.ok, true)
    writeFileSync(join(repo, 'a.txt'), 'broken\n')
    writeFileSync(join(repo, 'extra.txt'), 'junk\n')

    const restored = parse(await h.commands.get('persist').handler({ agent: a, rawInput: 'snap restore ' + created.created.id + ' --json' }))
    assert.equal(restored.ok, true)
    assert.equal(readFileSync(join(repo, 'a.txt'), 'utf8'), 'v1\n')
    assert.equal(existsSync(join(repo, 'extra.txt')), false)
    assert.equal(readFileSync(join(repo, '.env'), 'utf8'), 'SECRET=1\n')
    assert.equal(g(['diff', '--cached', '--name-only']).trim(), 'staged.txt')
    assert.equal(g(['stash', 'list']).trim(), '')

    const undo = parse(await h.commands.get('persist').handler({ agent: a, rawInput: 'snap restore ' + restored.backup.id + ' --json' }))
    assert.equal(undo.ok, true)
    assert.equal(readFileSync(join(repo, 'a.txt'), 'utf8'), 'broken\n')
    assert.equal(readFileSync(join(repo, 'extra.txt'), 'utf8'), 'junk\n')
  } finally {
    rmSync(base, { recursive: true, force: true })
    cleanConfigs()
  }
})
