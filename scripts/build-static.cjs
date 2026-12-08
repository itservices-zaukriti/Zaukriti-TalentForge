const { spawnSync } = require('node:child_process')

const build = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build', '--webpack'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    ZAUKRITI_STATIC_EXPORT: '1',
    ZAUKRITI_WORKBENCH_PREVIEW: process.argv.includes('--design-preview') ? '1' : '0',
  },
})

if (build.error) {
  console.error(build.error.message)
}
process.exitCode = build.status ?? 1
