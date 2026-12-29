import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { ArrowDownUp, Check, ListFilter } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { FloatingSheet } from '../../../components/common/FloatingSheet';
import { useLocalization } from '../../../localization';
import { useAppearance } from '../../../theme';
import { sortOptions, type CatalogSort } from '../../../viewModels/catalogOptions';
import { optionStyles } from '../styles';

type Sheet = 'category' | 'sort' | null;
type Props = {
  sheet: Sheet;
  openSheet: (sheet: Sheet) => void;
  category: string | null;
  categories: string[];
  selectCategory: (category: string | null) => void;
  sort: CatalogSort;
  glass?: boolean;
  selectSort: (sort: CatalogSort) => void;
};

export function CatalogOptions({
  sheet, openSheet, category, categories, selectCategory, sort, selectSort, glass,
}: Props) {
  const { dark, colors } = useAppearance();
  const { copy, formatCategory } = useLocalization();
  const styles = dark ? optionStyles.dark : optionStyles.light;
  const close = () => openSheet(null);
  const categoryLabel = category === null ? copy.filter : formatCategory(category);
  const sortLabel = sort === 'default' ? copy.sort : copy.sortOptions[sort];
  const title = sheet === 'category' ? copy.categoryFilter : copy.sort;

  function option(key: string, label: string, selected: boolean, onPress: () => void) {
    return (
      <Pressable
        key={key}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected }}
        onPress={() => { onPress(); close(); }}
        style={({ pressed }) => [styles.option, (selected || pressed) && styles.selected]}
      >
        <AppText weight={selected ? 'semibold' : 'regular'} style={styles.optionText}>{label}</AppText>
        {selected && <Check size={20} color={colors.accent} />}
      </Pressable>
    );
  }

  return (
    <>
      <View pointerEvents="box-none" style={styles.toolbar}>
        <View pointerEvents="none" style={styles.toolbarFade} />
        <CatalogControl
          label={categoryLabel}
          accessibilityLabel={copy.filterAction(categoryLabel)}
          icon={<ListFilter size={18} color={colors.accent} />}
          active={category !== null}
          onPress={() => openSheet('category')}
        />
        <CatalogControl
          label={sortLabel}
          accessibilityLabel={copy.sortAction(sortLabel)}
          icon={<ArrowDownUp size={18} color={colors.accent} />}
          active={sort !== 'default'}
          onPress={() => openSheet('sort')}
        />
      </View>
      {sheet !== null && (
        <FloatingSheet title={title} onClose={close} glass={glass}>
          {sheet === 'category' ? (
            <>
              {option('all', copy.allCategories, category === null, () => selectCategory(null))}
              {categories.map(item => option(
                `category-${item}`, formatCategory(item), category === item, () => selectCategory(item),
              ))}
            </>
          ) : sortOptions.map(item => option(
            item, copy.sortOptions[item], sort === item, () => selectSort(item),
          ))}
        </FloatingSheet>
      )}
    </>
  );
}


type CatalogControlProps = {
  label: string;
  accessibilityLabel: string;
  icon: ReactNode;
  active: boolean;
  onPress: () => void;
};

function CatalogControl({ label, accessibilityLabel, icon, active, onPress }: CatalogControlProps) {
  const { dark } = useAppearance();
  const styles = dark ? optionStyles.dark : optionStyles.light;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.control, active && styles.activeControl]}
    >
      {icon}
      <AppText numberOfLines={1} weight="semibold" style={styles.controlText}>{label}</AppText>
    </Pressable>
  );
}
