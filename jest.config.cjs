module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        module: 'CommonJS',
        moduleResolution: 'Node',
        allowImportingTsExtensions: false,
        target: 'ES2022',
        strict: true,
        jsx: 'react-jsx',
      },
    }],
  },
}
