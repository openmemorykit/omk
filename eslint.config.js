import js from '@eslint/js'
import { existsSync } from 'node:fs'
import compat from 'eslint-plugin-compat'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

const noComments = {
  meta: { type: 'suggestion', schema: [], messages: { comment: 'Pas de commentaire : renomme plutôt.' } },
  create(context) {
    return {
      Program() {
        context.sourceCode.getAllComments().forEach((comment) => context.report({ loc: comment.loc, messageId: 'comment' }))
      },
    }
  },
}

const stringComparison = 'BinaryExpression[operator=/^[=!]==?$/]:not([left.operator="typeof"]) > Literal[raw=/^[\'"]/]'
const probe = 'probe/omk_probe'
const pureCode = ['shared', 'questions', 'client/domain', 'client/application', 'server/domain', 'server/application'].map((layer) => `${probe}/src/${layer}/**/*.ts`)
const domainCode = ['client/domain', 'server/domain'].map((layer) => `${probe}/src/${layer}/**/*.ts`)
const runtimeImports = ['**/infrastructure/**', '**/checks/**', '**/main', '@citizenfx/*']
const restrictedImports = (groups, message) => ['error', { patterns: [{ group: groups, message }] }]
const citizenfx = '@citizenfx/*'
const forbidden = (...names) => names.flatMap((name) => [`**/${name}`, `**/${name}/**`])
const sides = ['page', 'client', 'server']
const sideDomain = (side) => `resources/ui/src/${side}/domain/**/*.ts`
const pureLayers = ['resources/ui/src/{protocol,shared}/**/*.ts', 'packages/ui/src/{contract,validation}/**/*.ts', 'packages/core/src/shared/**/*.ts']
const pageCode = ['resources/ui/src/{page,protocol,shared}/**/*.ts', 'packages/ui/src/{contract,validation}/**/*.ts', 'packages/core/src/shared/**/*.ts']
const projects = ['pure', 'client', 'server', 'test', 'test.client', 'test.server'].map((name) => `./tsconfig.${name}.json`).concat(['pure', 'client', 'server', 'page', 'test'].map((side) => `./${probe}/tsconfig.${side}.json`)).filter((file) => existsSync(new URL(file, import.meta.url)))
const nativeFiles = [`${probe}/src/client/infrastructure/**/*.ts`, `${probe}/src/client/checks/**/*.ts`, `${probe}/src/client/main.ts`, `${probe}/src/server/infrastructure/**/*.ts`, `${probe}/src/server/main.ts`, `${probe}/src/peer/**/*.ts`]

export default defineConfig(
  { ignores: ['**/node_modules/', '**/coverage/', `${probe}/omk_probe*/`, '**/tools/', 'eslint.config.js', '**/vitest.config.ts', '**/test/guards/fixtures/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: projects,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { local: { rules: { 'no-comments': noComments } } },
    rules: {
      'local/no-comments': 'error',
      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [0, 1, -1], ignoreEnums: true, ignoreReadonlyClassProperties: true, ignoreTypeIndexes: true, detectObjects: false }],
      'no-restricted-syntax': ['error',
        { selector: stringComparison, message: 'Compare avec un membre de vocabulaire, pas une chaîne.' },
        { selector: 'SwitchCase > Literal[raw=/^[\'"]/]', message: 'Utilise un membre de vocabulaire dans les case.' },
        { selector: 'Literal[regex.flags=/v/]', message: 'Drapeau v absent de Chromium 103' },
      ],
      'id-length': ['error', { min: 3, properties: 'never', exceptions: ['x', 'y', 'z', 'id', 'ui', 'on', 'to', 'at', 'ok', 'v', '_'] }],
      'id-denylist': ['error', 'ctx', 'idx', 'msg', 'err', 'cb', 'evt', 'tmp', 'val', 'obj', 'arr', 'str', 'num', 'res', 'req', 'fn', 'm', 'e'],
      'max-lines': ['error', { max: 250, skipBlankLines: true }],
      'max-lines-per-function': ['error', { max: 40, skipBlankLines: true }],
      'prefer-const': 'error',
      'no-param-reassign': ['error', { props: true }],
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true, allowTypedFunctionExpressions: true }],
    },
  },
  {
    files: ['**/*.ts'],
    ignores: [`${probe}/**`, '**/infrastructure/**', '**/sdk/fivem/**', '**/main.ts', 'packages/core/src/{client,server}/**', '**/test/{client,server}/**'],
    rules: { 'no-restricted-imports': restrictedImports([citizenfx], 'Les natives restent dans infrastructure, sdk/fivem, main et les côtés client et serveur.') },
  },
  { files: pureLayers, rules: { 'no-restricted-imports': restrictedImports([citizenfx, ...forbidden('client', 'server', 'infrastructure', 'sdk'), '@openmemorykit/ui/sdk*'], 'Protocole, contrat, validation et shared restent purs.') } },
  ...sides.map((side) => ({
    files: [sideDomain(side)],
    rules: {
      'no-restricted-imports': restrictedImports(
        [citizenfx, ...forbidden('application', 'infrastructure', 'components', ...sides.filter((other) => other !== side)), '@openmemorykit/ui/sdk*', '@openmemorykit/ui/validation', '@openmemorykit/core/client', '@openmemorykit/core/server', '@openmemorykit/core/testing', 'vue'],
        'Le domaine n\'importe que le domaine, shared et protocol.',
      ),
    },
  })),
  { files: ['resources/ui/src/*/application/**/*.ts'], rules: { 'no-restricted-imports': restrictedImports([citizenfx, ...forbidden('infrastructure', 'components')], 'L\'application n\'importe ni infrastructure ni composants.') } },
  { files: ['packages/ui/src/sdk/core/**/*.ts'], rules: { 'no-restricted-imports': restrictedImports([citizenfx, ...forbidden('sdk/fivem')], 'Le coeur du SDK n\'importe pas la couche FiveM.') } },
  { ...compat.configs['flat/recommended'], files: pageCode, settings: { lintAllEsApis: true } },
  { files: pureCode, rules: { 'no-restricted-imports': restrictedImports(runtimeImports, 'Le code pur n\'importe ni natives ni infrastructure.') } },
  { files: domainCode, rules: { 'no-restricted-imports': restrictedImports([...runtimeImports, '**/application/**'], 'Le domaine n\'importe que le domaine et shared.') } },
  { files: ['**/test/**/*.ts'], rules: { 'max-lines-per-function': 'off' } },
  {
    files: [...nativeFiles, 'packages/core/src/{client,server}/**/*.ts'],
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
    },
  },
)
