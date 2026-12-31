import * as chai from 'chai';
import { execFile } from 'child_process';
import * as path from 'path';

const expect = chai.expect;

function runNodeScript(file: string): Promise<{ exitCode: number, stdout: string, stderr: string }> {
  return new Promise((resolve) => {
    const child = execFile(process.execPath, [file], (error, stdout, stderr) => {
      resolve({ exitCode: child.exitCode ?? 1, stdout, stderr });
    });
  });
}

describe('geofire package Tests:', () => {
  it('set() resolves while a query is active when a Node ES module imports the package', () => {
    return runNodeScript(path.join(__dirname, 'fixtures', 'esmConsumer.mjs')).then((result) => {
      expect(result.exitCode, result.stderr).to.equal(0);
      expect(result.stdout).to.contain('[1,2]');
    });
  });
});
