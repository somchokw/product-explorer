import { useContext } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { ArrowDownUp, Check, ListFilter, X } from 'lucide-react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { AppText } from '../../../components/AppText';
import { useLocalization } from '../../../localization';
import { space, useAppearance } from '../../../theme';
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
  selectSort: (sort: CatalogSort) => void;
};

export function CatalogOptions({
  sheet, openSheet, category, categories, selectCategory, sort, selectSort,
}: Props) {
  const { dark, colors } = useAppearance();
  const { copy, formatCategory } = useLocalization();
  const insets = useContext(SafeAreaInsetsContext);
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
      <View style={styles.toolbar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.filterAction(categoryLabel)}
          onPress={() => openSheet('category')}
          style={[styles.control, category !== null && styles.selected]}
        >
          <ListFilter size={18} color={colors.accent} />
          <AppText weight="semibold" style={styles.controlText}>{categoryLabel}</AppText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.sortAction(sortLabel)}
          onPress={() => openSheet('sort')}
          style={[styles.control, sort !== 'default' && styles.selected]}
        >
          <ArrowDownUp size={18} color={colors.accent} />
          <AppText weight="semibold" style={styles.controlText}>{sortLabel}</AppText>
        </Pressable>
      </View>
      {sheet !== null && (
        <Modal animationType="slide" transparent visible onRequestClose={close}>
          <View style={styles.overlay}>
            <Pressable style={styles.backdrop} onPress={close} accessible={false} />
            <View
              accessibilityViewIsModal
              style={[styles.sheet, { paddingBottom: space.lg + (insets?.bottom ?? 0) }]}
            >
              <View style={styles.heading}>
                <AppText accessibilityRole="header" weight="bold" style={styles.title}>{title}</AppText>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={copy.close}
                  onPress={close}
                  style={styles.close}
                >
                  <X size={22} color={colors.ink} />
                </Pressable>
              </View>
              <ScrollView>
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
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}
