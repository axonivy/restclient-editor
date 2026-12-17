import type { RestPropertyMeta } from '@axonivy/restclient-editor-protocol';
import { Flex, useBrowser, type Browser, type BrowserNode } from '@axonivy/ui-components';
import { IvyIcons } from '@axonivy/ui-icons';
import { useTranslation } from 'react-i18next';
import { useMeta } from '../../../hooks/useMeta';
import { useBrowserData } from './browser-data';

export const PROPERTIES_BROWSER_ID = 'Properties';

type RestPropertyMetaWithOptionalDeprecated = Omit<RestPropertyMeta, 'deprecated'> & { deprecated?: boolean };

export const usePropertiesBrowser = (initialSearch: string): Browser => {
  const { t } = useTranslation();
  const meta = useMeta('meta/properties/all', undefined);
  const properties = useBrowserData(meta, prop => propertiesToBrowserNode(prop, t('label.deprecated')));
  const browser = useBrowser(properties, { initialSearch });
  return {
    name: PROPERTIES_BROWSER_ID,
    icon: IvyIcons.ChangeType,
    browser,
    infoProvider: row => <PropertyInfo property={row?.original.data as RestPropertyMeta} />,
    applyModifier: row => ({ value: row?.original.value ?? '' })
  };
};

export const propertiesToBrowserNode = (prop: RestPropertyMeta, deprecatedLabel: string): BrowserNode<RestPropertyMeta> => {
  const description = prop.description ?? '';
  const isDeprecated = (prop as RestPropertyMetaWithOptionalDeprecated).deprecated === true;
  return {
    value: prop.property,
    valueClassName: isDeprecated ? 'line-through' : undefined,
    info: isDeprecated ? [deprecatedLabel, description].filter(Boolean).join(' - ') : description,
    data: prop,
    children: []
  };
};

const PropertyInfo = ({ property }: { property?: RestPropertyMeta }) => {
  const { t } = useTranslation();
  if (!property) {
    return null;
  }
  return (
    <Flex direction='column' gap={1}>
      <span>{property.description}</span>
      {property.defaultValue && <span>{t('label.defaultValue', { defaultValue: property.defaultValue })}</span>}
      {property.examples?.length > 0 && <span>{t('label.examples', { examples: property.examples.join(', ') })}</span>}
    </Flex>
  );
};
