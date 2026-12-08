import { execSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'dist')

function run(cmd, cwd = root) {
  execSync(cmd, { cwd, stdio: 'inherit' })
}

const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim()

run('npm run build')

rmSync(path.join(distDir, '.git'), { recursive: true, force: true })
run('git init -b gh-pages', distDir)
run('git add -A', distDir)
run('git commit -m "Deploy site"', distDir)
run(`git push --force "${remoteUrl}" gh-pages:gh-pages`, distDir)
rmSync(path.join(distDir, '.git'), { recursive: true, force: true })

console.log('\nDeployed successfully to gh-pages.')
