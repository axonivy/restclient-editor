import type { RestPropertyMeta } from '@axonivy/restclient-editor-protocol';
import { propertiesToBrowserNode } from './usePropertiesBrowser';

test('propertiesToBrowserNode marks deprecated properties and applies a strikethrough style', () => {
  const property: RestPropertyMeta = {
    property: 'old.property',
    description: 'An old setting.',
    defaultValue: '',
    examples: [],
    deprecated: true
  };

  expect(propertiesToBrowserNode(property, 'Deprecated')).toEqual({
    value: 'old.property',
    valueClassName: 'line-through',
    info: 'Deprecated - An old setting.',
    data: property,
    children: []
  });
});

test('propertiesToBrowserNode supports older engines that omit the deprecated field', () => {
  const property: RestPropertyMeta = {
    property: 'current.property',
    description: 'A supported setting.',
    defaultValue: '',
    examples: [],
    deprecated: false
  };
  delete (property as { deprecated?: boolean }).deprecated;

  expect(propertiesToBrowserNode(property, 'Deprecated')).toEqual({
    value: 'current.property',
    valueClassName: undefined,
    info: 'A supported setting.',
    data: property,
    children: []
  });
});
