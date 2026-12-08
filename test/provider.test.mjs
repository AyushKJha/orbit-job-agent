import test from 'node:test';
import assert from 'node:assert/strict';
import {aiProvider,localMode} from '../local-ai.mjs';

test('free local AI is the default; paid OpenAI only when chosen explicitly', () => {
  const saved = {provider: process.env.AI_PROVIDER, url: process.env.APP_URL};
  try {
    delete process.env.AI_PROVIDER;
    delete process.env.APP_URL;
    assert.equal(aiProvider(), 'ollama');
    process.env.APP_URL = 'https://orbit.example';
    assert.equal(aiProvider(), 'local-worker');
    assert.equal(localMode(), true);
    process.env.AI_PROVIDER = 'something-else';
    assert.equal(aiProvider(), 'local-worker');
    process.env.AI_PROVIDER = 'openai';
    assert.equal(localMode(), false);
  } finally {
    if (saved.provider === undefined) delete process.env.AI_PROVIDER; else process.env.AI_PROVIDER = saved.provider;
    if (saved.url === undefined) delete process.env.APP_URL; else process.env.APP_URL = saved.url;
  }
});
